$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot
$remoteUrl = "https://github.com/Tuxtron209notFound982/callback.git"

function Invoke-Git {
    param([string[]]$GitArgs)
    & git @GitArgs
    if ($LASTEXITCODE -ne 0) {
        throw "Falló: git $($GitArgs -join ' ')"
    }
}

if (-not (Test-Path -LiteralPath ".git")) {
    Invoke-Git -GitArgs @("init")
}

if (-not (& git config user.name)) {
    $authorName = Read-Host "Nombre para el autor del commit"
    Invoke-Git -GitArgs @("config", "--local", "user.name", $authorName)
}
if (-not (& git config user.email)) {
    $authorEmail = Read-Host "Correo para el autor del commit"
    Invoke-Git -GitArgs @("config", "--local", "user.email", $authorEmail)
}

Invoke-Git -GitArgs @("add", ".")
& git diff --cached --quiet
$diffExit = $LASTEXITCODE
if ($diffExit -eq 1) {
    Invoke-Git -GitArgs @("commit", "-m", "first commit")
} elseif ($diffExit -ne 0) {
    throw "No se pudo revisar el área de preparación de Git."
}

Invoke-Git -GitArgs @("branch", "-M", "main")
$remotes = @(& git remote)
if ($remotes -contains "origin") {
    Invoke-Git -GitArgs @("remote", "set-url", "origin", $remoteUrl)
} else {
    Invoke-Git -GitArgs @("remote", "add", "origin", $remoteUrl)
}
Invoke-Git -GitArgs @("push", "-u", "origin", "main")
Write-Host "Publicación completada: $remoteUrl" -ForegroundColor Green

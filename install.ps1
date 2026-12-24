# Windows PowerShell One-Click Installer for AI-Girls 4K & Live Theme Pack
$ErrorActionPreference = "Stop"
$SrcDir  = Split-Path -Parent $MyInvocation.MyCommand.Path
$DestRoot = Join-Path $env:USERPROFILE ".gemini\config\plugins"
$DestDir  = Join-Path $DestRoot "ai-girls-themes"

New-Item -ItemType Directory -Force -Path $DestRoot | Out-Null
if (Test-Path $DestDir) { Remove-Item -Recurse -Force $DestDir }
New-Item -ItemType Directory -Force -Path $DestDir | Out-Null

foreach ($item in @("plugin.json", "README.md", "NOTICE.md", "ASSETS.md", "LICENSE", "CLAUDE.md", "themes", "assets")) {
    Copy-Item -Recurse -Force (Join-Path $SrcDir $item) (Join-Path $DestDir $item)
}
if (Test-Path (Join-Path $SrcDir ".claudeignore")) {
    Copy-Item -Force (Join-Path $SrcDir ".claudeignore") (Join-Path $DestDir ".claudeignore")
}

Write-Host "Installed AI-Girls 4K & Live Theme Pack (20 Themes) to: $DestDir" -ForegroundColor Green
Write-Host "Open Google Antigravity -> Settings > Appearance > Preset and click Apply!" -ForegroundColor Cyan

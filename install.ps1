# Windows PowerShell One-Click Installer for AI-Girls 4K AI-Restored Theme Pack v1.6.0
$ErrorActionPreference = "Stop"
$SrcDir   = Split-Path -Parent $MyInvocation.MyCommand.Path
$DestRoot = Join-Path $env:USERPROFILE ".gemini\config\plugins"
$DestDir  = Join-Path $DestRoot "ai-girls-themes"

New-Item -ItemType Directory -Force -Path $DestRoot | Out-Null
if (Test-Path $DestDir) { Remove-Item -Recurse -Force $DestDir }
New-Item -ItemType Directory -Force -Path (Join-Path $DestDir "mcp-app") | Out-Null

foreach ($item in @("plugin.json", "mcp_config.json", "bin", "README.md", "NOTICE.md", "ASSETS.md", "LICENSE", "CLAUDE.md", "themes", "assets", "docs")) {
    Copy-Item -Recurse -Force (Join-Path $SrcDir $item) (Join-Path $DestDir $item)
}
Copy-Item -Recurse -Force (Join-Path $SrcDir "mcp-app\dist") (Join-Path $DestDir "mcp-app\dist")
if (Test-Path (Join-Path $SrcDir ".claudeignore")) {
    Copy-Item -Force (Join-Path $SrcDir ".claudeignore") (Join-Path $DestDir ".claudeignore")
}

Write-Host "Installed AI-Girls 4K AI-Restored Theme Pack v1.6.0 (15 Series · 32 Themes incl. 4 Chibi Mochi Series + 1-Click Switcher) to: $DestDir" -ForegroundColor Green
Write-Host "Open 'AI 娘主题切换' from the Left Sidebar or Side Pane '+' menu to switch characters in 1 click!" -ForegroundColor Cyan

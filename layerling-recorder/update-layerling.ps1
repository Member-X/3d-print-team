# Bring the local Layerling (C:\Users\steve\layerling) up to the current layerling.com code before recording videos,
# then (re)start its dev server on :3000. Fast-forward only: stops if there are local changes or local commits.
# Usage: powershell -File update-layerling.ps1 [-NoStart]
param([switch]$NoStart)
$ErrorActionPreference = 'Stop'
$repo = 'C:\Users\steve\layerling'
$log = Join-Path $env:TEMP 'layerling-dev.log'
Set-Location $repo

$dirty = git status --porcelain
if ($dirty) { Write-Host "LOCAL_CHANGES: not updating, commit or stash these first:"; $dirty; exit 2 }
git fetch --quiet --tags origin
$counts = (git rev-list --left-right --count 'HEAD...origin/main') -split '\s+'
if ([int]$counts[0] -gt 0) { Write-Host "LOCAL_COMMITS: $($counts[0]) local commits not on origin/main, not updating"; exit 3 }
$before = git describe --tags HEAD
if ([int]$counts[1] -gt 0) {
  # stop a running dev server on this repo first (it holds files open)
  Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'layerling' -and $_.CommandLine -match 'next.*dev|npm run dev' } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  git merge --ff-only --quiet origin/main
  $changed = git diff --name-only "$before" HEAD -- package.json package-lock.json 'apps/*/package.json' 'packages/*/package.json'
  if ($changed) { Write-Host "packages changed, running npm install"; npm install --no-audit --no-fund 2>&1 | Select-Object -Last 3 }
  Write-Host "UPDATED $before -> $(git describe --tags HEAD) ($($counts[1]) commits)"
} else { Write-Host "CURRENT $before" }

if (-not $NoStart) {
  $up = $false; try { Invoke-WebRequest http://127.0.0.1:3000 -UseBasicParsing -TimeoutSec 3 | Out-Null; $up = $true } catch {}
  if (-not $up) {
    Start-Process -WindowStyle Hidden -FilePath cmd.exe -ArgumentList '/c', "npm run dev > `"$log`" 2>&1" -WorkingDirectory $repo
    for ($i = 0; $i -lt 90; $i++) { Start-Sleep 3; try { Invoke-WebRequest http://127.0.0.1:3000 -UseBasicParsing -TimeoutSec 5 | Out-Null; $up = $true; break } catch {} }
  }
  if ($up) { Write-Host "SERVER_UP http://127.0.0.1:3000" } else { Write-Host "SERVER_FAILED see $log"; exit 4 }
}

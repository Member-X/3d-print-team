# One-time setup for the Kokoro voice server that reads replies aloud in OwensDev.
# Makes a private Python 3.12 environment in tools\kokoro\.venv, installs Kokoro (CPU version),
# and downloads the voice model (about 330 MB). Safe to run again; it skips what is already done.
$ErrorActionPreference = 'Stop'
$k = Join-Path $PSScriptRoot 'kokoro'
Set-Location $k
if (-not (Test-Path '.venv\Scripts\python.exe')) { Write-Host 'Making the Python environment...'; py -3.12 -m venv .venv }
$py = Join-Path $k '.venv\Scripts\python.exe'
Write-Host 'Installing Kokoro (this takes several minutes the first time)...'
& $py -m pip install --upgrade pip
& $py -m pip install -e ".[cpu]"
Write-Host 'Downloading the voice model...'
$env:PYTHONUTF8 = 1
& $py docker/scripts/download_model.py --output api/src/models/v1_0
Write-Host ''
Write-Host 'Kokoro is set up. Start it with Start-Kokoro.bat in the OwensDev folder.' -ForegroundColor Green

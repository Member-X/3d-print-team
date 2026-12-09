# Switches the Kokoro voice server from the processor (CPU) to the NVIDIA graphics card (GPU),
# which makes each spoken piece several times faster. Downloads the CUDA build of PyTorch (about 2.5 GB)
# into tools\kokoro\.venv only. Safe to run again. Stop the Kokoro window first, then start it again afterwards.
$ErrorActionPreference = 'Stop'
$k = Join-Path $PSScriptRoot 'kokoro'
$py = Join-Path $k '.venv\Scripts\python.exe'
if (-not (Test-Path $py)) { throw 'Kokoro is not set up yet. Run tools\kokoro-setup.ps1 first.' }
Get-NetTCPConnection -LocalPort 8880 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue }
Write-Host 'Installing the graphics-card version of PyTorch (several minutes)...'
& $py -m pip install --force-reinstall --no-deps "torch==2.8.0+cu126" --index-url https://download.pytorch.org/whl/cu126
& $py -c "import torch,sys; ok=torch.cuda.is_available(); print('Graphics card found:', torch.cuda.get_device_name(0) if ok else 'NO'); sys.exit(0 if ok else 1)"
if ($LASTEXITCODE -ne 0) { throw 'PyTorch installed but cannot see the graphics card. Update the NVIDIA driver and try again.' }
Write-Host ''
Write-Host 'Done. Start Kokoro again with Start-Kokoro.bat (or OwensDev-Launch.bat); it will use the graphics card.' -ForegroundColor Green

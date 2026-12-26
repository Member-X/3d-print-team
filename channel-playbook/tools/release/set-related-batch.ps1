# Set the Related video on several Shorts to one Long (run after the Long is public).
# Usage: set-related-batch.ps1 -Long <id> -Shorts id1,id2,id3 -Name <label> [-Channel "Jaxon's House"]
param([string]$Long, [string[]]$Shorts, [string]$Name, [string]$Channel = "")
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$logDir = Join-Path $here "related-logs"; New-Item -ItemType Directory -Force $logDir | Out-Null
$log = Join-Path $logDir "$Name.log"
"$(Get-Date -Format s) start Long=$Long" | Add-Content $log
foreach ($s in ($Shorts -split ',')) {
  $ok = $false
  foreach ($try in 1..3) {
    $extra = @(); if ($Channel) { $extra = @("--channel", $Channel) }
    $o = node (Join-Path $here "set-related.mjs") $s $Long $logDir --save --headless @extra 2>&1
    "$(Get-Date -Format s) $s try $try : " + (($o | Where-Object { $_ -match '^(CHANNEL|CURRENT|PICK|SAVED|RELATED_FAILED|SWITCH_BACK_FAILED)' }) -join ' | ') | Add-Content $log
    if ($o -match '^SAVED') { $ok = $true; break }
    Start-Sleep 120
  }
  if (-not $ok) { msg.exe * "Related video for Short $s ($Name) FAILED - set it to $Long in Studio. Log: $log" }
}
"$(Get-Date -Format s) done" | Add-Content $log

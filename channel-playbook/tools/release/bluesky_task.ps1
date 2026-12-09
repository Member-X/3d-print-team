# Schedule a Short's Bluesky post for its YouTube release time (Windows Task Scheduler, one-time task).
# Writes <skills>\social-post\scheduled\<Name>.cmd, registers "LayersExplained Bluesky <Name>" with StartWhenAvailable
# (runs late if the PC was off), and prints the task so you can check the path. The app password comes from the
# user environment variable BLUESKY_APP_PASSWORD at run time; never put it in the .cmd.
# Usage: .\bluesky_task.ps1 -Name sb-short1 -Folder "H:\...\video-scripts\<slug>\short" -At "2026-12-15T13:05"
param([Parameter(Mandatory)][string]$Name, [Parameter(Mandatory)][string]$Folder, [Parameter(Mandatory)][string]$At,
      [string]$Python = (Get-Command python).Source)
$dir = Join-Path $env:USERPROFILE ".claude\skills\social-post\scheduled"
New-Item -ItemType Directory -Force $dir | Out-Null
$cmd = Join-Path $dir "$Name.cmd"
$bsky = Join-Path $env:USERPROFILE ".claude\skills\social-post\bluesky.py"
@"
@echo off
rem Posts $Folder to Bluesky at $At. Made $(Get-Date -Format yyyy-MM-dd).
"$Python" "$bsky" --folder "$Folder" >> "$dir\$Name.log" 2>&1
"@ | Set-Content -Path $cmd -Encoding ascii
# Build the action from a variable path: a literal "...\scheduled\$1.cmd" string once produced broken tasks.
$action = New-ScheduledTaskAction -Execute $cmd
Register-ScheduledTask -TaskName "LayersExplained Bluesky $Name" -Action $action `
  -Trigger (New-ScheduledTaskTrigger -Once -At ([datetime]$At)) `
  -Settings (New-ScheduledTaskSettingsSet -StartWhenAvailable) -Force | Out-Null
Get-ScheduledTask -TaskName "LayersExplained Bluesky $Name" | % { "{0} | {1} | {2}" -f $_.TaskName, $_.Actions[0].Execute, $_.Triggers[0].StartBoundary }

# Installs the playbook's skills into %USERPROFILE%\.claude\skills (Claude Code) and the voice tools into a folder you
# choose. It copies files only and never overwrites an existing file unless you pass -Force. Run from any folder:
#   powershell -ExecutionPolicy Bypass -File channel-playbook\install.ps1 [-VoiceTools "D:\agents-hq-local\tools"] [-Force]
param([string]$VoiceTools = "$env:USERPROFILE\agents-hq-local\tools", [switch]$Force)
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$skills = Join-Path $env:USERPROFILE ".claude\skills"
function Copy-Tree($src, $dst) {
  Get-ChildItem $src -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($src.Length).TrimStart('\'); $to = Join-Path $dst $rel
    New-Item -ItemType Directory -Force (Split-Path $to) | Out-Null
    if ($Force -or -not (Test-Path $to)) { Copy-Item $_.FullName $to; "  + $to" } else { "  = kept $to" }
  }
}
"Skills -> $skills"; Get-ChildItem "$here\skills" -Directory | ForEach-Object { Copy-Tree $_.FullName (Join-Path $skills $_.Name) }
"Voice tools -> $VoiceTools"; Copy-Tree "$here\tools\voice" $VoiceTools
""
"Next (see README.md 'Setup from nothing'):"
"  1. Set user env vars: layersExplainedAzure, BLUESKY_APP_PASSWORD (values from the owner; never commit them)."
"  2. YouTube: put client_secret.json in %USERPROFILE%\.youtube-upload, then: python $skills\youtube-upload\upload.py --auth-only"
"  3. Install the official Remotion skill (remotion-best-practices) and connect Buffer at claude.ai/customize/connectors."
"  4. Run Kokoro setup: $VoiceTools\kokoro-setup.ps1 (optional free voices)."

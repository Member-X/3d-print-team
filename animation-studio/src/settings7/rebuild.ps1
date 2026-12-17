# rebuild.ps1 - re-voice, re-time, re-render and re-mix the 7 Settings Long + 3 Shorts after a script change.
$ErrorActionPreference = "Continue"
$r = "H:\ClaudeStuff\3d-print-team\video-scripts\seven-settings"; $a = "H:\ClaudeStuff\3d-print-team\animation-studio"; $g = "H:\ClaudeStuff\3d-print-team\growkaz-stickman-studio"
$vo = "H:\ClaudeStuff\agents-hq-local\tools\voiceover.py"
$shorts = @(@("short", "seven-settings-ironing-short", "ironing", "S7ShortIron", "Ironing_in_Bambu_Studio_Short"),
            @("short2-holes", "seven-settings-holes-short", "holes", "S7ShortHoles", "Bolt_Wont_Fit_Hole_Compensation_Short"),
            @("short3-elephant", "seven-settings-elephant-short", "elephant", "S7ShortElephant", "Elephant_Foot_Compensation_Short"))
python $vo "$r\seven-settings.md" --voice ryan-uk-hd 2>&1 | Select-Object -Last 1
foreach ($s in $shorts) { python $vo "$r\$($s[0])\$($s[1]).md" --voice ryan-uk-hd 2>&1 | Select-Object -Last 1 }
python "$a\src\settings7\gen_timeline.py" | Select-Object -First 1
foreach ($s in $shorts) { python "$a\src\settings7\gen_timeline.py" "$r\$($s[0])\$($s[1])-voiceover.srt" $s[2] }
Copy-Item "$r\seven-settings-voiceover.wav" "$a\public\settings7\voice.wav" -Force
foreach ($s in $shorts) { Copy-Item "$r\$($s[0])\$($s[1])-voiceover.wav" "$a\public\settings7\short-$($s[2]).wav" -Force }
Set-Location $a
npx remotion render Settings7Long out/s7-silent.mp4 --muted --props=out/noaudio.json 2>&1 | Select-Object -Last 1
foreach ($s in $shorts) { npx remotion render $s[3] "out/$($s[3])-silent.mp4" --muted --props=out/noaudio.json 2>&1 | Select-Object -Last 1 }
python "$a\src\settings7\cuts.py"
Set-Location $g
Copy-Item "$g\projects\s7-mix\input\voiceover.wav" "$g\projects\s7-mix\input\voiceover.old.wav" -Force
Copy-Item "$r\seven-settings-voiceover.wav" "$g\projects\s7-mix\input\voiceover.wav" -Force
Copy-Item "$r\seven-settings-voiceover.srt" "$g\projects\s7-mix\input\script.srt" -Force
python tools\parse_script.py --project projects/s7-mix --script projects/s7-mix/input/script.srt | Select-Object -Last 1
$dur = [double](ffprobe -v error -show_entries format=duration -of csv=p=0 "$a\out\s7-silent.mp4")
$c = Get-Content projects\s7-mix\config.json -Raw | ConvertFrom-Json; $c.duration = $dur; $c | ConvertTo-Json -Depth 5 | Set-Content projects\s7-mix\config.json
node projects\s7-mix\story\make_shots.mjs
Copy-Item "$a\out\s7-silent.mp4" "$g\projects\s7-mix\build\video_silent.mp4" -Force
python audio\mix.py --project projects/s7-mix --no-music 2>&1 | Select-Object -Last 1
Copy-Item "$g\projects\s7-mix\out\7_Bambu_Studio_Settings_Worth_Changing.mp4" "$r\7_Bambu_Studio_Settings_Worth_Changing.mp4" -Force
foreach ($s in $shorts) {
  $out = "$r\$($s[0])\$($s[4]).mp4"
  ffmpeg -v error -y -i "$a\out\$($s[3])-silent.mp4" -i "$r\$($s[0])\$($s[1])-voiceover.wav" -map 0:v -map 1:a -c:v copy -af "apad,loudnorm=I=-14:TP=-2:LRA=11" -c:a aac -b:a 192k -shortest -movflags +faststart $out
}
Write-Output "REBUILD_DONE"

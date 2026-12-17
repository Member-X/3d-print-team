param([string]$Name, [double]$Every = 2)
$src = "H:\ClaudeStuff\3d-print-team\video-scripts\layerling-stencil-bridges-support-rib\footage\$Name.mp4"
$out = "C:\Users\steve\AppData\Local\Temp\claude\231bb4ad4a36b687\1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f\scratchpad\sr\sheet-$($Name -replace '[^A-Za-z0-9]','_').jpg"
$font = "C\:/Windows/Fonts/arial.ttf"
ffmpeg -v error -y -i $src -vf "fps=1/$Every,scale=480:-2,drawtext=fontfile='$font':text='%{pts\:hms}':x=6:y=6:fontsize=20:fontcolor=white:box=1:boxcolor=black@0.6,tile=4x8" -frames:v 1 $out
$out


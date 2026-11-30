# ---------------------------------------------------------------------------
#  optimize-media.ps1
#  Regenerates the light, web-ready files in /assets from your originals in
#  /images and /video. Originals are never modified.
#
#  Needs ffmpeg on PATH. Run from anywhere:
#     powershell -ExecutionPolicy Bypass -File tools\optimize-media.ps1
#
#  Re-run it any time you replace an original image or the video.
# ---------------------------------------------------------------------------
$root = Split-Path -Parent $PSScriptRoot
$img  = Join-Path $root 'images'
$vid  = Join-Path $root 'video'
$out  = Join-Path $root 'assets'
New-Item -ItemType Directory -Force $out | Out-Null

function Convert-ToWebp([string]$src, [string]$dst, [string]$vf, [int]$q = 80) {
  $in = Join-Path $img $src
  if (-not (Test-Path -LiteralPath $in)) { Write-Warning "Missing original: images\$src"; return }
  $target = Join-Path $out $dst
  # -v fatal: phone-edited PNGs carry extra gallery metadata after the image data,
  # which ffmpeg reports noisily but harmlessly. We verify the output instead.
  & ffmpeg -v fatal -y -i $in -frames:v 1 -vf $vf -c:v libwebp -quality $q -compression_level 6 $target
  Test-Output $target ("images\{0}" -f $src)
}

function Test-Output([string]$target, [string]$label) {
  $f = Get-Item -LiteralPath $target -ErrorAction SilentlyContinue
  if ($f -and $f.Length -gt 0) { Write-Host ("  {0,-28} -> assets\{1}" -f $label, $f.Name) }
  else { Write-Warning ("FAILED: {0} -> {1}" -f $label, $target) }
}

Write-Host 'Illustrations'
Convert-ToWebp 'card_haldi.png'        'haldi.webp'          'scale=1080:-2'
Convert-ToWebp 'card_sangeet.png'      'sangeet.webp'        'scale=1080:-2'
Convert-ToWebp 'card_baarat.png'       'baraat.webp'         "scale='min(1080,iw)':-2"
Convert-ToWebp 'card_varmala.png'      'varmala.webp'        'scale=1080:-2'
Convert-ToWebp 'marriage_mobile.png'   'wedding-mandap.webp' 'scale=1080:-2'
Convert-ToWebp 'haldi_mobile.png'      'day-one.webp'        'scale=1080:-2'
Convert-ToWebp 'card_farewell.png'     'terrace.webp'        'scale=1080:-2'
# Misted-glass version of the terrace view (blurred, softened, lifted towards white)
Convert-ToWebp 'card_farewell.png'     'terrace-mist.webp'   'scale=540:-2,eq=saturation=0.6,gblur=sigma=11,lutrgb=r=val*0.52+118:g=val*0.52+120:b=val*0.52+124' 72
# Palace doors, split down the painted seam into two leaves
Convert-ToWebp '.cover.png'            'door-left.webp'      'scale=1440:-2,crop=iw/2:ih:0:0'
Convert-ToWebp '.cover.png'            'door-right.webp'     'scale=1440:-2,crop=iw/2:ih:iw/2:0'
Convert-ToWebp '.cover_desktop.png'    'backdrop-desktop.webp' 'scale=1920:-2' 74
# Cut-out illustrations (white backgrounds blend into the paper via CSS multiply)
Convert-ToWebp 'ganpati.png'           'ganpati.webp'        'scale=640:-2'
Convert-ToWebp '.haldi.png'            'look-haldi.webp'     'scale=900:-2'
Convert-ToWebp '.sangeet.jpg'          'look-sangeet.webp'   'crop=iw:ih*0.985:0:ih*0.015,scale=900:-2'
Convert-ToWebp 'marriage.png'          'look-wedding.webp'   'scale=900:-2'

Write-Host 'Video'
$video = Join-Path $vid 'opening.mp4'
if (Test-Path -LiteralPath $video) {
  $dur = [double](& ffprobe -v error -show_entries format=duration -of csv=p=0 $video)
  # Opening gate film (keeps its soundtrack), web-optimised with fast start
  & ffmpeg -v error -y -i $video -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 25 -preset slow -movflags +faststart -c:a aac -b:a 96k (Join-Path $out 'opening-gate.mp4')
  Test-Output (Join-Path $out 'opening-gate.mp4') 'video\opening.mp4'
  # First frame (closed gate) and final frame (resort aerial) as stills
  & ffmpeg -v error -y -i $video -frames:v 1 -c:v libwebp -quality 82 (Join-Path $out 'gate-poster.webp')
  Test-Output (Join-Path $out 'gate-poster.webp') 'video\opening.mp4 (first frame)'
  # Decode the final second into a temp PNG (-update 1 overwrites, leaving the true
  # last frame), then encode that single frame to WebP.
  $tmpPng = Join-Path ([IO.Path]::GetTempPath()) 'pt-last-frame.png'
  & ffmpeg -v error -y -sseof -1 -i $video -update 1 $tmpPng
  & ffmpeg -v error -y -i $tmpPng -frames:v 1 -c:v libwebp -quality 82 (Join-Path $out 'hero-resort.webp')
  Remove-Item -LiteralPath $tmpPng -ErrorAction SilentlyContinue
  Test-Output (Join-Path $out 'hero-resort.webp') 'video\opening.mp4 (last frame)'
  # Seamless "boomerang" loop of the aerial shot for the destination section (silent)
  $loopStart = ([math]::Max(0, $dur - 4.4)).ToString('0.###', [Globalization.CultureInfo]::InvariantCulture)
  & ffmpeg -v error -y -ss $loopStart -i $video -t 4.4 -filter_complex "[0:v]setpts=PTS-STARTPTS,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0,format=yuv420p[v]" -map "[v]" -c:v libx264 -profile:v high -crf 27 -preset slow -movflags +faststart -an (Join-Path $out 'resort-loop.mp4')
  Test-Output (Join-Path $out 'resort-loop.mp4') 'video\opening.mp4 (aerial loop)'
} else {
  Write-Warning 'Missing original: video\opening.mp4'
}

Write-Host ''
Write-Host 'Done. Output sizes:'
Get-ChildItem $out -File | Where-Object { $_.Extension -ne '.txt' } | Sort-Object Name | ForEach-Object { '  {0,-24} {1,8:N0} KB' -f $_.Name, ($_.Length / 1KB) }

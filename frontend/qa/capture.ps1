<#
  Visual QA capture for the Furniture City demo.

  Prerequisites
    1. `npm.cmd run build`
    2. `npm.cmd run preview -- --port 4173 --strictPort`   (in another shell)

  Usage
    powershell -ExecutionPolicy Bypass -File qa\capture.ps1

  Output
    $env:TEMP\opencode\shots\*.png

  Why a harness instead of plain --window-size screenshots: Chrome headless
  clamps its window to a 512px minimum, so `--window-size=390` silently
  produces a screenshot cropped out of a 512px render. That produced a
  convincing but fake "horizontal overflow on mobile" bug during Phase 2.
  qa\__shot.html renders the app in an iframe at a true 390px viewport.
#>
param(
  [string]$BaseUrl = 'http://localhost:4173',
  [string]$OutDir = (Join-Path $env:TEMP 'opencode\shots')
)

$ErrorActionPreference = 'Stop'

$chromeCandidates = @(
  "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
)
$chrome = $chromeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { throw 'No Chrome/Edge found.' }

$projectRoot = Split-Path $PSScriptRoot -Parent
$dist = Join-Path $projectRoot 'dist'
if (-not (Test-Path (Join-Path $dist 'index.html'))) { throw 'dist\index.html missing — run npm run build first.' }

# dist is emptied on every build, so the harness has to be re-seeded each run.
Copy-Item (Join-Path $PSScriptRoot '__shot.html') (Join-Path $dist '__shot.html') -Force

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
Add-Type -AssemblyName System.Drawing

# name, width, height, scrollY, uiButtonLabel
$shots = @(
  @('d_top',   1440, 1000,    0, ''),
  @('d_type',  1440, 1000, 1500, ''),
  @('d_low',   1440, 1000, 3200, ''),
  @('d_media', 1440, 1000, 4100, ''),
  @('m_top',    390,  900,    0, ''),
  @('m_mid',    390,  900, 1500, ''),
  @('m_low',    390,  900, 3400, ''),
  @('ui_drawer',1440, 900, 2400, 'Open drawer'),
  @('ui_dialog',1440, 900, 2400, 'Open dialog'),
  @('ui_toast', 1440, 900, 2400, 'Fire a toast'),
  # Phase 3 — shared shell
  @('c_menu',    1440, 900,    0, 'Categories'),
  @('c_search',  1440, 900,    0, 'Search'),
  @('c_cart',    1440, 900,    0, 'Enquiry list'),
  @('c_wish',    1440, 900,    0, 'Saved pieces'),
  @('c_nav',      390, 900,    0, 'Open menu')
)

foreach ($s in $shots) {
  $name = $s[0]; $w = $s[1]; $h = $s[2]; $y = $s[3]; $ui = $s[4]
  $raw = Join-Path $OutDir "$name`_raw.png"
  if (Test-Path $raw) { Remove-Item $raw -Force }

  # Never narrower than Chrome's 512px floor; the iframe supplies the real width.
  $winW = [Math]::Max($w, 520)
  $url = "$BaseUrl/__shot.html?w=$w&h=$h&y=$y"
  if ($ui) { $url += '&ui=' + [uri]::EscapeDataString($ui) }

  # Renamed from `$args`, which is a PowerShell automatic variable.
  $chromeArgs = @(
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--no-first-run', '--no-default-browser-check',
    '--virtual-time-budget=15000',
    "--window-size=$winW,$h",
    "--screenshot=$raw",
    $url
  )
  # Start-Process rather than `& $chrome`: Chrome always writes to stderr, and
  # PowerShell turns that into ErrorRecord objects that abort under Stop.
  # Output is redirected so Chrome's "N bytes written" chatter stays out of
  # the report.
  $so = Join-Path $env:TEMP ('chrome-so-' + [guid]::NewGuid().ToString('N') + '.log')
  $se = Join-Path $env:TEMP ('chrome-se-' + [guid]::NewGuid().ToString('N') + '.log')
  try {
    $null = Start-Process -FilePath $chrome -ArgumentList $chromeArgs -Wait -PassThru -NoNewWindow `
      -RedirectStandardOutput $so -RedirectStandardError $se
  } finally {
    Remove-Item $so, $se -Force -ErrorAction SilentlyContinue
  }

  if (-not (Test-Path $raw)) { Write-Warning "$name FAILED"; continue }

  # Crop the 520px+ window down to the viewport width under test.
  $src = [System.Drawing.Image]::FromFile($raw)
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage(
    $src,
    (New-Object System.Drawing.Rectangle(0, 0, $w, $h)),
    (New-Object System.Drawing.Rectangle(0, 0, $w, $h)),
    [System.Drawing.GraphicsUnit]::Pixel
  )
  $dest = Join-Path $OutDir "$name.png"
  $bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose(); $src.Dispose()
  Remove-Item $raw -Force
  Write-Output "$name.png"
}

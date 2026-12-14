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

# name, width, height, scrollY, uiButtonLabel, route, selector
#   route — hash route under test; default "#/" (the homepage since Phase 4)
#   sel   — when set, scrolls that element to the top INSTEAD of scrollY, so
#           homepage sections can be captured without magic pixel offsets
$shots = @(
  # Phase 2 — design system (moved off "/" to "#/design-system" in Phase 4)
  @('d_top',    1440, 1000,    0, '', '#/design-system', ''),
  @('d_type',   1440, 1000, 1500, '', '#/design-system', ''),
  @('d_low',    1440, 1000, 3200, '', '#/design-system', ''),
  @('d_media',  1440, 1000, 4100, '', '#/design-system', ''),
  @('m_top',     390,  900,    0, '', '#/design-system', ''),
  @('m_mid',     390,  900, 1500, '', '#/design-system', ''),
  @('m_low',     390,  900, 3400, '', '#/design-system', ''),
  @('ui_drawer',1440,  900, 2400, 'Open drawer', '#/design-system', ''),
  @('ui_dialog',1440,  900, 2400, 'Open dialog', '#/design-system', ''),
  @('ui_toast', 1440,  900, 2400, 'Fire a toast', '#/design-system', ''),
  # Phase 3 — shared shell (exercised on the homepage)
  @('c_menu',   1440,  900,    0, 'Categories', '#/', ''),
  @('c_search', 1440,  900,    0, 'Search', '#/', ''),
  @('c_cart',   1440,  900,    0, 'Enquiry list', '#/', ''),
  @('c_wish',   1440,  900,    0, 'Saved pieces', '#/', ''),
  @('c_nav',     390,  900,    0, 'Open menu', '#/', ''),
  # Phase 4 — homepage, one shot per section (desktop 1440 / mobile 390)
  @('h_hero',      1440, 1000, 0, '', '#/', 'main > section:nth-of-type(1)'),
  @('h_categories',1440, 1000, 0, '', '#/', 'main > section:nth-of-type(2)'),
  @('h_featured',  1440, 1000, 0, '', '#/', 'main > section:nth-of-type(3)'),
  @('h_editorial', 1440, 1000, 0, '', '#/', 'main > section:nth-of-type(4)'),
  @('h_popular',   1440, 1000, 0, '', '#/', 'main > section:nth-of-type(5)'),
  @('h_brand',     1440, 1000, 0, '', '#/', 'main > section:nth-of-type(6)'),
  @('h_spaces',    1440, 1000, 0, '', '#/', 'main > section:nth-of-type(7)'),
  @('h_enquiry',   1440, 1000, 0, '', '#/', 'main > section:nth-of-type(8)'),
  @('hm_hero',      390,  900, 0, '', '#/', 'main > section:nth-of-type(1)'),
  @('hm_categories',390,  900, 0, '', '#/', 'main > section:nth-of-type(2)'),
  @('hm_featured',  390,  900, 0, '', '#/', 'main > section:nth-of-type(3)'),
  @('hm_editorial', 390,  900, 0, '', '#/', 'main > section:nth-of-type(4)'),
  @('hm_popular',   390,  900, 0, '', '#/', 'main > section:nth-of-type(5)'),
  @('hm_brand',     390,  900, 0, '', '#/', 'main > section:nth-of-type(6)'),
  @('hm_spaces',    390,  900, 0, '', '#/', 'main > section:nth-of-type(7)'),
  @('hm_enquiry',   390,  900, 0, '', '#/', 'main > section:nth-of-type(8)')
)

foreach ($s in $shots) {
  $name = $s[0]; $w = $s[1]; $h = $s[2]; $y = $s[3]; $ui = $s[4]
  $route = if ($s.Length -gt 5 -and $s[5]) { $s[5] } else { '#/' }
  $sel = if ($s.Length -gt 6) { $s[6] } else { '' }
  $raw = Join-Path $OutDir "$name`_raw.png"
  if (Test-Path $raw) { Remove-Item $raw -Force }

  # Never narrower than Chrome's 512px floor; the iframe supplies the real width.
  $winW = [Math]::Max($w, 520)
  $url = "$BaseUrl/__shot.html?w=$w&h=$h&y=$y&route=" + [uri]::EscapeDataString($route)
  if ($sel) { $url += '&sel=' + [uri]::EscapeDataString($sel) }
  if ($ui) { $url += '&ui=' + [uri]::EscapeDataString($ui) }

  # Renamed from `$args`, which is a PowerShell automatic variable.
  $chromeArgs = @(
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--no-first-run', '--no-default-browser-check',
    # Reveal fades sections in via IntersectionObserver, which only evaluates
    # during rendering steps. Headless paints while the page loads but not
    # after the harness's late programmatic scroll, so a scrolled-to section
    # header would be captured at opacity 0 — a convincing but fake "missing
    # heading". Reduced motion is the supported path that renders every
    # Reveal visible on first paint (Reveal checks prefers-reduced-motion),
    # which also stabilises the hero against whichever video frame is showing.
    '--force-prefers-reduced-motion',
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

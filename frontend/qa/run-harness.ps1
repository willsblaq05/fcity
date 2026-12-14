<#
  Behavioural QA runner. Complements capture.ps1 (visual) with the three
  assertion harnesses that must pass before a phase is reported:

      powershell -ExecutionPolicy Bypass -File qa\run-harness.ps1
      powershell -ExecutionPolicy Bypass -File qa\run-harness.ps1 -Name __home

  Prerequisites: `npm run build`, harnesses copied into dist/, preview up.

  Why Start-Process instead of `& $chrome`: a direct invocation swallows the
  dumped DOM entirely on this machine (empty stdout, no exit code), while the
  redirected form — which capture.ps1 has always used — returns it reliably.
#>
param(
  [string]$BaseUrl = 'http://localhost:4174',
  [string]$Name = ''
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

# virtual-time budgets differ per harness (see the comment in each file).
$harnesses = if ($Name) { @($Name) } else { @('__a11y', '__chrome', '__home', '__overflow') }
$budgets = @{ __a11y = 25000; __chrome = 70000; __home = 35000; __overflow = 95000 }

$failedTotal = 0
foreach ($h in $harnesses) {
  $udd = Join-Path $env:TEMP ('chrome-qa-' + [guid]::NewGuid().ToString('N'))
  $so = Join-Path $env:TEMP ('qa-so-' + [guid]::NewGuid().ToString('N') + '.log')
  $se = Join-Path $env:TEMP ('qa-se-' + [guid]::NewGuid().ToString('N') + '.log')
  $budget = if ($budgets.ContainsKey($h)) { $budgets[$h] } else { 30000 }

  try {
    $p = Start-Process -FilePath $chrome -ArgumentList @(
      '--headless=new', '--disable-gpu', '--hide-scrollbars',
      '--no-first-run', '--no-default-browser-check',
      "--user-data-dir=$udd",
      "--virtual-time-budget=$budget",
      '--dump-dom', "$BaseUrl/$h.html"
    ) -Wait -PassThru -NoNewWindow -RedirectStandardOutput $so -RedirectStandardError $se

    $html = Get-Content $so -Raw
    if (-not $html) {
      Write-Output "=== $h : NO OUTPUT (exit=$($p.ExitCode))"
      Get-Content $se -TotalCount 5 | ForEach-Object { Write-Output "    $_" }
      $failedTotal++
      continue
    }

    $title = if ($html -match '<title>([^<]*)</title>') { $Matches[1] } else { 'NO_TITLE' }
    $checks = [regex]::Matches($html, '(PASS|FAIL)\s+[^\r\n<]+')
    $fails = @($checks | Where-Object { $_.Value.StartsWith('FAIL') })
    Write-Output "=== $h → $title | checks=$($checks.Count) fails=$($fails.Count)"
    $fails | ForEach-Object { Write-Output ('  ' + $_.Value) }

    # Harnesses signal failure differently: __a11y/__chrome/__home print FAIL
    # lines and title "… FAILED", __overflow reports "N WIDTHS OVERFLOW" in the
    # title only, and any harness may go "FATAL". Treat all three as failure.
    # "WIDTHS OVERFLOW" specifically — __overflow's title always begins
    # "OVERFLOW_DONE::", so a bare /OVERFLOW/ would fail even when clean.
    $titleFailed = $title -match 'FAILED|WIDTHS OVERFLOW|FATAL|NO_TITLE'
    if ($fails.Count -gt 0 -or $titleFailed) {
      if ($titleFailed -and $fails.Count -eq 0) { Write-Output "  (title signals failure: $title)" }
      $failedTotal++
    }
  } finally {
    Remove-Item $udd -Recurse -Force -ErrorAction SilentlyContinue
    Remove-Item $so, $se -Force -ErrorAction SilentlyContinue
  }
}

if ($failedTotal -gt 0) { exit 1 }
Write-Output 'ALL HARNESSES GREEN'

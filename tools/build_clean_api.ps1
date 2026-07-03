$repoRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
$sourcePath = Join-Path $repoRoot 'assets/js/services/api.js.bak'
$targetPath = Join-Path $repoRoot 'assets/js/services/api.js'
$cleanPath = Join-Path $repoRoot 'assets/js/services/api.js.cleaned'
$reportPath = Join-Path $repoRoot 'assets/js/services/api_cleanup_report.txt'

$text = Get-Content -Path $sourcePath -Raw
$start = $text.IndexOf('window.API')
if ($start -lt 0) { throw 'window.API not found' }
$assign = $text.IndexOf('=', $start)
$openBrace = $text.IndexOf('{', $assign)
if ($openBrace -lt 0) { throw 'opening brace not found' }

$idx = $openBrace + 1
$depth = 1
$inString = $false
$quote = ''
$escape = $false
$inLineComment = $false
$inBlockComment = $false
while ($idx -lt $text.Length) {
  $ch = $text[$idx]
  $next = if ($idx + 1 -lt $text.Length) { $text[$idx + 1] } else { '' }
  if ($inLineComment) {
    if ($ch -eq "`n") { $inLineComment = $false }
  } elseif ($inBlockComment) {
    if ($ch -eq '*' -and $next -eq '/') { $inBlockComment = $false; $idx++ }
  } elseif ($inString) {
    if ($escape) { $escape = $false }
    elseif ($ch -eq '\\') { $escape = $true }
    elseif ($ch -eq $quote) { $inString = $false }
  } else {
    if ($ch -eq '/' -and $next -eq '/') { $inLineComment = $true; $idx++ }
    elseif ($ch -eq '/' -and $next -eq '*') { $inBlockComment = $true; $idx++ }
    elseif ($ch -eq '"' -or $ch -eq "'") { $inString = $true; $quote = $ch }
    elseif ($ch -eq '{') { $depth++ }
    elseif ($ch -eq '}') { $depth--; if ($depth -eq 0) { break } }
  }
  $idx++
}
if ($depth -ne 0) { throw 'matching closing brace not found' }
$closeBrace = $idx

$bodyText = $text.Substring($openBrace + 1, $closeBrace - $openBrace - 1)
$props = @()
$i = 0
function Skip-WhitespaceAndComments([string]$s, [int]$pos) {
  while ($pos -lt $s.Length) {
    $ch = $s[$pos]
    $next = if ($pos + 1 -lt $s.Length) { $s[$pos + 1] } else { '' }
    if ([char]::IsWhiteSpace($ch)) { $pos++ }
    elseif ($ch -eq '/' -and $next -eq '/') {
      while ($pos -lt $s.Length -and $s[$pos] -ne "`n") { $pos++ }
    } elseif ($ch -eq '/' -and $next -eq '*') {
      $pos += 2
      while ($pos -lt $s.Length -and -not ($s[$pos] -eq '*' -and $pos + 1 -lt $s.Length -and $s[$pos + 1] -eq '/')) { $pos++ }
      if ($pos -lt $s.Length) { $pos += 2 }
    } elseif ($ch -eq ',') {
      $pos++
    } else { break }
  }
  return $pos
}

while ($i -lt $bodyText.Length) {
  $i = Skip-WhitespaceAndComments $bodyText $i
  if ($i -ge $bodyText.Length) { break }

  $key = ''
  if ($bodyText[$i] -eq '"' -or $bodyText[$i] -eq "'") {
    $q = $bodyText[$i]
    $j = $i + 1
    $escape = $false
    while ($j -lt $bodyText.Length) {
      $ch = $bodyText[$j]
      if ($escape) { $escape = $false }
      elseif ($ch -eq '\\') { $escape = $true }
      elseif ($ch -eq $q) { break }
      $j++
    }
    if ($j -ge $bodyText.Length) { throw 'unterminated property key' }
    $key = $bodyText.Substring($i + 1, $j - $i - 1)
    $i = $j + 1
  } else {
    $j = $i
    while ($j -lt $bodyText.Length -and ($bodyText[$j] -match '[A-Za-z0-9_$]')) { $j++ }
    if ($j -eq $i) { throw 'failed to parse property key' }
    $key = $bodyText.Substring($i, $j - $i)
    $i = $j
  }

  $i = Skip-WhitespaceAndComments $bodyText $i
  if ($i -ge $bodyText.Length -or $bodyText[$i] -ne ':') { throw ('expected colon after property {0}' -f $key) }
  $i++
  $i = Skip-WhitespaceAndComments $bodyText $i

  $valStart = $i
  $braceDepth = 0
  $bracketDepth = 0
  $parenDepth = 0
  $inString = $false
  $quote = ''
  $escape = $false
  $inLineComment = $false
  $inBlockComment = $false
  while ($i -lt $bodyText.Length) {
    $ch = $bodyText[$i]
    $next = if ($i + 1 -lt $bodyText.Length) { $bodyText[$i + 1] } else { '' }
    if ($inLineComment) {
      if ($ch -eq "`n") { $inLineComment = $false }
    } elseif ($inBlockComment) {
      if ($ch -eq '*' -and $next -eq '/') { $inBlockComment = $false; $i++ }
    } elseif ($inString) {
      if ($escape) { $escape = $false }
      elseif ($ch -eq '\\') { $escape = $true }
      elseif ($ch -eq $quote) { $inString = $false }
    } else {
      if ($ch -eq '/' -and $next -eq '/') { $inLineComment = $true; $i++ }
      elseif ($ch -eq '/' -and $next -eq '*') { $inBlockComment = $true; $i++ }
      elseif ($ch -eq '"' -or $ch -eq "'") { $inString = $true; $quote = $ch }
      elseif ($ch -eq '{') { $braceDepth++ }
      elseif ($ch -eq '}') { if ($braceDepth -gt 0) { $braceDepth-- } }
      elseif ($ch -eq '[') { $bracketDepth++ }
      elseif ($ch -eq ']') { if ($bracketDepth -gt 0) { $bracketDepth-- } }
      elseif ($ch -eq '(') { $parenDepth++ }
      elseif ($ch -eq ')') { if ($parenDepth -gt 0) { $parenDepth-- } }
      elseif ($ch -eq ',' -and $braceDepth -eq 0 -and $bracketDepth -eq 0 -and $parenDepth -eq 0) { break }
    }
    $i++
  }
  $valText = $bodyText.Substring($valStart, $i - $valStart).Trim()
  $props += [pscustomobject]@{ Name = $key; Value = $valText }
  if ($i -lt $bodyText.Length -and $bodyText[$i] -eq ',') { $i++ }
}

$seen = @{}
$ordered = @()
for ($j = $props.Count - 1; $j -ge 0; $j--) {
  $entry = $props[$j]
  if (-not $seen.ContainsKey($entry.Name)) {
    $seen[$entry.Name] = $true
    $ordered = ,$entry + $ordered
  }
}

$bodyLines = @()
foreach ($entry in $ordered) {
  $name = $entry.Name
  $value = $entry.Value
  if ($name -match '^[A-Za-z_$][A-Za-z0-9_$]*$') {
    $bodyLines += ('  {0}: {1}' -f $name, $value)
  } else {
    $bodyLines += ('  "{0}": {1}' -f $name, $value)
  }
}

$prefix = $text.Substring(0, $openBrace)
$suffix = $text.Substring($closeBrace + 1)
if ($suffix.StartsWith(';')) { $suffix = $suffix.Substring(1) }
$newText = $prefix + "{`n" + ($bodyLines -join ",`n`n") + "`n};" + $suffix
Set-Content -Path $cleanPath -Value $newText -Encoding UTF8
Set-Content -Path $targetPath -Value $newText -Encoding UTF8

$counts = @{}
foreach ($entry in $props) {
  if (-not $counts.ContainsKey($entry.Name)) { $counts[$entry.Name] = 0 }
  $counts[$entry.Name]++
}
$dupReport = @()
$dupReport += ('total_properties: {0}' -f $props.Count)
$dupReport += ('unique_properties: {0}' -f $ordered.Count)
$dupReport += ('duplicate_names: {0}' -f (($counts.GetEnumerator() | Where-Object { $_.Value -gt 1 }).Count))
foreach ($entry in ($counts.GetEnumerator() | Where-Object { $_.Value -gt 1 } | Sort-Object Name)) {
  $dupReport += ('{0}: {1}' -f $entry.Name, $entry.Value)
}
Set-Content -Path $reportPath -Value ($dupReport -join [Environment]::NewLine) -Encoding UTF8

Write-Output ('WROTE {0}' -f $targetPath)
Write-Output ('WROTE {0}' -f $cleanPath)
Write-Output ('WROTE {0}' -f $reportPath)

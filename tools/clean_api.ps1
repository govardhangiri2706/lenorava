$source = 'assets/js/services/api.js'
$cleaned = 'assets/js/services/api.js.cleaned'
$report = 'assets/js/services/api_cleanup_report.txt'
$text = Get-Content -Path $source -Raw
$start = $text.IndexOf('window.API')
if ($start -lt 0) { Write-Error 'window.API not found'; exit 1 }
$assign = $text.IndexOf('=', $start)
if ($assign -lt 0) { Write-Error 'assignment operator not found'; exit 1 }
$brace = $text.IndexOf('{', $assign)
if ($brace -lt 0) { Write-Error 'opening brace not found'; exit 1 }
$idx = $brace + 1
$depth = 1
$inStr = $false
$quote = ''
escape = $false
while ($idx -lt $text.Length) {
    $ch = $text[$idx]
    if ($inStr) {
        if ($escape) {
            $escape = $false
        } elseif ($ch -eq '\\') {
            $escape = $true
        } elseif ($ch -eq $quote) {
            $inStr = $false
        }
    } else {
        if ($ch -eq '"' -or $ch -eq "'") {
            $inStr = $true
            $quote = $ch
        } elseif ($ch -eq '{') {
            $depth++
        } elseif ($ch -eq '}') {
            $depth--
            if ($depth -eq 0) { break }
        }
    }
    $idx++
}
if ($depth -ne 0) { Write-Error 'closing brace not found or unmatched'; exit 1 }
$end = $idx
$objText = $text.Substring($brace + 1, $end - $brace - 1)
$props = @()
$i = 0
function SkipSpaces([string]$s, [int]$pos) {
    while ($pos -lt $s.Length -and ($s[$pos] -eq ' ' -or $s[$pos] -eq '`t' -or $s[$pos] -eq '`r' -or $s[$pos] -eq '`n' -or $s[$pos] -eq ',')) { $pos++ }
    return $pos
}
while ($i -lt $objText.Length) {
    $i = SkipSpaces $objText $i
    if ($i -ge $objText.Length) { break }
    $key = ''
    if ($objText[$i] -eq '"' -or $objText[$i] -eq "'") {
        $q = $objText[$i]
        $j = $i + 1
        while ($j -lt $objText.Length) {
            if ($objText[$j] -eq $q -and $objText[$j - 1] -ne '\\') { break }
            $j++
        }
        if ($j -ge $objText.Length) { Write-Error 'unterminated key string'; exit 1 }
        $key = $objText.Substring($i + 1, $j - $i - 1)
        $i = $j + 1
    } else {
        $m = [regex]::Match($objText.Substring($i), '^[A-Za-z_$][A-Za-z0-9_$]*\s*:')
        if (-not $m.Success) { Write-Error "failed to parse key at position $i"; exit 1 }
        $key = $m.Value.TrimEnd(':').Trim()
        $i += $m.Length
    }
    while ($i -lt $objText.Length -and $objText[$i] -ne ':') { $i++ }
    if ($i -ge $objText.Length) { Write-Error 'missing colon after key'; exit 1 }
    $i++ # skip colon
    while ($i -lt $objText.Length -and ($objText[$i] -eq ' ' -or $objText[$i] -eq '`t' -or $objText[$i] -eq '`r' -or $objText[$i] -eq '`n')) { $i++ }
    $valStart = $i
    $depth2 = 0
    $inStr = $false
    $quote = ''
escape = $false
    while ($i -lt $objText.Length) {
        $ch = $objText[$i]
        if ($inStr) {
            if ($escape) {
                $escape = $false
            } elseif ($ch -eq '\\') {
                $escape = $true
            } elseif ($ch -eq $quote) {
                $inStr = $false
            }
        } else {
            if ($ch -eq '"' -or $ch -eq "'") {
                $inStr = $true
                $quote = $ch
            } elseif ($ch -eq '{' -or $ch -eq '[' -or $ch -eq '(') {
                $depth2++
            } elseif ($ch -eq '}' -or $ch -eq ']' -or $ch -eq ')') {
                if ($depth2 -gt 0) { $depth2-- }
            } elseif ($ch -eq ',' -and $depth2 -eq 0) {
                break
            }
        }
        $i++
    }
    $val = $objText.Substring($valStart, $i - $valStart).TrimEnd()
    $props += [pscustomobject]@{ Key = $key; Value = $val }
    if ($i -lt $objText.Length -and $objText[$i] -eq ',') { $i++ }
}
$seen = @{}
$unique = @()
for ($j = $props.Count - 1; $j -ge 0; $j--) {
    $entry = $props[$j]
    if (-not $seen.ContainsKey($entry.Key)) {
        $seen[$entry.Key] = $true
        $unique = ,$entry + $unique
    }
}
$lines = @()
foreach ($entry in $unique) {
    if ($entry.Key -match '^[A-Za-z_$][A-Za-z0-9_$]*$') {
        $lines += ('  {0}: {1}' -f $entry.Key, $entry.Value)
    } else {
        $lines += ('  "{0}": {1}' -f $entry.Key, $entry.Value)
    }
}
$newText = $text.Substring(0, $brace + 1) + "`n" + ($lines -join ",`n`n") + "`n" + $text.Substring($end)
Set-Content -Path $cleaned -Value $newText -Encoding UTF8
$dupReport = @()
$counts = @{}
foreach ($entry in $props) {
    if (-not $counts.ContainsKey($entry.Key)) { $counts[$entry.Key] = 0 }
    $counts[$entry.Key]++
}
foreach ($k in $counts.Keys | Sort-Object) {
    if ($counts[$k] -gt 1) { $dupReport += ('{0}: {1}' -f $k, $counts[$k]) }
}
$dupReport | Set-Content -Path $report -Encoding UTF8
Write-Output ('WROTE {0} with {1} duplicate keys removed' -f $cleaned, $dupReport.Count)
Write-Output ('REPORT {0}' -f $report)
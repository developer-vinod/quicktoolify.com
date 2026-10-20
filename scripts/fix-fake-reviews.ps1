# fix-fake-reviews.ps1
# Replaces fabricated "XK+ 5-Star Reviews" stat with verifiable "Instant Results"
# in j2p-stats-bar sections across all tool page.tsx files.
# Safe: only touches the specific pattern, preserves all surrounding JSX.

$toolsDir = "e:\xampp\htdocs\New quicktoolify\app\tools"
$files = Get-ChildItem -Path $toolsDir -Recurse -Filter "page.tsx"

$changed = 0
$pattern = '<div className="j2p-stat"><span className="j2p-stat-num">[\d\.\,]+[KkMm]?\+?</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>'
$replacement = '<div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>'

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    if ($content -match $pattern) {
        $newContent = [regex]::Replace($content, $pattern, $replacement)
        if ($newContent -ne $content) {
            Set-Content -Path $file.FullName -Value $newContent -Encoding UTF8 -NoNewline
            $changed++
            Write-Host "Fixed: $($file.FullName.Replace('e:\xampp\htdocs\New quicktoolify\', ''))"
        }
    }
}

Write-Host ""
Write-Host "Done. $changed files updated."

# fix-fake-reviews-props.ps1
# Removes fabricated reviews='...' props from ToolHeader across all tool pages.
# These props render unverified review counts visibly on the page.

$toolsDir = "e:\xampp\htdocs\New quicktoolify\app\tools"
$files = Get-ChildItem -Path $toolsDir -Recurse -Filter "page.tsx"

$changed = 0
# Match both double-quote and single-quote variants
$pattern = '\s*reviews=[''"][^''"]*[''"]'

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    if ($content -match $pattern) {
        $newContent = [regex]::Replace($content, $pattern, '')
        if ($newContent -ne $content) {
            Set-Content -Path $file.FullName -Value $newContent -Encoding UTF8 -NoNewline
            $changed++
            Write-Host "Fixed: $($file.Name)"
        }
    }
}
Write-Host "Done. $changed files updated."

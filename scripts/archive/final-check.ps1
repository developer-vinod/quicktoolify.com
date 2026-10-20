Set-Location "e:\xampp\htdocs\New quicktoolify"
Write-Host "=== Final Verification ==="

$r = (Get-ChildItem "app\tools" -Recurse -Filter "page.tsx" | Select-String "5-Star Reviews" -List).Count
Write-Host "5-Star Reviews remaining in tool pages: $r $(if ($r -eq 0) { '[PASS]' } else { '[FAIL]' })"

$r2 = (Get-ChildItem "app" -Recurse -Filter "*.tsx" | Select-String "1M\+" -List | Where-Object { $_.Path -notlike "*qt-controller*" }).Count
Write-Host "1M+ claims outside qt-controller: $r2 $(if ($r2 -eq 0) { '[PASS]' } else { '[FAIL]' })"

$r3 = (Select-String "components\Hero.tsx" -Pattern "200\+").Count
Write-Host "Hero H1 still says 200+: $r3 $(if ($r3 -eq 0) { '[PASS]' } else { '[FAIL]' })"

$r4 = (Select-String "components\Hero.tsx" -Pattern "240\+").Count
Write-Host "Hero H1 now says 240+: $r4 $(if ($r4 -gt 0) { '[PASS]' } else { '[FAIL]' })"

$r5 = (Select-String "components\Sections.tsx" -Pattern "compress-images-free-online-guide").Count
Write-Host "Hardcoded blog slugs in Sections.tsx: $r5 $(if ($r5 -eq 0) { '[PASS]' } else { '[FAIL]' })"

$r6 = (Select-String "components\Sections2.tsx" -Pattern "slug: .unit-converter.").Count
Write-Host "Broken /category/unit-converter link: $r6 $(if ($r6 -eq 0) { '[PASS]' } else { '[FAIL]' })"

$r7 = (Select-String "app\tools\graphql-tester\page.tsx" -Pattern "ImageToolUploaderClient").Count
Write-Host "Old image uploader in graphql-tester: $r7 $(if ($r7 -eq 0) { '[PASS]' } else { '[FAIL]' })"

$r8 = (Select-String "app\tools\graphql-tester\page.tsx" -Pattern "GraphqlTesterClient").Count
Write-Host "New GraphQL client in graphql-tester: $r8 $(if ($r8 -gt 0) { '[PASS]' } else { '[FAIL]' })"

$r9 = (Select-String "app\category\[slug]\page.tsx" -Pattern "Sarah Johnson|Mike Chen|Emma Rodriguez").Count
Write-Host "Fake testimonials in category page: $r9 $(if ($r9 -eq 0) { '[PASS]' } else { '[FAIL]' })"

$r10 = (Select-String "components\Footer.tsx" -Pattern "99%.*Satisfaction").Count
Write-Host "99% Satisfaction in Footer: $r10 $(if ($r10 -eq 0) { '[PASS]' } else { '[FAIL]' })"

$r11 = (Select-String "components\Sections2.tsx" -Pattern "99%.*Satisfaction").Count
Write-Host "99% Satisfaction in Sections2: $r11 $(if ($r11 -eq 0) { '[PASS]' } else { '[FAIL]' })"

Write-Host ""
Write-Host "=== Sitemap Validator ==="
node scripts/validate-sitemap.mjs

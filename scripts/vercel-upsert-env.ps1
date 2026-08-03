# vercel-upsert-env.ps1
# Usage: powershell -File .\vercel-upsert-env.ps1 -Token "<token>"
# Reads token from parameter (-Token) or falls back to VERCEL_TOKEN env var
param(
    [string] $Token
)
$token = $Token
if (-not $token) { $token = $env:VERCEL_TOKEN }
if (-not $token) { Write-Error 'VERCEL_TOKEN not provided. Pass -Token "<token>" or set VERCEL_TOKEN environment variable. Aborting.'; exit 1 }
$headers = @{ Authorization = "Bearer $token" }
Write-Output 'Fetching projects...'
$projectsResp = Invoke-RestMethod -Uri 'https://api.vercel.com/v1/projects' -Headers $headers -ErrorAction SilentlyContinue
if ($projectsResp -and $projectsResp.projects) { $proj = $projectsResp.projects | Where-Object { $_.name -eq 'quicktoolify-com' } } else { $proj = $projectsResp | Where-Object { $_.name -eq 'quicktoolify-com' } }
if (-not $proj) {
    Write-Error 'Project quicktoolify-com not found via /v1/projects. Trying v9 search...'
    $search = Invoke-RestMethod -Uri 'https://api.vercel.com/v9/projects?query=quicktoolify-com' -Headers $headers -ErrorAction SilentlyContinue
    if ($search -and $search.projects) { $proj = $search.projects | Where-Object { $_.name -eq 'quicktoolify-com' } }
}
if (-not $proj) { Write-Error 'Project not found. Aborting.'; exit 1 }
$projectId = $proj.id
Write-Output "Project ID: $projectId"
$envsResp = Invoke-RestMethod -Uri "https://api.vercel.com/v9/projects/$projectId/env" -Headers $headers -ErrorAction SilentlyContinue
$existing = @()
if ($envsResp -and $envsResp.envs) { $existing = $envsResp.envs }

$nativeHtml = '<script async="async" data-cfasync="false" src="https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js"></script><div id="container-62a04801372140a106e46c78da1dbbcd"></div>'
$socialHtml = '<div id="qt-social-bar" style="position:fixed;top:12px;right:12px;z-index:9999;"></div><script async src="https://example-ad-network.com/socialbar.js"></script>'
$layoutJson = '{"sticky":{"left":true,"right":true,"width":160,"height":600},"socialBar":true,"nativeSlots":["hero","mid","below_faq","below_tools"],"minNativePerPage":4}'

$vars = @(
    @{ key='NEXT_PUBLIC_ENABLE_ADS'; value='true' },
    @{ key='NEXT_PUBLIC_STICKY_LEFT_AD_KEY'; value='a3ca3f48e5849a4068fb64286f5619be' },
    @{ key='NEXT_PUBLIC_STICKY_RIGHT_AD_KEY'; value='62a04801372140a106e46c78da1dbbcd' },
    @{ key='NEXT_PUBLIC_ENABLE_NATIVE_BANNERS'; value='true' },
    @{ key='NEXT_PUBLIC_NATIVE_AD_HTML'; value=$nativeHtml },
    @{ key='NEXT_PUBLIC_SOCIAL_BAR_HTML'; value=$socialHtml },
    @{ key='NEXT_PUBLIC_AD_LAYOUT_CONFIG'; value=$layoutJson }
)

foreach ($v in $vars) {
    Write-Output "Processing $($v.key)..."
    $found = $existing | Where-Object { $_.key -eq $v.key }
    if ($found) {
        $id = $found.uid
        Write-Output "Updating existing var $($v.key) (id: $id)"
        $body = @{ value = $v.value; target = @('production') } | ConvertTo-Json -Depth 6
        Invoke-RestMethod -Method Patch -Uri "https://api.vercel.com/v9/projects/$projectId/env/$id" -Headers $headers -ContentType 'application/json' -Body $body -ErrorAction SilentlyContinue
        Write-Output "Updated $($v.key)"
    } else {
        Write-Output "Creating $($v.key)..."
        $body = @{ key = $v.key; value = $v.value; target = @('production'); type = 'encrypted' } | ConvertTo-Json -Depth 6
        Invoke-RestMethod -Method Post -Uri "https://api.vercel.com/v9/projects/$projectId/env" -Headers $headers -ContentType 'application/json' -Body $body -ErrorAction SilentlyContinue
        Write-Output "Created $($v.key)"
    }
}

Write-Output 'All variables processed. Triggering a redeploy...'
$deployBody = @{ name = 'quicktoolify-com'; project = $projectId; target = 'production' } | ConvertTo-Json
$deployResp = Invoke-RestMethod -Method Post -Uri 'https://api.vercel.com/v13/deployments' -Headers $headers -ContentType 'application/json' -Body $deployBody -ErrorAction SilentlyContinue
if ($deployResp) { Write-Output "Redeploy started: $($deployResp.url)" } else { Write-Output 'Redeploy request did not return a response object. Check Vercel dashboard.' }

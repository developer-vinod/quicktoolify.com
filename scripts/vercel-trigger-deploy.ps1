# vercel-trigger-deploy.ps1
param(
    [string] $Token
)

$headers = @{ Authorization = "Bearer $Token" }

Write-Output 'Finding project...'
$projectsResp = Invoke-RestMethod -Uri 'https://api.vercel.com/v9/projects?query=quicktoolify-com' -Headers $headers -ErrorAction SilentlyContinue
$proj = $projectsResp.projects | Where-Object { $_.name -eq 'quicktoolify-com' }
$projectId = $proj.id

Write-Output "Project ID: $projectId"
Write-Output 'Fetching latest deployments...'

$deploysResp = Invoke-RestMethod -Uri "https://api.vercel.com/v6/deployments?projectId=$projectId&limit=5" -Headers $headers -ErrorAction SilentlyContinue
$latestDeploy = $deploysResp.deployments | Select-Object -First 1
$gitHash = if ($latestDeploy.meta.githubCommitSha) { $latestDeploy.meta.githubCommitSha.Substring(0,7) } else { "unknown" }
Write-Output "Latest deployment: $($latestDeploy.uid) (git: $gitHash)"

Write-Output 'Triggering redeploy...'
$redeployBody = @{
    name = "quicktoolify-com"
    target = "production"
} | ConvertTo-Json

$redeployResp = Invoke-RestMethod -Method Post -Uri "https://api.vercel.com/v13/deployments" -Headers $headers -ContentType 'application/json' -Body $redeployBody -ErrorAction SilentlyContinue

if ($redeployResp.uid) {
    Write-Output "[OK] Redeploy started!"
    Write-Output "Deployment ID: $($redeployResp.uid)"
    Write-Output "Deployment URL: https://vercel.com/vinodgoswami3063-projects/quicktoolify-com/deployments/$($redeployResp.uid)"
    Write-Output "Live URL: $($redeployResp.url)"
    Write-Output "Status: Building... (30-60 seconds)"
} else {
    Write-Output "Response:"
    Write-Output ($redeployResp | ConvertTo-Json)
}

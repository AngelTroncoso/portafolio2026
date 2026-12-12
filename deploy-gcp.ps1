param(
    [Parameter(Mandatory=$true)]
    [string]$ProjectId,

    [ValidateSet("cloudrun", "firebase")]
    [string]$Target = "cloudrun",

    [string]$Region = "us-central1",
    [string]$ServiceName = "angel-troncoso-portfolio"
)

$ErrorActionPreference = "Stop"

if ($Target -eq "firebase") {
    Write-Host "Compilando export estático para Firebase Hosting (Spark Free Tier)..." -ForegroundColor Cyan
    npm run build:static
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    Write-Host "Desplegando en Firebase Hosting (proyecto: $ProjectId)..." -ForegroundColor Cyan
    firebase deploy --only hosting --project $ProjectId
    exit $LASTEXITCODE
}

Write-Host "Configurando proyecto GCP: $ProjectId" -ForegroundColor Cyan
gcloud config set project $ProjectId

Write-Host "Habilitando Cloud Run y Cloud Build APIs..." -ForegroundColor Cyan
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com

Write-Host "Desplegando en Cloud Run Always Free Tier ($Region)..." -ForegroundColor Cyan
gcloud run deploy $ServiceName `
    --source . `
    --region $Region `
    --platform managed `
    --allow-unauthenticated `
    --memory 512Mi `
    --cpu 1 `
    --min-instances 0 `
    --max-instances 2 `
    --concurrency 80 `
    --port 8080

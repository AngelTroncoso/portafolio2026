#!/usr/bin/env bash
set -euo pipefail

PROJECT_ID="${1:-}"
TARGET="${2:-cloudrun}"
REGION="${3:-us-central1}"
SERVICE_NAME="angel-troncoso-portfolio"

if [ -z "$PROJECT_ID" ]; then
  echo "Uso: ./deploy-gcp.sh <GCP_PROJECT_ID> [cloudrun|firebase] [region]"
  exit 1
fi

if [ "$TARGET" = "firebase" ]; then
  npm run build:static
  firebase deploy --only hosting --project "$PROJECT_ID"
  exit 0
fi

gcloud config set project "$PROJECT_ID"
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com

gcloud run deploy "$SERVICE_NAME" \
  --source . \
  --region "$REGION" \
  --platform managed \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 2 \
  --concurrency 80 \
  --port 8080

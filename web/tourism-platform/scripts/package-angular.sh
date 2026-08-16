#!/usr/bin/env bash
set -euo pipefail

cd frontend
npm ci
npm run build
cd ..

rm -rf backend/public/browser
mkdir -p backend/public/browser
cp -R frontend/dist/* backend/public/browser/

echo "Angular production build copied to backend/public/browser"

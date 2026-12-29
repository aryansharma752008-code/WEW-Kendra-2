$ErrorActionPreference = "Stop"
Set-Location "$PSScriptRoot/../frontend"
npm ci
if ($LASTEXITCODE) { throw "npm ci failed" }
npm run build
if ($LASTEXITCODE) { throw "Build failed" }
Set-Location "../backend"
py -3.12 -m venv .venv
.venv/Scripts/python.exe -m pip install -r requirements.lock
if ($LASTEXITCODE) { throw "Install failed" }
.venv/Scripts/python.exe -m alembic upgrade head

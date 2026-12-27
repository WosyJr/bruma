@echo off
cd /d "%~dp0"
if not exist node_modules call npm ci --no-fund --no-audit
node start-local.js
pause

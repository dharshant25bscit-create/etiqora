@echo off
title Etiqora — Web & PWA Server
cd /d "%~dp0"
echo Starting Etiqora local server on http://localhost:8000 ...
echo Press Ctrl+C to stop.
node scripts\serve.js
pause

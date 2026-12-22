@echo off
title Etiqora — Windows Desktop App
cd /d "%~dp0"
if not exist "node_modules\electron" (
  echo Installing dependencies first...
  call npm.cmd install
)
if not exist "node_modules\electron\dist\electron.exe" (
  echo Downloading Electron Windows runtime...
  node node_modules\electron\install.js
)
call npm.cmd run electron

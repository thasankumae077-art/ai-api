@echo off
setlocal
cd /d "%~dp0"
npm install
if errorlevel 1 exit /b 1
npm run export-web
if errorlevel 1 exit /b 1
echo Web export created in the dist folder.
endlocal

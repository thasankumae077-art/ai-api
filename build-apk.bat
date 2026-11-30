@echo off
setlocal
cd /d "%~dp0"
echo Installing project dependencies...
npm install
if errorlevel 1 exit /b 1
where eas >nul 2>nul
if errorlevel 1 (
  echo EAS CLI not found. Installing globally...
  npm install --global eas-cli
  if errorlevel 1 exit /b 1
)
echo Starting Android APK build. You may be asked to sign in to Expo.
eas build --platform android --profile preview
endlocal

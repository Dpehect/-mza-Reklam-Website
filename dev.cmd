@echo off
rem IMZA REKLAM - gelistirme sunucusunu baslatir (cift tikla calistir)
rem package.json degismisse (yeni paket eklenmisse) once npm install yapar.
rem Tum cikti dev-log.txt dosyasina da yazilir.
cd /d "%~dp0"
title IMZA REKLAM - localhost:3000
set "LOG=%~dp0dev-log.txt"

if exist "%ProgramFiles%\nodejs\node.exe" set "PATH=%ProgramFiles%\nodejs;%PATH%"
if exist "%APPDATA%\npm" set "PATH=%APPDATA%\npm;%PATH%"

echo [%date% %time%] baslatildi > "%LOG%"
where node >> "%LOG%" 2>&1
if errorlevel 1 (
  echo [HATA] Node.js bulunamadi. https://nodejs.org adresinden LTS surumunu kurun.
  pause
  exit /b 1
)

set "NEED=0"
if not exist node_modules set "NEED=1"
if exist node_modules (
  fc /b package.json node_modules\.imza-package.json >nul 2>&1
  if errorlevel 1 set "NEED=1"
)

if "%NEED%"=="1" (
  echo Paketler kuruluyor, birkac dakika surebilir...
  echo --- npm install --- >> "%LOG%"
  call npm install --no-audit --no-fund >> "%LOG%" 2>&1
  if errorlevel 1 (
    echo [HATA] npm install basarisiz. Ayrinti: dev-log.txt
    pause
    exit /b 1
  )
  copy /y package.json node_modules\.imza-package.json >nul
)

echo Sunucu baslatiliyor: http://localhost:3000  (durdurmak icin bu pencereyi kapatin)
echo --- npm run dev --- >> "%LOG%"
call npm run dev >> "%LOG%" 2>&1
pause

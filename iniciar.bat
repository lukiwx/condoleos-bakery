@echo off
title Condoleo's Bakery - Servidor Local
cd /d "%~dp0"

where node >nul 2>&1
if %errorlevel% neq 0 (
    if exist "C:\Program Files\nodejs\node.exe" (
        set "PATH=C:\Program Files\nodejs;%PATH%"
    ) else (
        echo [ERROR] No se encontro Node.js instalado en el sistema.
        echo Descarga Node.js LTS desde https://nodejs.org/
        pause
        exit /b 1
    )
)

if not exist "node_modules" (
    echo Instalando dependencias de Condoleo's Bakery por primera vez...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Fallo la instalacion de dependencias.
        pause
        exit /b 1
    )
)

echo.
echo ===================================================
echo   Iniciando Condoleo's Bakery en localhost:3000
echo   Panel de edicion: http://localhost:3000/admin
echo   PIN por defecto: 1234
echo ===================================================
echo.

start /b "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3000"
call npm run dev
pause

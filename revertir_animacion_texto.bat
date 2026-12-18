@echo off
title Revertir animacion de escritura
cd /d "%~dp0"

if not exist ".backup_pre_typewriter" (
    echo [INFO] No se encontro respaldo previo. Es posible que ya se haya revertido.
    pause
    exit /b 0
)

copy /Y ".backup_pre_typewriter\Sections.jsx" "components\Sections.jsx" >nul
copy /Y ".backup_pre_typewriter\ContactFooter.jsx" "components\ContactFooter.jsx" >nul

if exist "components\SmoothTypewriter.jsx" (
    del /F /Q "components\SmoothTypewriter.jsx" >nul
)

rmdir /S /Q ".backup_pre_typewriter" >nul

echo.
echo ===================================================
echo   Listo! Se revirtio el efecto de escritura.
echo   El scroll smooth reforzado se mantiene activo.
echo ===================================================
echo.
pause

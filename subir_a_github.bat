@echo off
setlocal EnableDelayedExpansion
title Subir Condoleo's Bakery a GitHub
cd /d "%~dp0"

where git >nul 2>&1
if !errorlevel! neq 0 (
    if exist "C:\Program Files\Git\cmd\git.exe" (
        set "PATH=C:\Program Files\Git\cmd;!PATH!"
    ) else (
        echo [ERROR] No se encontro Git instalado.
        pause
        exit /b 1
    )
)

where gh >nul 2>&1
if !errorlevel! neq 0 (
    if exist "C:\Program Files\GitHub CLI\gh.exe" (
        set "PATH=C:\Program Files\GitHub CLI;!PATH!"
    ) else (
        echo [ERROR] No se encontro GitHub CLI ^(gh^).
        pause
        exit /b 1
    )
)

echo.
echo Verificando sesion en GitHub...
gh auth status >nul 2>&1
if !errorlevel! neq 0 (
    echo No hay sesion iniciada. Se abrira el asistente de GitHub...
    echo.
    call gh auth login
    if !errorlevel! neq 0 (
        echo [ERROR] No se pudo iniciar sesion en GitHub.
        pause
        exit /b 1
    )
)

call gh auth setup-git >nul 2>&1

git remote get-url origin >nul 2>&1
if !errorlevel! neq 0 (
    echo.
    set "REPO_NAME=condoleos-bakery"
    set /p REPO_NAME="Nombre del repositorio en GitHub [condoleos-bakery]: "

    set "VISIBILITY=public"
    set /p VISIBILITY="Visibilidad (public o private) [public]: "

    echo.
    echo Guardando cambios locales...
    git add .
    git diff --cached --quiet
    if !errorlevel! neq 0 (
        git commit -m "Subida inicial - Condoleo's Bakery"
    )

    echo.
    echo Creando repositorio "!REPO_NAME!" (!VISIBILITY!) y subiendo archivos...
    call gh repo create "!REPO_NAME!" --!VISIBILITY! --source=. --remote=origin --push
    if !errorlevel! neq 0 (
        echo [ERROR] Fallo al crear o subir el repositorio.
        pause
        exit /b 1
    )
) else (
    echo.
    echo Repositorio remoto detectado:
    git remote get-url origin
    echo.
    set "COMMIT_MSG=Actualizacion Condoleo's Bakery"
    set /p COMMIT_MSG="Mensaje del commit [Actualizacion Condoleo's Bakery]: "

    git add .
    git diff --cached --quiet
    if !errorlevel! neq 0 (
        git commit -m "!COMMIT_MSG!"
    ) else (
        echo No hay cambios nuevos para commitear.
    )

    echo.
    echo Subiendo a GitHub ^(rama main^)...
    call git push -u origin main
    if !errorlevel! neq 0 (
        echo [ERROR] Fallo al subir los cambios.
        pause
        exit /b 1
    )
)

echo.
echo ===================================================
echo   Listo! Proyecto subido a GitHub correctamente.
echo ===================================================
echo.
pause

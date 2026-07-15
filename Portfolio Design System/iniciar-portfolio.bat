@echo off
chcp 65001 >nul
echo ============================================
echo   Portfolio 2026 - modo desarrollo (Docker)
echo ============================================
echo.
echo Despertando WSL, arrancando Docker y el contenedor...
wsl -d Ubuntu -u root -- bash -lc "systemctl start docker 2>/dev/null; docker start portfolio-dev >/dev/null 2>&1 && echo OK || echo 'contenedor no existe: corre docker compose up -d'"
echo.
echo Abriendo el portafolio en el navegador...
timeout /t 4 >nul
start "" http://localhost:3000/ui_kits/portfolio/index.html
echo.
echo Listo. Si tarda, espera unos segundos y recarga la pagina.
echo (Deja esta ventana; cierrala cuando termines de trabajar.)
pause >nul

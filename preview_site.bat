@echo off
echo ===================================================
echo   Sinbadnet Website - Local Preview
echo ===================================================
echo.
echo This script will start a local server to preview your static site.
echo If asked to install 'serve', please type 'y' and press Enter.
echo.
echo Once started, open your browser to the address shown (usually http://localhost:3000)
echo.

call npx serve@latest out

echo.
echo Closing preview...
pause

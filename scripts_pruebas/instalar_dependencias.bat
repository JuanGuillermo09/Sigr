@echo off
echo ============================================
echo   Instalar dependencias para pruebas
echo   Actividad AA1 - Prueba y Calidad de Software
echo ============================================
echo.

echo [1/3] Instalando Selenium WebDriver...
pip install selenium>=4.15.0
echo.

echo [2/3] Instalando Requests...
pip install requests>=2.31.0
echo.

echo [3/3] Instalando ChromeDriver Manager...
pip install webdriver-manager
echo.

echo ============================================
echo   Instalacion completada!
echo ============================================
echo.
echo Para ejecutar las pruebas:
echo   python test_formulario_login.py -v
echo   python test_api_rest.py -v
echo.
pause

@echo off
echo ============================================
echo   Ejecutar Todas las Pruebas Automatizadas
echo   Actividad AA1 - Prueba y Calidad de Software
echo ============================================
echo.

echo ============================================
echo   PRUEBA 1: Formulario Web (Selenium)
echo ============================================
echo.
echo Asegurate de que el SIGR este corriendo en http://localhost:4200
echo.
python test_formulario_login.py -v
echo.

echo ============================================
echo   PRUEBA 2: API REST (Requests)
echo ============================================
echo.
python test_api_rest.py -v
echo.

echo ============================================
echo   Todas las pruebas completadas!
echo ============================================
pause

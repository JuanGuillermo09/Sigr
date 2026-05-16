"""
Script de Prueba Automatizada - Formulario Web con Selenium WebDriver
Actividad AA1 - Prueba y Calidad de Software
Autor: [Nombre del Estudiante]
Fecha: Mayo 2026

Descripción: Este script automatiza pruebas del formulario de login del
sistema SIGR (Sistema Integral de Gestión de Restaurante) usando Selenium
WebDriver con Python. Se prueban los siguientes escenarios:
  1. Login exitoso con credenciales válidas (Admin)
  2. Login fallido con credenciales incorrectas
  3. Verificación de elementos del formulario
  4. Validación de mensaje de error
"""

import time
import unittest
from datetime import datetime
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.common.exceptions import TimeoutException, NoSuchElementException


class TestFormularioLoginSIGR(unittest.TestCase):
    """Clase de pruebas automatizadas para el formulario de login del SIGR."""

    @classmethod
    def setUpClass(cls):
        """Configuración inicial: abre el navegador antes de ejecutar las pruebas."""
        # Configurar opciones de Chrome
        chrome_options = Options()
        # Descomentar la siguiente línea para modo headless (sin interfaz gráfica)
        # chrome_options.add_argument("--headless")
        chrome_options.add_argument("--window-size=1920,1080")
        chrome_options.add_argument("--no-sandbox")
        chrome_options.add_argument("--disable-dev-shm-usage")

        # Inicializar el WebDriver
        cls.driver = webdriver.Chrome(options=chrome_options)
        cls.driver.implicitly_wait(10)
        cls.base_url = "http://localhost:4200"
        cls.wait = WebDriverWait(cls.driver, 10)

        # Lista para registrar resultados
        cls.resultados = []

    @classmethod
    def tearDownClass(cls):
        """Cierra el navegador después de todas las pruebas."""
        cls.driver.quit()

    def registrar_resultado(self, prueba, estado, detalle=""):
        """Registra el resultado de cada prueba con fecha y hora."""
        self.resultados.append({
            "prueba": prueba,
            "estado": estado,
            "detalle": detalle,
            "fecha": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        })
        print(f"  [{estado}] {prueba}: {detalle}")

    def test_01_verificar_elementos_formulario(self):
        """
        PRUEBA 1: Verificar que el formulario de login contenga todos los elementos esperados.
        Casos de prueba:
          - Existe el campo de email
          - Existe el campo de contraseña
          - Existe el botón de inicio de sesión
          - Existen los botones de acceso rápido
          - El título SIGR es visible
        """
        print("\n--- PRUEBA 1: Verificar elementos del formulario ---")
        self.driver.get(self.base_url)

        try:
            # Verificar título
            titulo = self.wait.until(
                EC.presence_of_element_located((By.TAG_NAME, "h1"))
            )
            self.assertIn("SIGR", titulo.text)
            self.registrar_resultado(
                "Verificar título", "PASSED", f"Título encontrado: '{titulo.text}'"
            )

            # Verificar campo email
            campo_email = self.wait.until(
                EC.presence_of_element_located((By.NAME, "email"))
            )
            self.assertTrue(campo_email.is_displayed())
            self.registrar_resultado(
                "Verificar campo email", "PASSED", "Campo email visible y accesible"
            )

            # Verificar campo contraseña
            campo_password = self.wait.until(
                EC.presence_of_element_located((By.NAME, "password"))
            )
            self.assertTrue(campo_password.is_displayed())
            self.registrar_resultado(
                "Verificar campo password", "PASSED", "Campo contraseña visible y accesible"
            )

            # Verificar botón de login
            botones = self.driver.find_elements(By.TAG_NAME, "button")
            boton_login = next(
                (b for b in botones if "Iniciar Sesión" in b.text), None
            )
            self.assertIsNotNone(boton_login)
            self.assertTrue(boton_login.is_enabled())
            self.registrar_resultado(
                "Verificar botón login", "PASSED", "Botón 'Iniciar Sesión' encontrado y habilitado"
            )

            # Verificar botones de acceso rápido
            botones_demo = self.driver.find_elements(By.XPATH, "//button[contains(text(), 'Admin') or contains(text(), 'Mesero') or contains(text(), 'Cliente')]")
            self.assertGreaterEqual(len(botones_demo), 3)
            self.registrar_resultado(
                "Verificar botones demo", "PASSED", f"Encontrados {len(botones_demo)} botones de acceso rápido"
            )

        except (TimeoutException, AssertionError) as e:
            self.registrar_resultado(
                "Verificar elementos formulario", "FAILED", str(e)
            )
            raise

    def test_02_login_exitoso_admin(self):
        """
        PRUEBA 2: Login exitoso con credenciales de administrador.
        Casos de prueba:
          - Ingresar email admin@sigr.com
          - Ingresar contraseña admin123
          - Hacer clic en Iniciar Sesión
          - Verificar redirección al dashboard
        """
        print("\n--- PRUEBA 2: Login exitoso con Admin ---")
        self.driver.get(self.base_url)

        try:
            # Ingresar credenciales
            campo_email = self.wait.until(
                EC.presence_of_element_located((By.NAME, "email"))
            )
            campo_email.clear()
            campo_email.send_keys("admin@sigr.com")
            self.registrar_resultado(
                "Ingresar email", "PASSED", "Email 'admin@sigr.com' ingresado correctamente"
            )

            campo_password = self.driver.find_element(By.NAME, "password")
            campo_password.clear()
            campo_password.send_keys("admin123")
            self.registrar_resultado(
                "Ingresar password", "PASSED", "Contraseña ingresada correctamente"
            )

            # Hacer clic en Iniciar Sesión
            botones = self.driver.find_elements(By.TAG_NAME, "button")
            boton_login = next(
                (b for b in botones if "Iniciar Sesión" in b.text), None
            )
            self.assertIsNotNone(boton_login)
            boton_login.click()
            self.registrar_resultado(
                "Clic en login", "PASSED", "Botón de inicio de sesión presionado"
            )

            # Esperar redirección y verificar dashboard
            time.sleep(2)
            url_actual = self.driver.current_url
            self.assertIn("localhost", url_actual)
            self.assertNotIn("login", url_actual)
            self.registrar_resultado(
                "Redirección dashboard", "PASSED", f"Redirigido a: {url_actual}"
            )

            # Verificar que el navbar aparezca
            navbar = self.wait.until(
                EC.presence_of_element_located(
                    (By.XPATH, "//nav[contains(@class, 'from-slate-800')]")
                )
            )
            self.assertTrue(navbar.is_displayed())
            self.registrar_resultado(
                "Navbar visible", "PASSED", "Barra de navegación cargada correctamente"
            )

        except (TimeoutException, AssertionError) as e:
            self.registrar_resultado(
                "Login exitoso admin", "FAILED", str(e)
            )
            raise

    def test_03_login_fallido_credenciales_invalidas(self):
        """
        PRUEBA 3: Login fallido con credenciales incorrectas.
        Casos de prueba:
          - Ingresar email incorrecto
          - Ingresar contraseña incorrecta
          - Verificar que se muestre mensaje de error
          - Verificar que NO se redirija al dashboard
        """
        print("\n--- PRUEBA 3: Login fallido con credenciales inválidas ---")
        self.driver.get(self.base_url)

        try:
            # Ingresar credenciales incorrectas
            campo_email = self.wait.until(
                EC.presence_of_element_located((By.NAME, "email"))
            )
            campo_email.clear()
            campo_email.send_keys("usuario@invalido.com")
            self.registrar_resultado(
                "Ingresar email inválido", "PASSED", "Email incorrecto ingresado"
            )

            campo_password = self.driver.find_element(By.NAME, "password")
            campo_password.clear()
            campo_password.send_keys("contraseña_erronea")
            self.registrar_resultado(
                "Ingresar password inválida", "PASSED", "Contraseña incorrecta ingresada"
            )

            # Hacer clic en Iniciar Sesión
            botones = self.driver.find_elements(By.TAG_NAME, "button")
            boton_login = next(
                (b for b in botones if "Iniciar Sesión" in b.text), None
            )
            boton_login.click()
            self.registrar_resultado(
                "Clic en login", "PASSED", "Botón presionado con credenciales inválidas"
            )

            # Verificar mensaje de error
            time.sleep(1)
            mensaje_error = self.wait.until(
                EC.presence_of_element_located(
                    (By.XPATH, "//div[contains(@class, 'bg-red-50') or contains(@class, 'text-red')]")
                )
            )
            self.assertTrue(mensaje_error.is_displayed())
            self.assertIn("incorrectas", mensaje_error.text.lower())
            self.registrar_resultado(
                "Mensaje de error", "PASSED", f"Mensaje mostrado: '{mensaje_error.text}'"
            )

            # Verificar que se mantenga en login
            url_actual = self.driver.current_url
            self.assertIn("login", url_actual)
            self.registrar_resultado(
                "Sin redirección", "PASSED", "Se mantiene en la página de login"
            )

        except (TimeoutException, AssertionError) as e:
            self.registrar_resultado(
                "Login fallido", "FAILED", str(e)
            )
            raise

    def test_04_login_acceso_rapido_mesero(self):
        """
        PRUEBA 4: Login usando el botón de acceso rápido Mesero.
        Casos de prueba:
          - Hacer clic en botón 'Mesero'
          - Verificar redirección al dashboard
        """
        print("\n--- PRUEBA 4: Login acceso rápido Mesero ---")
        self.driver.get(self.base_url)

        try:
            # Hacer clic en acceso rápido Mesero
            botones = self.driver.find_elements(By.TAG_NAME, "button")
            boton_mesero = next(
                (b for b in botones if "Mesero" in b.text), None
            )
            self.assertIsNotNone(boton_mesero)
            boton_mesero.click()
            self.registrar_resultado(
                "Clic acceso rápido mesero", "PASSED", "Botón 'Mesero' presionado"
            )

            # Esperar redirección
            time.sleep(2)
            url_actual = self.driver.current_url
            self.assertNotIn("login", url_actual)
            self.registrar_resultado(
                "Redirección mesero", "PASSED", f"Redirigido a: {url_actual}"
            )

        except (TimeoutException, AssertionError) as e:
            self.registrar_resultado(
                "Login acceso rápido mesero", "FAILED", str(e)
            )
            raise

    def test_05_campos_vacios(self):
        """
        PRUEBA 5: Intentar login con campos vacíos.
        Casos de prueba:
          - No ingresar email ni contraseña
          - Hacer clic en Iniciar Sesión
          - Verificar que se muestre mensaje de error
        """
        print("\n--- PRUEBA 5: Login con campos vacíos ---")
        self.driver.get(self.base_url)

        try:
            # Hacer clic en login sin llenar campos
            botones = self.driver.find_elements(By.TAG_NAME, "button")
            boton_login = next(
                (b for b in botones if "Iniciar Sesión" in b.text), None
            )
            boton_login.click()
            self.registrar_resultado(
                "Clic sin datos", "PASSED", "Botón presionado sin llenar campos"
            )

            # Verificar mensaje de error
            time.sleep(1)
            mensaje_error = self.wait.until(
                EC.presence_of_element_located(
                    (By.XPATH, "//div[contains(@class, 'bg-red-50') or contains(@class, 'text-red')]")
                )
            )
            self.assertTrue(mensaje_error.is_displayed())
            self.registrar_resultado(
                "Error campos vacíos", "PASSED", f"Mensaje: '{mensaje_error.text}'"
            )

        except (TimeoutException, AssertionError) as e:
            self.registrar_resultado(
                "Campos vacíos", "FAILED", str(e)
            )
            raise

    def test_06_generar_reporte_pruebas(self):
        """
        PRUEBA 6: Generar y mostrar el resumen de todas las pruebas ejecutadas.
        """
        print("\n" + "=" * 70)
        print("RESUMEN DE PRUEBAS EJECUTADAS - FORMULARIO WEB")
        print("=" * 70)
        passed = sum(1 for r in self.resultados if r["estado"] == "PASSED")
        failed = sum(1 for r in self.resultados if r["estado"] == "FAILED")
        total = passed + failed

        print(f"\nTotal de validaciones: {total}")
        print(f"PASSED: {passed}  |  FAILED: {failed}")
        print(f"Tasa de éxito: {(passed/total*100) if total > 0 else 0:.1f}%")
        print("\nDetalle:")
        print("-" * 70)
        for r in self.resultados:
            status_icon = "✅" if r["estado"] == "PASSED" else "❌"
            print(f"  {status_icon} [{r['estado']}] {r['prueba']}: {r['detalle']}")
        print("=" * 70)


if __name__ == "__main__":
    # Ejecutar las pruebas con verbosidad
    unittest.main(verbosity=2)

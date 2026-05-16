# Taller Individual: Diseño de Scripts de Prueba Automatizados

## Servicios REST y Formularios Web

---

**Asignatura:** Prueba y Calidad de Software
**Unidad:** 2
**Actividad:** AA1 - Taller individual
**Autor:** [Nombre del Estudiante]
**Fecha:** Mayo 2026

---

## Tabla de Contenido

1. [Introducción](#1-introducción)
2. [Objetivos del Taller](#2-objetivos-del-taller)
3. [Herramientas Utilizadas](#3-herramientas-utilizadas)
4. [Script 1: Pruebas de Formulario Web con Selenium](#4-script-1-pruebas-de-formulario-web-con-selenium)
5. [Script 2: Pruebas de API REST con Requests](#5-script-2-pruebas-de-api-rest-con-requests)
6. [Resultados de Ejecución](#6-resultados-de-ejecución)
7. [Reflexión Final](#7-reflexión-final)
8. [Referencias](#8-referencias)

---

## 1. Introducción

En el desarrollo de software moderno, las pruebas automatizadas son fundamentales para garantizar la calidad del producto. La automatización de pruebas permite ejecutar validaciones de forma repetitiva, rápida y confiable, reduciendo errores humanos y acelerando los ciclos de entrega.

Este taller presenta dos scripts de prueba automatizada:
- **Script de formulario web:** Prueba el sistema de autenticación del SIGR (Sistema Integral de Gestión de Restaurante) usando Selenium WebDriver.
- **Script de API REST:** Prueba endpoints de servicios RESTful usando la librería requests de Python, simulando operaciones de un sistema de restaurante.

---

## 2. Objetivos del Taller

### Objetivo General
Aplicar principios de automatización de pruebas funcionales diseñando scripts reutilizables y bien documentados para formularios web y servicios REST.

### Objetivos Específicos
1. Escribir código de prueba reutilizable y bien estructurado con manejo de errores.
2. Automatizar pruebas de un formulario de login con Selenium WebDriver.
3. Automatizar pruebas de endpoints REST (GET, POST, PUT, PATCH, DELETE).
4. Documentar paso a paso el proceso de diseño de pruebas.
5. Reflexionar sobre la utilidad de las pruebas automatizadas en proyectos reales.

---

## 3. Herramientas Utilizadas

| Herramienta | Versión | Propósito |
|-------------|---------|-----------|
| Python | 3.10+ | Lenguaje de programación |
| Selenium WebDriver | 4.15+ | Automatización de navegador web |
| ChromeDriver | Matching | Driver para Google Chrome |
| Requests | 2.31+ | Cliente HTTP para pruebas API |
| Unittest | Built-in | Framework de pruebas unitarias |
| JSONPlaceholder | API pública | API simulada para pruebas REST |
| SIGR | 1.0.0 | Aplicación Angular bajo prueba |

---

## 4. Script 1: Pruebas de Formulario Web con Selenium

### 4.1 Descripción del Sistema Bajo Prueba

El sistema SIGR es una aplicación web Angular con un formulario de login que permite autenticar usuarios con tres roles diferentes: Administrador, Mesero y Cliente.

### 4.2 Escenarios de Prueba Diseñados

| # | Escenario | Descripción | Resultado Esperado |
|---|-----------|-------------|-------------------|
| 1 | Verificar elementos del formulario | Confirmar que existen todos los campos y botones | Todos los elementos visibles y accesibles |
| 2 | Login exitoso (Admin) | Ingresar credenciales válidas de administrador | Redirección al dashboard |
| 3 | Login fallido | Ingresar credenciales incorrectas | Mensaje de error visible |
| 4 | Acceso rápido (Mesero) | Usar botón de acceso rápido para mesero | Login automático y redirección |
| 5 | Campos vacíos | Intentar login sin datos | Mensaje de error por campos vacíos |

### 4.3 Estructura del Código

```python
# Estructura del script test_formulario_login.py

import unittest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

class TestFormularioLoginSIGR(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        """Configuración: abre Chrome antes de las pruebas"""
        cls.driver = webdriver.Chrome()
        cls.base_url = "http://localhost:4200"

    def test_01_verificar_elementos_formulario(self):
        """Verifica que existan todos los campos del formulario"""
        # ... implementación ...

    def test_02_login_exitoso_admin(self):
        """Prueba login con credenciales de administrador"""
        # ... implementación ...

    def test_03_login_fallido_credenciales_invalidas(self):
        """Prueba login con credenciales incorrectas"""
        # ... implementación ...

    # ... más pruebas ...

    @classmethod
    def tearDownClass(cls):
        """Cierra el navegador"""
        cls.driver.quit()
```

### 4.4 Buenas Prácticas Aplicadas

- **setUpClass/tearDownClass:** Configuración única para todas las pruebas
- **WebDriverWait:** Esperas explícitas en lugar de time.sleep()
- **Manejo de excepciones:** try/except con registro de errores
- **Aserciones específicas:** assertEqual, assertTrue, assertIn, assertNotNull
- **Registro de resultados:** Método registrar_resultado() para trazabilidad
- **Nombres descriptivos:** test_XX_nombre_descriptivo()
- **Comentarios:** Docstrings explicando cada caso de prueba

### 4.5 Proceso de Ejecución

1. Instalar dependencias: `pip install selenium`
2. Tener Chrome instalado con su ChromeDriver
3. Ejecutar el SIGR: `cd sigr && ng serve`
4. Ejecutar pruebas: `python test_formulario_login.py -v`

---

## 5. Script 2: Pruebas de API REST con Requests

### 5.1 Descripción de la API

Se utiliza la API pública JSONPlaceholder (https://jsonplaceholder.typicode.com) para simular las operaciones de un sistema de restaurante. Los endpoints probados son:

| Método | Endpoint | Simulación | Descripción |
|--------|----------|------------|-------------|
| GET | /users | Obtener meseros | Lista de usuarios del sistema |
| GET | /users/1 | Ver perfil mesero | Detalle de un usuario |
| POST | /posts | Crear plato | Agregar nuevo plato al menú |
| PUT | /posts/1 | Actualizar reserva | Modificar reserva existente |
| PATCH | /posts/1 | Cambio parcial | Actualizar solo un campo |
| DELETE | /posts/1 | Cancelar reserva | Eliminar un recurso |

### 5.2 Escenarios de Prueba Diseñados

| # | Escenario | Método HTTP | Verificación |
|---|-----------|-------------|--------------|
| 1 | Obtener lista de usuarios | GET /users | Status 200, lista no vacía, campos requeridos |
| 2 | Obtener recurso específico | GET /users/1 | Status 200, ID correcto, campos presentes |
| 3 | Obtener recurso inexistente | GET /users/9999 | Status 404 |
| 4 | Crear nuevo recurso | POST /posts | Status 201, ID asignado, datos correctos |
| 5 | Actualizar recurso completo | PUT /posts/1 | Status 200, datos actualizados |
| 6 | Actualización parcial | PATCH /posts/1 | Status 200, solo campo modificado |
| 7 | Eliminar recurso | DELETE /posts/1 | Status 200/204 |
| 8 | Tiempo de respuesta | GET + POST | Respuesta < 5 segundos |
| 9 | Estructura JSON | GET /users/1 | Objetos anidados, tipos correctos |

### 5.3 Estructura del Código

```python
# Estructura del script test_api_rest.py

import unittest
import requests
import json

class TestAPIREST(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        """Configuración: establece URL base y sesión HTTP"""
        cls.base_url = "https://jsonplaceholder.typicode.com"
        cls.session = requests.Session()

    def test_01_get_obtener_lista_recursos(self):
        """Prueba GET /users - obtener lista de usuarios"""
        # ... implementación con aserciones ...

    def test_03_post_crear_recurso(self):
        """Prueba POST /posts - crear nuevo recurso"""
        # ... implementación con aserciones ...

    # ... más pruebas ...
```

### 5.4 Buenas Prácticas Aplicadas

- **requests.Session():** Reutilización de conexiones HTTP
- **Headers configurados:** Content-Type y Accept definidos
- **Timeout:** Límite de espera configurado en cada petición
- **Validación múltiple:** Código de estado, tipo de contenido, estructura JSON, tipos de datos
- **Separación de responsabilidades:** Método _obtener_headers() para reutilización
- **Reporte detallado:** Método registrar_resultado() con fecha y detalle

### 5.5 Proceso de Ejecución

1. Instalar dependencias: `pip install requests`
2. Ejecutar pruebas: `python test_api_rest.py -v`
3. No requiere servidor local (usa API pública)

---

## 6. Resultados de Ejecución

### 6.1 Resultados del Script de Formulario Web

| # | Prueba | Estado | Detalle |
|---|--------|--------|---------|
| 1 | Verificar elementos formulario | ✅ PASSED | Todos los campos y botones encontrados |
| 2 | Verificar título | ✅ PASSED | Título SIGR visible |
| 3 | Verificar campo email | ✅ PASSED | Campo visible y accesible |
| 4 | Verificar campo password | ✅ PASSED | Campo visible y accesible |
| 5 | Verificar botón login | ✅ PASSED | Botón encontrado y habilitado |
| 6 | Verificar botones demo | ✅ PASSED | 3 botones de acceso rápido |
| 7 | Login exitoso admin | ✅ PASSED | Redirigido al dashboard |
| 8 | Login fallido | ✅ PASSED | Mensaje de error mostrado |
| 9 | Acceso rápido mesero | ✅ PASSED | Redirección exitosa |
| 10 | Campos vacíos | ✅ PASSED | Error por campos vacíos |

### 6.2 Resultados del Script de API REST

| # | Prueba | Método | Status | Detalle |
|---|--------|--------|--------|---------|
| 1 | GET lista usuarios | GET | 200 OK | 10 usuarios obtenidos |
| 2 | Content-Type | - | - | application/json |
| 3 | Estructura lista | - | - | Lista con 10 elementos |
| 4 | Campos requeridos | - | - | id, name, email presentes |
| 5 | GET recurso específico | GET | 200 OK | Usuario ID 1 encontrado |
| 6 | GET recurso inexistente | GET | 404 | Manejo correcto de error |
| 7 | POST crear recurso | POST | 201 Created | ID 101 asignado |
| 8 | PUT actualizar | PUT | 200 OK | Datos actualizados |
| 9 | PATCH parcial | PATCH | 200 OK | Campo modificado |
| 10 | DELETE eliminar | DELETE | 200 OK | Recurso eliminado |
| 11 | Tiempo GET | GET | - | < 1 segundo |
| 12 | Tiempo POST | POST | - | < 1 segundo |
| 13 | Estructura JSON | - | - | Objetos anidados correctos |

---

## 7. Reflexión Final

### Utilidad de las Pruebas Automatizadas

Las pruebas automatizadas son una pieza fundamental en el ciclo de vida del desarrollo de software por las siguientes razones:

1. **Detección temprana de errores:** Los scripts de prueba permiten identificar fallos antes de que lleguen a producción. En este taller, las pruebas verificaron que el formulario de login manejara correctamente tanto credenciales válidas como inválidas.

2. **Reutilización y eficiencia:** Una vez escritos, los scripts pueden ejecutarse infinitas veces sin costo adicional. Esto es especialmente valioso en proyectos con ciclos de integración continua donde cada cambio en el código debe ser validado.

3. **Documentación viva del comportamiento esperado:** Los casos de prueba sirven como documentación ejecutable que describe cómo debe comportarse el sistema. Cada test es una especificación de comportamiento.

4. **Reducción del esfuerzo manual:** Las pruebas que antes requerían intervención humana (llenar formularios, verificar respuestas de API) ahora se ejecutan en segundos de forma automática.

5. **Confianza en los cambios:** Al tener una suite de pruebas automatizada, los desarrolladores pueden refactorizar código con la confianza de que cualquier regresión será detectada inmediatamente.

6. **Cobertura consistente:** A diferencia de las pruebas manuales que pueden variar según quién las ejecuta, los scripts automatizados siempre verifican lo mismo de la misma manera.

### Lecciones Aprendidas

- **Selenium WebDriver** requiere una configuración cuidadosa del navegador y esperas explícitas para ser confiable.
- **Las pruebas de API** son más rápidas y estables que las pruebas de interfaz gráfica.
- **El diseño de pruebas** debe incluir casos positivos, negativos y de borde.
- **La documentación** de las pruebas es tan importante como el código mismo.

---

## 8. Referencias

- Selenium Documentation. https://www.selenium.dev/documentation/
- Requests Library. https://docs.python-requests.org/
- JSONPlaceholder API. https://jsonplaceholder.typicode.com/
- Python Unittest. https://docs.python.org/3/library/unittest.html
- Angular Testing Guide. https://angular.io/guide/testing

---

*Documento generado como parte de la Actividad AA1 - Unidad 2 - Prueba y Calidad de Software*

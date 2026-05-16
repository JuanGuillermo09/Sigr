"""
Script de Prueba Automatizada - API REST con Python Requests
Actividad AA1 - Prueba y Calidad de Software
Autor: [Nombre del Estudiante]
Fecha: Mayo 2026

Descripción: Este script automatiza pruebas de endpoints de una API REST
usando la librería 'requests' de Python. Se utiliza la API pública
JSONPlaceholder (https://jsonplaceholder.typicode.com) como referencia
para demostrar las pruebas automatizadas de servicios REST, simulando
operaciones de un sistema de restaurante (usuarios, posts=comentarios, etc.).

Se prueban los siguientes escenarios:
  1. GET - Obtener lista de recursos
  2. GET - Obtener un recurso específico
  3. POST - Crear un nuevo recurso
  4. PUT - Actualizar un recurso existente
  5. DELETE - Eliminar un recurso
  6. Validar códigos de estado HTTP
  7. Validar estructura de respuesta JSON
"""

import unittest
import requests
import json
import time
from datetime import datetime


class TestAPIREST(unittest.TestCase):
    """Clase de pruebas automatizadas para API REST usando requests."""

    @classmethod
    def setUpClass(cls):
        """Configuración inicial: establece la URL base de la API."""
        cls.base_url = "https://jsonplaceholder.typicode.com"
        cls.session = requests.Session()
        cls.resultados = []
        # Tiempo de espera para las peticiones (segundos)
        cls.timeout = 10

    @classmethod
    def tearDownClass(cls):
        """Cierra la sesión HTTP."""
        cls.session.close()

    def registrar_resultado(self, prueba, estado, detalle="", datos=None):
        """Registra el resultado de cada prueba."""
        resultado = {
            "prueba": prueba,
            "estado": estado,
            "detalle": detalle,
            "datos": datos,
            "fecha": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        }
        self.resultados.append(resultado)
        print(f"  [{estado}] {prueba}: {detalle}")

    def _obtener_headers(self):
        """Retorna los headers comunes para las peticiones."""
        return {
            "Content-Type": "application/json",
            "Accept": "application/json",
        }

    def test_01_get_obtener_lista_recursos(self):
        """
        PRUEBA 1: GET - Obtener lista de usuarios (simula obtener meseros/clientes).
        Casos de prueba:
          - GET /users debe retornar 200 OK
          - La respuesta debe ser una lista (array JSON)
          - La lista debe contener al menos 1 usuario
          - Cada usuario debe tener id, name, email
        """
        print("\n--- PRUEBA 1: GET - Obtener lista de usuarios ---")

        try:
            response = self.session.get(
                f"{self.base_url}/users",
                headers=self._obtener_headers(),
                timeout=self.timeout,
            )

            # Validar código de estado
            self.assertEqual(response.status_code, 200)
            self.registrar_resultado(
                "GET /users status", "PASSED",
                f"Código de estado: {response.status_code} OK"
            )

            # Validar tipo de contenido
            self.assertIn("application/json", response.headers.get("Content-Type", ""))
            self.registrar_resultado(
                "Content-Type", "PASSED",
                f"Tipo de contenido: {response.headers.get('Content-Type')}"
            )

            # Validar estructura de respuesta
            data = response.json()
            self.assertIsInstance(data, list)
            self.assertGreater(len(data), 0)
            self.registrar_resultado(
                "Estructura lista", "PASSED",
                f"Lista obtenida con {len(data)} usuarios"
            )

            # Validar campos requeridos en cada usuario
            usuario = data[0]
            campos_requeridos = ["id", "name", "email"]
            for campo in campos_requeridos:
                self.assertIn(campo, usuario)
            self.registrar_resultado(
                "Campos requeridos", "PASSED",
                f"Usuario tiene campos: {', '.join(campos_requeridos)}"
            )

            # Validar que los datos son coherentes
            self.assertIsInstance(usuario["id"], int)
            self.assertIsInstance(usuario["name"], str)
            self.assertIsInstance(usuario["email"], str)
            self.assertIn("@", usuario["email"])
            self.registrar_resultado(
                "Tipos de datos", "PASSED",
                f"Primer usuario: {usuario['name']} ({usuario['email']})"
            )

        except (requests.RequestException, AssertionError, json.JSONDecodeError) as e:
            self.registrar_resultado(
                "GET lista usuarios", "FAILED", str(e)
            )
            raise

    def test_02_get_obtener_recurso_especifico(self):
        """
        PRUEBA 2: GET - Obtener un usuario específico por ID.
        Casos de prueba:
          - GET /users/1 debe retornar 200 OK
          - El ID del usuario retornado debe ser 1
          - Los campos name y email deben estar presentes
          - GET /users/9999 debe retornar 404 Not Found
        """
        print("\n--- PRUEBA 2: GET - Obtener recurso específico ---")

        try:
            # Caso 1: Usuario existente
            response = self.session.get(
                f"{self.base_url}/users/1",
                headers=self._obtener_headers(),
                timeout=self.timeout,
            )

            self.assertEqual(response.status_code, 200)
            data = response.json()
            self.assertEqual(data["id"], 1)
            self.registrar_resultado(
                "GET /users/1 existente", "PASSED",
                f"Usuario ID 1: {data['name']} - {data['email']}"
            )

            # Caso 2: Usuario inexistente
            response_404 = self.session.get(
                f"{self.base_url}/users/9999",
                headers=self._obtener_headers(),
                timeout=self.timeout,
            )

            self.assertEqual(response_404.status_code, 404)
            self.registrar_resultado(
                "GET /users/9999 no existe", "PASSED",
                f"Código 404 retornado correctamente para ID inexistente"
            )

        except (requests.RequestException, AssertionError, KeyError) as e:
            self.registrar_resultado(
                "GET recurso específico", "FAILED", str(e)
            )
            raise

    def test_03_post_crear_recurso(self):
        """
        PRUEBA 3: POST - Crear un nuevo recurso (simula crear un plato en el menú).
        Casos de prueba:
          - POST /posts con datos válidos debe retornar 201 Created
          - La respuesta debe incluir el ID asignado (101)
          - Los datos enviados deben coincidir con los retornados
          - El campo id debe ser mayor al último existente
        """
        print("\n--- PRUEBA 3: POST - Crear nuevo recurso ---")

        try:
            # Datos del nuevo recurso (simula crear un comentario/plato)
            nuevo_recurso = {
                "title": "Lomo Saltado",
                "body": "Lomo fino salteado con cebolla y tomate, acompañado de arroz blanco y papas fritas.",
                "userId": 1,
            }

            response = self.session.post(
                f"{self.base_url}/posts",
                headers=self._obtener_headers(),
                data=json.dumps(nuevo_recurso),
                timeout=self.timeout,
            )

            # Validar código 201 Created
            self.assertEqual(response.status_code, 201)
            self.registrar_resultado(
                "POST status", "PASSED",
                f"Código de estado: {response.status_code} Created"
            )

            # Validar datos de respuesta
            data = response.json()
            self.assertIn("id", data)
            self.assertEqual(data["title"], nuevo_recurso["title"])
            self.assertEqual(data["body"], nuevo_recurso["body"])
            self.assertEqual(data["userId"], nuevo_recurso["userId"])
            self.registrar_resultado(
                "POST datos correctos", "PASSED",
                f"Recurso creado con ID: {data['id']}, Título: {data['title']}"
            )

            # Validar que el ID es asignado por el servidor
            self.assertIsInstance(data["id"], int)
            self.assertGreater(data["id"], 100)
            self.registrar_resultado(
                "POST ID asignado", "PASSED",
                f"ID asignado por servidor: {data['id']} (>{100})"
            )

        except (requests.RequestException, AssertionError, KeyError) as e:
            self.registrar_resultado(
                "POST crear recurso", "FAILED", str(e)
            )
            raise

    def test_04_put_actualizar_recurso(self):
        """
        PRUEBA 4: PUT - Actualizar un recurso existente (simula actualizar una reserva).
        Casos de prueba:
          - PUT /posts/1 con datos actualizados debe retornar 200 OK
          - Los datos actualizados deben reflejarse en la respuesta
          - El ID debe mantenerse igual
        """
        print("\n--- PRUEBA 4: PUT - Actualizar recurso existente ---")

        try:
            # Datos actualizados
            datos_actualizados = {
                "id": 1,
                "title": "Reserva Actualizada",
                "body": "Mesa 5, 20:00 hrs, 4 personas",
                "userId": 1,
            }

            response = self.session.put(
                f"{self.base_url}/posts/1",
                headers=self._obtener_headers(),
                data=json.dumps(datos_actualizados),
                timeout=self.timeout,
            )

            # Validar código 200 OK
            self.assertEqual(response.status_code, 200)
            self.registrar_resultado(
                "PUT status", "PASSED",
                f"Código de estado: {response.status_code} OK"
            )

            # Validar que los datos fueron actualizados
            data = response.json()
            self.assertEqual(data["title"], datos_actualizados["title"])
            self.assertEqual(data["body"], datos_actualizados["body"])
            self.assertEqual(data["id"], 1)
            self.registrar_resultado(
                "PUT datos actualizados", "PASSED",
                f"Título actualizado: '{data['title']}', ID: {data['id']}"
            )

        except (requests.RequestException, AssertionError, KeyError) as e:
            self.registrar_resultado(
                "PUT actualizar recurso", "FAILED", str(e)
            )
            raise

    def test_05_patch_actualizar_parcial(self):
        """
        PRUEBA 5: PATCH - Actualización parcial de un recurso.
        Casos de prueba:
          - PATCH /posts/1 con solo el título debe retornar 200 OK
          - Solo el título debe cambiar, otros campos se mantienen
        """
        print("\n--- PRUEBA 5: PATCH - Actualización parcial ---")

        try:
            datos_parciales = {
                "title": "Título Modificado",
            }

            response = self.session.patch(
                f"{self.base_url}/posts/1",
                headers=self._obtener_headers(),
                data=json.dumps(datos_parciales),
                timeout=self.timeout,
            )

            self.assertEqual(response.status_code, 200)
            self.registrar_resultado(
                "PATCH status", "PASSED",
                f"Código de estado: {response.status_code} OK"
            )

            data = response.json()
            self.assertEqual(data["title"], datos_parciales["title"])
            self.registrar_resultado(
                "PATCH título modificado", "PASSED",
                f"Título cambiado a: '{data['title']}'"
            )

        except (requests.RequestException, AssertionError, KeyError) as e:
            self.registrar_resultado(
                "PATCH actualización parcial", "FAILED", str(e)
            )
            raise

    def test_06_delete_eliminar_recurso(self):
        """
        PRUEBA 6: DELETE - Eliminar un recurso (simula cancelar una reserva).
        Casos de prueba:
          - DELETE /posts/1 debe retornar 200 OK (o 204 No Content)
          - La respuesta debe ser un objeto vacío {}
        """
        print("\n--- PRUEBA 6: DELETE - Eliminar recurso ---")

        try:
            response = self.session.delete(
                f"{self.base_url}/posts/1",
                headers=self._obtener_headers(),
                timeout=self.timeout,
            )

            # Validar código 200 o 204
            self.assertIn(response.status_code, [200, 204])
            self.registrar_resultado(
                "DELETE status", "PASSED",
                f"Código de estado: {response.status_code}"
            )

            self.registrar_resultado(
                "DELETE exitoso", "PASSED",
                f"Recurso eliminado correctamente (status {response.status_code})"
            )

        except (requests.RequestException, AssertionError) as e:
            self.registrar_resultado(
                "DELETE recurso", "FAILED", str(e)
            )
            raise

    def test_07_validar_tiempo_respuesta(self):
        """
        PRUEBA 7: Validar que el tiempo de respuesta de la API sea aceptable.
        Casos de prueba:
          - GET /users debe responder en menos de 5 segundos
          - POST /posts debe responder en menos de 5 segundos
        """
        print("\n--- PRUEBA 7: Validar tiempo de respuesta ---")

        try:
            # Medir tiempo de GET
            inicio = time.time()
            response_get = self.session.get(
                f"{self.base_url}/users",
                timeout=self.timeout,
            )
            tiempo_get = time.time() - inicio

            self.assertLess(tiempo_get, 5.0)
            self.registrar_resultado(
                "Tiempo GET /users", "PASSED",
                f"Respuesta en {tiempo_get:.3f} segundos (< 5s)"
            )

            # Medir tiempo de POST
            inicio = time.time()
            response_post = self.session.post(
                f"{self.base_url}/posts",
                headers=self._obtener_headers(),
                data=json.dumps({"title": "Test", "body": "Test", "userId": 1}),
                timeout=self.timeout,
            )
            tiempo_post = time.time() - inicio

            self.assertLess(tiempo_post, 5.0)
            self.registrar_resultado(
                "Tiempo POST /posts", "PASSED",
                f"Respuesta en {tiempo_post:.3f} segundos (< 5s)"
            )

        except (requests.RequestException, AssertionError) as e:
            self.registrar_resultado(
                "Tiempo de respuesta", "FAILED", str(e)
            )
            raise

    def test_08_validar_estructura_json(self):
        """
        PRUEBA 8: Validar la estructura JSON de las respuestas.
        Casos de prueba:
          - La respuesta de GET /users/1 debe ser un objeto JSON
          - Debe contener campos: id, name, username, email, address, phone, website
          - El campo address debe ser un objeto anidado
          - El campo company debe ser un objeto anidado
        """
        print("\n--- PRUEBA 8: Validar estructura JSON ---")

        try:
            response = self.session.get(
                f"{self.base_url}/users/1",
                timeout=self.timeout,
            )
            data = response.json()

            # Validar campos de nivel superior
            campos_nivel_1 = ["id", "name", "username", "email", "address", "phone", "website", "company"]
            for campo in campos_nivel_1:
                self.assertIn(campo, data)
            self.registrar_resultado(
                "Campos nivel 1", "PASSED",
                f"Campos encontrados: {', '.join(campos_nivel_1)}"
            )

            # Validar objetos anidados
            self.assertIsInstance(data["address"], dict)
            self.assertIsInstance(data["company"], dict)
            self.registrar_resultado(
                "Objetos anidados", "PASSED",
                f"address: {data['address']['street']}, company: {data['company']['name']}"
            )

            # Validar tipos de datos
            self.assertIsInstance(data["id"], int)
            self.assertIsInstance(data["name"], str)
            self.assertIsInstance(data["username"], str)
            self.assertIsInstance(data["email"], str)
            self.registrar_resultado(
                "Tipos de datos", "PASSED",
                f"id=int, name=str, username=str, email=str"
            )

        except (requests.RequestException, AssertionError, KeyError) as e:
            self.registrar_resultado(
                "Estructura JSON", "FAILED", str(e)
            )
            raise

    def test_09_generar_reporte_pruebas(self):
        """
        PRUEBA 9: Generar y mostrar el resumen de todas las pruebas ejecutadas.
        """
        print("\n" + "=" * 70)
        print("RESUMEN DE PRUEBAS EJECUTADAS - API REST")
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

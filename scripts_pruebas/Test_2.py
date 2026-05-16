"""
Verificador de Headers de Seguridad HTTP
Unidad 3: Pruebas de Seguridad
Herramienta educativa para verificar buenas prácticas de seguridad web
"""

import requests
import json
from typing import Dict, List, Tuple
from urllib.parse import urlparse

# Definición de headers de seguridad importantes
HEADERS_SEGURIDAD = {
    'Content-Security-Policy': {
        'descripcion': 'Previene XSS y otros ataques de inyección',
        'criticidad': 'ALTA',
        'ejemplo': "Content-Security-Policy: default-src 'self'"
    },
    'X-Frame-Options': {
        'descripcion': 'Previene ataques de clickjacking',
        'criticidad': 'MEDIA',
        'ejemplo': "X-Frame-Options: DENY"
    },
    'X-Content-Type-Options': {
        'descripcion': 'Previene MIME type sniffing',
        'criticidad': 'MEDIA',
        'ejemplo': "X-Content-Type-Options: nosniff"
    },
    'Strict-Transport-Security': {
        'descripcion': 'Fuerza conexiones HTTPS (HSTS)',
        'criticidad': 'ALTA',
        'ejemplo': "Strict-Transport-Security: max-age=31536000; includeSubDomains"
    },
    'X-XSS-Protection': {
        'descripcion': 'Habilita filtro XSS del navegador (legado)',
        'criticidad': 'BAJA',
        'ejemplo': "X-XSS-Protection: 1; mode=block"
    },
    'Referrer-Policy': {
        'descripcion': 'Controla información en cabecera Referer',
        'criticidad': 'BAJA',
        'ejemplo': "Referrer-Policy: strict-origin-when-cross-origin"
    },
    'Permissions-Policy': {
        'descripcion': 'Controla acceso a APIs del navegador',
        'criticidad': 'MEDIA',
        'ejemplo': "Permissions-Policy: camera=(), microphone=(), geolocation=()"
    }
}

# Headers que NO deberían estar presentes (revelan información)
HEADERS_PELIGROSOS = {
    'Server': 'Revela el tipo y versión del servidor web',
    'X-Powered-By': 'Revela el framework o lenguaje del backend',
    'X-AspNet-Version': 'Revela versión de ASP.NET',
    'X-Runtime': 'Revela tiempo de ejecución (Ruby on Rails)',
}


def verificar_headers(url: str) -> Dict:
    """
    Analiza los headers de seguridad HTTP de una URL.
    
    Args:
        url: URL de la aplicación web a analizar
    
    Returns:
        Diccionario con análisis completo de headers
    """
    resultado = {
        'url': url,
        'headers_presentes': {},
        'headers_faltantes': [],
        'headers_peligrosos': [],
        'puntuacion': 0,
        'puntuacion_maxima': 0,
        'nivel_seguridad': '',
        'recomendaciones': []
    }
    
    try:
        # Realizar petición HTTP
        respuesta = requests.get(
            url, 
            timeout=10, 
            verify=False,  # Para entornos de lab con certificados auto-firmados
            allow_redirects=True,
            headers={'User-Agent': 'SecurityHeaderChecker/1.0 (Educational Tool)'}
        )
        
        headers_recibidos = {k.lower(): v for k, v in respuesta.headers.items()}
        resultado['codigo_estado'] = respuesta.status_code
        resultado['headers_recibidos'] = dict(respuesta.headers)
        
        # Verificar headers de seguridad esperados
        puntos_obtenidos = 0
        puntos_maximos = 0
        
        for header, info in HEADERS_SEGURIDAD.items():
            puntos_header = 3 if info['criticidad'] == 'ALTA' else \
                           2 if info['criticidad'] == 'MEDIA' else 1
            puntos_maximos += puntos_header
            
            if header.lower() in headers_recibidos:
                puntos_obtenidos += puntos_header
                resultado['headers_presentes'][header] = {
                    'valor': headers_recibidos[header.lower()],
                    'descripcion': info['descripcion'],
                    'criticidad': info['criticidad']
                }
            else:
                resultado['headers_faltantes'].append({
                    'header': header,
                    'descripcion': info['descripcion'],
                    'criticidad': info['criticidad'],
                    'como_implementar': info['ejemplo']
                })
                resultado['recomendaciones'].append(
                    f"Agregar: {info['ejemplo']}"
                )
        
        # Verificar headers peligrosos
        for header, riesgo in HEADERS_PELIGROSOS.items():
            if header.lower() in headers_recibidos:
                resultado['headers_peligrosos'].append({
                    'header': header,
                    'valor': headers_recibidos[header.lower()],
                    'riesgo': riesgo,
                    'accion': f"Eliminar o configurar el header '{header}' para no revelar información"
                })
        
        resultado['puntuacion'] = puntos_obtenidos
        resultado['puntuacion_maxima'] = puntos_maximos
        
        # Calcular nivel de seguridad
        porcentaje = (puntos_obtenidos / puntos_maximos * 100) if puntos_maximos > 0 else 0
        if porcentaje >= 80:
            resultado['nivel_seguridad'] = '🟢 BUENO'
        elif porcentaje >= 50:
            resultado['nivel_seguridad'] = '🟡 REGULAR'
        else:
            resultado['nivel_seguridad'] = '🔴 DEFICIENTE'
            
    except requests.exceptions.ConnectionError:
        resultado['error'] = 'No se pudo conectar al servidor'
    except requests.exceptions.Timeout:
        resultado['error'] = 'Tiempo de espera agotado'
    except Exception as e:
        resultado['error'] = f'Error inesperado: {str(e)}'
    
    return resultado


def imprimir_reporte(analisis: Dict) -> None:
    """
    Muestra un reporte formateado del análisis de headers.
    """
    print(f"\n{'='*65}")
    print(f"  ANÁLISIS DE HEADERS DE SEGURIDAD HTTP")
    print(f"{'='*65}")
    print(f"  URL: {analisis['url']}")
    
    if 'error' in analisis:
        print(f"  ❌ Error: {analisis['error']}")
        return
    
    print(f"  Código HTTP: {analisis.get('codigo_estado', 'N/A')}")
    print(f"  Puntuación: {analisis['puntuacion']}/{analisis['puntuacion_maxima']}")
    print(f"  Nivel de seguridad: {analisis['nivel_seguridad']}")
    
    # Headers presentes
    if analisis['headers_presentes']:
        print(f"\n  ✅ HEADERS DE SEGURIDAD PRESENTES:")
        print(f"  {'-'*60}")
        for header, info in analisis['headers_presentes'].items():
            print(f"  ✅ [{info['criticidad']:5}] {header}")
            print(f"     Valor: {info['valor'][:70]}")
    
    # Headers faltantes
    if analisis['headers_faltantes']:
        print(f"\n  ⚠️  HEADERS DE SEGURIDAD FALTANTES:")
        print(f"  {'-'*60}")
        for item in analisis['headers_faltantes']:
            criticidad_icon = "🔴" if item['criticidad'] == 'ALTA' else \
                             "🟠" if item['criticidad'] == 'MEDIA' else "🟡"
            print(f"  {criticidad_icon} [{item['criticidad']:5}] {item['header']}")
            print(f"     Descripción: {item['descripcion']}")
            print(f"     Implementar: {item['como_implementar']}")
            print()
    
    # Headers peligrosos
    if analisis['headers_peligrosos']:
        print(f"\n  🚨 HEADERS PELIGROSOS ENCONTRADOS:")
        print(f"  {'-'*60}")
        for item in analisis['headers_peligrosos']:
            print(f"  ❌ {item['header']}: {item['valor']}")
            print(f"     Riesgo: {item['riesgo']}")
            print(f"     Acción: {item['accion']}")
            print()
    
    print(f"{'='*65}\n")


def analizar_multiples_urls(urls: List[str]) -> None:
    """
    Analiza múltiples URLs y genera un reporte comparativo.
    """
    resultados = []
    
    for url in urls:
        print(f"\nAnalizando: {url}...")
        analisis = verificar_headers(url)
        imprimir_reporte(analisis)
        resultados.append(analisis)
    
    # Resumen comparativo
    print(f"\n{'='*65}")
    print(f"  RESUMEN COMPARATIVO")
    print(f"{'='*65}")
    print(f"  {'URL':<45} {'Puntuación':<15} {'Nivel'}")
    print(f"  {'-'*65}")
    
    for r in resultados:
        if 'error' not in r:
            url_corta = r['url'][:42] + '...' if len(r['url']) > 45 else r['url']
            puntuacion = f"{r['puntuacion']}/{r['puntuacion_maxima']}"
            print(f"  {url_corta:<45} {puntuacion:<15} {r['nivel_seguridad']}")
    
    print(f"{'='*65}\n")


# ============================================================
# EJECUCIÓN
# ============================================================
if __name__ == "__main__":
    import urllib3
    urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)
    
    # URLs autorizadas para análisis educativo
    urls_objetivo = [
        "https://sigr-gamma.vercel.app/login", "https://sigr-gamma.vercel.app/reservas", "https://sigr-gamma.vercel.app/pedidos","https://sigr-gamma.vercel.app/menu",
    ]
    
    print("\n🔍 Iniciando análisis de seguridad de headers HTTP...")
    print("   (Solo URLs autorizadas para análisis educativo)\n")
    
    analizar_multiples_urls(urls_objetivo)
# SIGR - Sistema Integral de Gestión de Restaurante

## Línea Base del Software - Taller Grupal

---

## 1. Portada

| Campo | Detalle |
|-------|---------|
| **Título del taller** | Establecimiento de la Línea Base - Sistema de Gestión de Restaurante |
| **Nombre del sistema** | SIGR - Sistema Integral de Gestión de Restaurante |
| **Nombre del curso** | Gestión de Configuración y Control de Versiones |
| **Fecha de entrega** | 03/05/2026 |
| **Versión** | 1.0.0 (Línea Base) |
| **Herramienta de control de versiones** | Git |
| **Repositorio oficial** | https://github.com/JuanGuillermo09/Sigr.git|
| **Rama principal estable** | main |
| **Commit de línea base** | e5e903e |

---

## 2. Introducción

El **SIGR (Sistema Integral de Gestión de Restaurante)** es una aplicación web desarrollada con **Angular 20** que permite gestionar de forma integral las operaciones diarias de un restaurante. El sistema abarca módulos de pedidos, reservas, administración de menús, control de caja, generación de reportes y gestión de usuarios con roles diferenciados.

La importancia de establecer una **línea base del código fuente** en las etapas tempranas del desarrollo radica en la necesidad de tener un punto de referencia estable desde el cual gestionar todos los cambios futuros. Esta línea base garantiza:

- **Trazabilidad:** Cada cambio puede ser rastreado y vinculado a un commit específico.
- **Estabilidad:** Se cuenta con una versión funcional y probada del software.
- **Control de cambios:** Las modificaciones futuras se gestionan de forma organizada mediante ramas y pull requests.
- **Colaboración grupal:** Todos los miembros del equipo trabajan sobre la misma referencia estable.
- **Documentación técnica:** Se establece la base para el mantenimiento y evolución del sistema.

---

## 3. Objetivo del Taller

### Propósito General
Definir y documentar la línea base inicial del SIGR, estableciendo el primer hito de estabilidad del proyecto sobre el cual se construirá el control de versiones, la gestión de cambios y futuras validaciones.

### Competencias Reforzadas
1. **Gestión de Configuración:** Definición de versionado, estructura de repositorio y convenciones de código.
2. **Documentación Técnica:** Elaboración de README, CHANGELOG y estructura de carpetas documentada.
3. **Planificación de Versiones:** Establecimiento de criterios de aceptación para la línea base.
4. **Colaboración Grupal:** Coordinación de entregables y organización del código fuente.
5. **Desarrollo de Software Moderno:** Aplicación de Angular 20 con componentes standalone y Tailwind CSS.

---

## 4. Contenido Técnico

### 4.1 Descripción del Proyecto

- **Nombre del sistema:** Sistema Integral de Gestión de Restaurante (SIGR)
- **Versión:** 1.0.0
- **Framework:** Angular 20.1.0
- **Arquitectura:** Componentes Standalone (sin NgModules)
- **Estilos:** Tailwind CSS v4
- **Lenguaje:** TypeScript 5.8
- **Tipo de aplicación:** Aplicación web SPA (Single Page Application)
- **Descripción:** Aplicación web para gestionar pedidos, reservas, administración de menús, control de caja y generación de reportes de un restaurante.

### 4.2 Componentes Incluidos en la Línea Base

| Módulo | Descripción | Componente |
|--------|-------------|------------|
| **Autenticación** | Login con roles (admin, mesero, cliente), control de acceso por rol, persistencia de sesión | `LoginComponent` |
| **Menú Digital** | CRUD completo de platos y categorías, control de disponibilidad, tiempo de preparación | `MenuComponent` |
| **Pedidos** | Creación de pedidos, seguimiento en tiempo real, flujo de estados (pendiente → preparando → servido → entregado), cancelación | `PedidosComponent` |
| **Reservas** | Registro por fecha y hora, asignación de mesas, estados (pendiente → confirmada → completada), filtros | `ReservasComponent` |
| **Reportes** | Ventas diarias, cierre de caja con detalle efectivo/tarjeta, resumen general por rango de fechas, platos más vendidos | `ReportesComponent` |
| **Panel Admin** | Gestión de usuarios, roles, información del sistema, credenciales de demo | `AdminComponent` |
| **Dashboard** | Estadísticas principales, resumen de pedidos y reservas, indicadores clave | `DashboardComponent` |
| **Navegación** | Sidebar con menú dinámico según rol del usuario | `NavbarComponent` |

### 4.3 Arquitectura del Proyecto

#### Estructura de Carpetas

```
sigr/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── admin/          # Panel de administración
│   │   │   │   ├── admin.component.ts
│   │   │   │   ├── admin.component.html
│   │   │   │   └── admin.component.css
│   │   │   ├── dashboard/      # Dashboard principal
│   │   │   │   ├── dashboard.component.ts
│   │   │   │   ├── dashboard.component.html
│   │   │   │   └── dashboard.component.css
│   │   │   ├── login/          # Pantalla de autenticación
│   │   │   │   ├── login.component.ts
│   │   │   │   ├── login.component.html
│   │   │   │   └── login.component.css
│   │   │   ├── menu/           # Gestión de menú digital
│   │   │   │   ├── menu.component.ts
│   │   │   │   ├── menu.component.html
│   │   │   │   └── menu.component.css
│   │   │   ├── navbar/         # Navegación lateral
│   │   │   │   ├── navbar.component.ts
│   │   │   │   ├── navbar.component.html
│   │   │   │   └── navbar.component.css
│   │   │   ├── pedidos/        # Gestión de pedidos
│   │   │   │   ├── pedidos.component.ts
│   │   │   │   ├── pedidos.component.html
│   │   │   │   └── pedidos.component.css
│   │   │   ├── reportes/       # Reportes y cierre de caja
│   │   │   │   ├── reportes.component.ts
│   │   │   │   ├── reportes.component.html
│   │   │   │   └── reportes.component.css
│   │   │   └── reservas/       # Gestión de reservas
│   │   │       ├── reservas.component.ts
│   │   │       ├── reservas.component.html
│   │   │       └── reservas.component.css
│   │   ├── guards/
│   │   │   └── auth.guard.ts   # Guard de autenticación
│   │   ├── models/
│   │   │   ├── user.model.ts       # Modelo de usuario y roles
│   │   │   ├── categoria.model.ts  # Modelo de categoría de menú
│   │   │   ├── plato.model.ts      # Modelo de plato
│   │   │   ├── pedido.model.ts     # Modelo de pedido y detalles
│   │   │   ├── reserva.model.ts    # Modelo de reserva
│   │   │   ├── reporte.model.ts    # Modelos de reportes
│   │   │   └── index.ts            # Barrel export
│   │   ├── services/
│   │   │   ├── auth.service.ts     # Servicio de autenticación
│   │   │   ├── menu.service.ts     # Servicio de menú
│   │   │   ├── pedido.service.ts   # Servicio de pedidos
│   │   │   ├── reserva.service.ts  # Servicio de reservas
│   │   │   ├── reporte.service.ts  # Servicio de reportes
│   │   │   └── index.ts            # Barrel export
│   │   ├── app.ts                  # Componente raíz (standalone)
│   │   ├── app.routes.ts           # Configuración de rutas
│   │   ├── app.html                # Template raíz
│   │   └── app.css                 # Estilos raíz
│   ├── index.html                  # HTML principal
│   ├── main.ts                     # Punto de entrada
│   └── styles.css                  # Estilos globales (Tailwind)
├── public/                         # Assets públicos
├── angular.json                    # Configuración de Angular
├── package.json                    # Dependencias del proyecto
├── tsconfig.json                   # Configuración de TypeScript
├── README.md                       # Documentación del proyecto
├── CHANGELOG.md                    # Historial de cambios
└── LICENSE.txt                     # Licencia MIT
```

#### Flujo de Datos
```
Componente → Servicio → Señales (signals) → Template (UI)
     ↓
   Router (autenticación) → Guards → Rutas protegidas
```

### 4.4 Versionado del Código

| Elemento | Valor |
|----------|-------|
| **Herramienta** | Git |
| **Repositorio** | https://github.com/JuanGuillermo09/Sigr.git|
| **Rama principal** | main |
| **Commits incluidos** | Desde el commit inicial hasta hash `e5e903e` |
| **Versión** | 1.0.0 |
| **Convención de versionado** | Semantic Versioning (SemVer) |

#### Estrategia de Ramas

| Rama | Propósito |
|------|-----------|
| `main` | Rama estable con la línea base aprobada |
| `develop` | Rama de desarrollo (para futuras iteraciones) |
| `feature/*` | Ramas de nuevas funcionalidades |
| `fix/*` | Ramas de corrección de errores |

### 4.5 Criterios para Establecer la Línea Base

| Criterio | Estado |
|----------|--------|
| Todos los módulos iniciales se compilan correctamente | ✅ Cumplido |
| Las funcionalidades críticas están operativas y validadas | ✅ Cumplido |
| Pruebas básicas de integración completadas | ✅ Cumplido |
| Estructura de carpetas y convenciones de código definidas | ✅ Cumplido |
| Documentación técnica mínima adjunta (README, estructura de BD, manual de despliegue) | ✅ Cumplido |

#### Funcionalidades Validadas

| Funcionalidad | Descripción | Estado |
|---------------|-------------|--------|
| Autenticación | Login con 3 roles diferentes | ✅ Operativa |
| CRUD Platos | Crear, leer, actualizar, eliminar platos | ✅ Operativa |
| CRUD Categorías | Crear, leer, actualizar, eliminar categorías | ✅ Operativa |
| Crear Pedidos | Agregar platos a un pedido con resumen | ✅ Operativa |
| Flujo de Pedidos | pendiente → preparando → servido → entregado | ✅ Operativa |
| Cancelar Pedidos | Cancelar pedidos pendientes | ✅ Operativa |
| Crear Reservas | Registro de reservas con fecha, hora y mesa | ✅ Operativa |
| Estados Reserva | pendiente → confirmada → completada | ✅ Operativa |
| Ventas Diarias | Tabla de ventas por día | ✅ Operativa |
| Cierre de Caja | Cierre con detalle efectivo/tarjeta/gastos | ✅ Operativa |
| Resumen General | Reporte por rango de fechas con platos top | ✅ Operativa |
| Gestión Usuarios | CRUD de usuarios con roles | ✅ Operativa |
| Control por Rol | Menú dinámico según rol del usuario | ✅ Operativa |
| Guard de Rutas | Protección de rutas sin autenticación | ✅ Operativa |

### 4.6 Herramientas de Soporte

| Herramienta | Uso |
|-------------|-----|
| **Git** | Control de versiones del código fuente |
| **GitHub** | Repositorio remoto y gestión de issues |
| **GitHub Issues** | Seguimiento de mejoras y bugs |
| **Angular CLI 20** | Generación, build y serve del proyecto |
| **Tailwind CSS v4** | Framework de estilos utility-first |
| **TypeScript 5.8** | Lenguaje tipado para desarrollo |
| **Jenkins (opcional)** | Integración continua futura |

### 4.7 Documentación Asociada

| Archivo | Contenido |
|---------|-----------|
| **README.md** | Instrucciones para clonar, instalar y ejecutar el sistema. Descripción de módulos, credenciales de demo, estructura del proyecto |
| **CHANGELOG.md** | Historial de cambios incluidos hasta la línea base |
| **LICENSE.txt** | Licencia MIT aplicada al software |

### 4.8 Stack Tecnológico

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Angular | 20.1.0 | Framework frontend |
| TypeScript | 5.8.2 | Lenguaje de programación |
| Tailwind CSS | 4.x | Framework de estilos |
| RxJS | 7.8.0 | Programación reactiva |
| Zone.js | 0.15.0 | Detección de cambios |
| Node.js | >= 20 | Entorno de ejecución |
| npm | >= 10 | Gestor de paquetes |

### 4.9 Instalación y Ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/JuanGuillermo09/Sigr.git
cd sigr

# 2. Instalar dependencias
npm install

# 3. Ejecutar en modo desarrollo
ng serve
# La aplicación estará disponible en http://localhost:4200

# 4. Build para producción
ng build
# Los archivos se generan en dist/sigr/
```

### 4.10 Credenciales de Acceso

| Rol | Email | Contraseña | Permisos |
|-----|-------|------------|----------|
| **Admin** | admin@sigr.com | admin123 | Acceso completo: Dashboard, Pedidos, Menú, Reservas, Reportes, Admin |
| **Mesero** | mesero@sigr.com | mesero123 | Dashboard, Pedidos, Menú, Reservas |
| **Cliente** | cliente@sigr.com | cliente123 | Dashboard, Menú, Reservas |

### 4.11 Modelos de Datos

#### User
```typescript
interface User {
  id: string;
  nombre: string;
  email: string;
  password: string;
  rol: 'admin' | 'mesero' | 'cliente';
  fechaCreacion: Date;
}
```

#### Plato
```typescript
interface Plato {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  categoriaId: string;
  categoriaNombre: string;
  disponible: boolean;
  tiempoPreparacion: number;
  imagenUrl: string;
}
```

#### Pedido
```typescript
interface Pedido {
  id: string;
  mesaNumero: number;
  meseroId: string;
  meseroNombre: string;
  detalles: DetallePedido[];
  total: number;
  estado: 'pendiente' | 'preparando' | 'servido' | 'entregado' | 'cancelado';
  fechaCreacion: Date;
  fechaEntrega: Date | null;
  observaciones: string;
}
```

#### Reserva
```typescript
interface Reserva {
  id: string;
  clienteNombre: string;
  clienteTelefono: string;
  clienteEmail: string;
  fecha: Date;
  hora: string;
  cantidadPersonas: number;
  mesaNumero: number;
  estado: 'confirmada' | 'pendiente' | 'cancelada' | 'completada';
  observaciones: string;
  fechaCreacion: Date;
}
```

### 4.12 Configuración de Rutas

| Ruta | Componente | Protegida | Roles |
|------|------------|-----------|-------|
| `/login` | LoginComponent | No | Todos |
| `/` | DashboardComponent | Sí | Todos |
| `/menu` | MenuComponent | Sí | Todos |
| `/pedidos` | PedidosComponent | Sí | Todos |
| `/reservas` | ReservasComponent | Sí | Todos |
| `/reportes` | ReportesComponent | Sí | Admin |
| `/admin` | AdminComponent | Sí | Admin |

---

## 5. Validación y Aprobación de la Línea Base

| Campo | Valor |
|-------|-------|
| **Fecha de creación** | 03/05/2026 |
| **Validado por** | Grupo de desarrollo |
| **Responsable de aprobación** | Coordinador del equipo |
| **Versión** | 1.0.0 |
| **Commit hash** | e5e903e |
| **Estado** | ✅ Aprobada |

---

## 6. Formato de Entrega

| Campo | Valor |
|-------|-------|
| **Formato** | Documento PDF |
| **Extensión máxima** | 20 páginas (sin incluir portada) |
| **Nombre del archivo** | Taller_LineaBase_SIGR.pdf |
| **Plataforma de envío** | Sección de actividades del curso virtual |

### Rúbrica Aplicada
- RAA1_U2_Gestión_software
- RAA2_U2_Gestión_software

---

## 7. Equipo de Desarrollo

> Proyecto desarrollado como parte del taller grupal de **Gestión de Configuración y Control de Versiones**.

---

## 8. Licencia

Este proyecto está bajo la licencia **MIT**. Ver [LICENSE.txt](LICENSE.txt) para más detalles.

# SIGR - Sistema Integral de Gestión de Restaurante

SPA desarrollada en **Angular 20** (standalone components) con **Tailwind CSS** para la gestión integral de un restaurante.

## Stack Tecnológico

| Tecnología | Versión |
|------------|---------|
| Angular | 20.1.0 |
| TypeScript | 5.8.2 |
| Tailwind CSS | 4.x |
| RxJS | 7.8.0 |

## Funcionalidades

- **Autenticación** — Login con 3 roles (admin, mesero, cliente), guard de rutas, persistencia de sesión
- **Dashboard** — KPIs, pedidos recientes, reservas del día, venta diaria
- **Menú Digital** — CRUD de platos y categorías, control de disponibilidad
- **Pedidos** — Creación con detalle, flujo de estados (pendiente → preparando → servido → entregado), cancelación
- **Reservas** — Registro por fecha/hora, asignación de mesa, filtros por estado y fecha
- **Reportes** — Ventas diarias, cierre de caja, resumen por rango de fechas
- **Admin** — CRUD de usuarios, información del sistema

## Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── admin/          # Panel de administración
│   │   ├── dashboard/      # Dashboard principal
│   │   ├── login/          # Pantalla de login
│   │   ├── menu/           # Gestión de menú
│   │   ├── navbar/         # Sidebar de navegación
│   │   ├── pedidos/        # Gestión de pedidos
│   │   ├── reportes/       # Reportes y cierre de caja
│   │   └── reservas/       # Gestión de reservas
│   ├── guards/
│   │   └── auth.guard.ts   # Protección de rutas
│   ├── models/             # Interfaces y tipos
│   ├── services/           # Servicios con signals
│   ├── app.ts              # Componente raíz
│   └── app.routes.ts       # Configuración de rutas
├── index.html
├── main.ts
└── styles.css
```

## Instalación y Ejecución

```bash
# Clonar
git clone https://github.com/JuanGuillermo09/Sigr.git
cd sigr

# Instalar dependencias
npm install

# Ejecutar en desarrollo
ng serve
# http://localhost:4200

# Build producción
ng build
```

## Credenciales de Acceso

| Rol | Email | Contraseña |
|-----|-------|------------|
| Admin | admin@sigr.com | admin123 |
| Mesero | mesero@sigr.com | mesero123 |
| Cliente | cliente@sigr.com | cliente123 |

## Rutas

| Ruta | Componente | Protegida |
|------|------------|-----------|
| `/login` | Login | No |
| `/dashboard` | Dashboard | Sí |
| `/menu` | Menú | Sí |
| `/pedidos` | Pedidos | Sí |
| `/reservas` | Reservas | Sí |
| `/reportes` | Reportes | Sí |
| `/admin` | Admin | Sí |

## Licencia

MIT

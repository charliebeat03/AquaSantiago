# Backend de AquaSantiago

API REST inicial implementada con Node.js, Express y PostgreSQL. Está preparada para desarrollo local. No está desplegada ni conectada a una fuente operativa de Aguas Santiago.

## Requisitos
- Node.js 20 o superior.
- PostgreSQL 14 o superior.
- npm.

## Preparación
Desde esta carpeta:

```bash
npm install
```

Copia `.env.example` a `.env` y configura `DATABASE_URL`, `JWT_SECRET` (mínimo 32 caracteres), `CORS_ORIGIN` y, si el proveedor lo exige, `DB_SSL=true`. No subas el archivo `.env`.

## Migraciones
Ejecuta una sola vez y en orden sobre una base de datos de desarrollo:

```bash
psql "$DATABASE_URL" -f sql/001_initial_schema.sql
psql "$DATABASE_URL" -f sql/002_admin_users.sql
# Opcional: insertar zonas ficticias para probar la interfaz
psql "$DATABASE_URL" -f sql/003_demo_zones.sql
```

## Panel administrativo web
Abre `admin.html` desde un servidor estático local (por ejemplo, Live Server) y configura la URL de la API. El panel permite revisar reportes y registrar incidencias, horarios y avisos. El navegador guarda el token solo en `sessionStorage`.

## Crear el primer administrador
```bash
npm run admin:create
```
El script solicita correo, nombre y contraseña (mínimo 12 caracteres). La contraseña se almacena con bcrypt. No existe contraseña predeterminada.

## Iniciar y comprobar
```bash
npm run dev
curl http://localhost:3000/health
curl http://localhost:3000/api/v1/zones
```

## Rutas públicas
| Método | Ruta | Uso |
|---|---|---|
| GET | `/api/v1/zones` | Zonas activas |
| GET | `/api/v1/zones/:id/summary` | Resumen de zona |
| GET | `/api/v1/zones/:id/schedules` | Horarios publicados |
| GET | `/api/v1/incidents?zoneId=1` | Incidencias publicadas |
| GET | `/api/v1/notices?zoneId=1` | Avisos publicados |
| POST | `/api/v1/reports` | Reporte ciudadano |

## Rutas administrativas
Requieren `Authorization: Bearer <token>`, excepto login.
| Método | Ruta | Uso |
|---|---|---|
| POST | `/api/v1/admin/auth/login` | Iniciar sesión |
| GET | `/api/v1/admin/reports?status=submitted` | Consultar reportes |
| PATCH | `/api/v1/admin/reports/:id/review` | Revisar reporte |
| POST | `/api/v1/admin/incidents` | Crear incidencia |
| PATCH | `/api/v1/admin/incidents/:id` | Actualizar incidencia |
| POST | `/api/v1/admin/schedules` | Crear horario |
| PATCH | `/api/v1/admin/schedules/:id` | Actualizar horario |
| PATCH | `/api/v1/admin/incidents/:id` | Actualizar incidencia |
| POST | `/api/v1/admin/notices` | Crear aviso |

## Seguridad y confianza
- Rutas públicas excluyen datos personales y registros no publicados.
- Los reportes empiezan pendientes de revisión.
- Las incidencias públicas requieren estado confirmado/en curso/resuelto y certeza verificada/provisional.
- Las estimaciones no son promesas de restablecimiento.
- Las operaciones administrativas generan auditoría.
- No publicar datos reales sin fuente autorizada, fecha y proceso de verificación.

## Limitaciones
No hay todavía panel administrativo visual, integración oficial, notificaciones, IA conectada ni datos precargados. Los endpoints de administración permiten gestionar horarios, avisos, incidencias y revisión de reportes desde un cliente autorizado. Antes de producción se necesitan pruebas automatizadas, revisión de seguridad, política de retención, protección antiabuso adicional y despliegue HTTPS.

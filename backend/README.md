# Backend de AquaSantiago

Este directorio prepara la futura API y la persistencia de AquaSantiago. Todavía no contiene un servidor desplegado ni una conexión activa a una base de datos.

## Estado

- Esquema PostgreSQL inicial: `sql/001_initial_schema.sql`.
- API REST: pendiente de implementación.
- Autenticación y autorización: pendientes.
- Datos reales: no disponibles; usar únicamente datos de prueba identificados como tales.

## Responsabilidades previstas

- Exponer información pública por zona.
- Gestionar horarios, avisos e incidencias.
- Recibir reportes ciudadanos para revisión.
- Proteger operaciones administrativas.
- Registrar quién modifica la información y cuándo.
- No permitir que el frontend escriba directamente en tablas sensibles.

## Recursos REST previstos

| Método | Ruta | Uso |
|---|---|---|
| GET | `/api/v1/zones` | Listar zonas activas |
| GET | `/api/v1/zones/:id/summary` | Resumen público de una zona |
| GET | `/api/v1/zones/:id/schedules` | Horarios publicados |
| GET | `/api/v1/incidents` | Incidencias públicas, filtrables por zona |
| GET | `/api/v1/notices` | Avisos publicados |
| POST | `/api/v1/reports` | Enviar reporte ciudadano para revisión |
| POST | `/api/v1/admin/incidents` | Crear incidencia, solo personal autorizado |
| PATCH | `/api/v1/admin/incidents/:id` | Actualizar incidencia, solo personal autorizado |
| POST | `/api/v1/admin/notices` | Publicar aviso, solo personal autorizado |

## Reglas de API

1. Los endpoints públicos solo devuelven registros publicados y no sensibles.
2. Las operaciones administrativas requieren autenticación y autorización en el servidor.
3. Cada horario o aviso publicado debe incluir fecha de actualización y estado de verificación.
4. Las estimaciones deben estar identificadas como estimaciones y nunca mezclarse con datos confirmados.
5. Los reportes ciudadanos empiezan en estado pendiente de revisión.
6. Las respuestas de error deben ser consistentes y no revelar detalles internos ni secretos.
7. No almacenar contraseñas en texto plano ni incluir claves en el repositorio.

## Configuración futura

La API utilizará variables de entorno para la conexión a PostgreSQL y los secretos de autenticación. El archivo de entorno local deberá excluirse de Git mediante `.gitignore`. Nunca se deben introducir credenciales reales en commits.

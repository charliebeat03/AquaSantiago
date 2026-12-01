# Arquitectura y modelo de datos propuestos

## Arquitectura lógica

```text
Usuario (móvil / computadora)
          |
          v
Interfaz web adaptable
          |
          v
API / lógica de negocio
    |           |
    v           v
Base de datos  Servicios de IA
    |           |
    v           v
Panel de gestión / respuestas del asistente
```

La interfaz pública consulta datos publicados. El panel interno requiere autenticación y roles. Los servicios de IA no deben escribir directamente información oficial ni modificar horarios.

## Módulos
- **Frontend:** inicio, selección de zona, avisos, incidencias, asistente y reporte.
- **API:** consultas, filtros por zona, validación, autenticación y auditoría.
- **Datos:** zonas, horarios, incidencias, avisos, fuentes y reportes.
- **Administración:** alta y actualización de información por usuarios autorizados.
- **IA:** PLN, recuperación de información y analítica posterior.

## Entidades iniciales

| Entidad | Campos orientativos | Uso |
|---|---|---|
| Zona | id, nombre, tipo, zona_padre, código | Organizar barrios, sectores o circuitos |
| Horario | id, zona_id, inicio, fin, vigencia, estado | Registrar horarios publicados |
| Incidencia | id, zona_id, tipo, descripción, estado, fechas | Representar afectaciones |
| Actualización | id, incidencia_id, contenido, fecha, autor, fuente, validación | Trazabilidad |
| Aviso | id, zona_id, título, mensaje, prioridad, publicación, expiración | Comunicar novedades |
| Reporte | id, zona_id, categoría, descripción, fecha, estado_revision | Recibir observaciones ciudadanas |
| Usuario/Rol | id, identificador, rol, estado | Controlar permisos |

Los nombres oficiales y la jerarquía de las zonas deben confirmarse con la entidad responsable antes de diseñar una base de datos productiva.

## Reglas de integridad y seguridad
1. Todo horario debe tener zona y periodo de vigencia.
2. Toda incidencia debe indicar fecha de creación y última actualización.
3. Toda publicación debe guardar fuente y responsable.
4. Un reporte ciudadano comienza como pendiente de revisión.
5. Solo personal autorizado puede publicar información confirmada.
6. Los cambios importantes deben quedar auditados.
7. Se recopilan únicamente los datos personales necesarios.
8. La interfaz debe ser ligera para conexiones lentas y teléfonos modestos.

## Evolución técnica sugerida
Primero validar el prototipo. Después construir API y persistencia. Incorporar autenticación y panel administrativo. Conectar el asistente a documentos y registros aprobados. Evaluar notificaciones y analítica cuando exista una fuente de datos estable.

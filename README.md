# AquaSantiago 💧

**Plataforma web de información sobre el abastecimiento de agua en Santiago de Cuba.**

AquaSantiago es un proyecto académico desarrollado mediante Design Thinking. Busca reducir la incertidumbre informativa ante interrupciones del suministro, facilitando consultas por zonas, avisos, incidencias y orientación digital.

> **Aviso:** el prototipo utiliza datos ficticios. No existe integración oficial con Aguas Santiago, datos operativos en tiempo real ni un modelo de IA conectado.

## Estado del proyecto

- [x] Primera interfaz web responsive.
- [x] Consulta demostrativa por zonas, avisos, incidencias y reporte de prueba.
- [x] Documentación académica y hoja de ruta.
- [x] Esquema relacional inicial PostgreSQL.
- [x] API REST inicial con rutas públicas y administrativas.
- [x] Autenticación JWT, validación de entradas y auditoría básica.
- [ ] Ejecutar y probar API contra PostgreSQL local.
- [x] Preparar conexión opcional del frontend con la API (zonas, resumen y envío de reportes); pendiente de prueba integrada con PostgreSQL.
- [x] Panel administrativo web inicial (`admin.html`).
- [ ] Despliegue de backend y base de datos.
- [ ] Asistente RAG con fuentes autorizadas.
- [ ] Evaluación de datos y modelo predictivo.
- [ ] Notificaciones y pruebas formales con usuarios.

## Prototipo web

No requiere instalación:
1. Clona el repositorio.
2. Abre `index.html` en un navegador moderno.
3. Navega por Inicio, Mi zona, Incidencias, Asistente IA y Reportar.

### Conexión opcional con la API

En `index.html`, cambia `window.AQUA_API_BASE = ""` por la URL pública de tu backend (sin `/` al final). Si se deja vacío, el prototipo conserva el modo demostrativo local. Con la API configurada, carga las zonas desde el servidor, consulta el resumen de la zona seleccionada y envía reportes al endpoint público. El backend debe permitir el origen del sitio mediante `CORS_ORIGIN`. No configures aquí claves secretas.

## Panel administrativo

Abre `admin.html` desde un servidor estático local y configura la URL de la API. Permite iniciar sesión, revisar reportes y registrar horarios, incidencias y avisos. Requiere que el backend y PostgreSQL estén ejecutándose.

## Backend local

Consulta [backend/README.md](backend/README.md). Requiere Node.js 20+ y PostgreSQL. No hay credenciales por defecto; crea tu propio archivo `.env` a partir de `.env.example`. Nunca subas secretos al repositorio.

## Estructura

```
AquaSantiago/
├── index.html
├── public-api.js
├── admin.html
├── docs/
└── backend/
    ├── src/
    ├── scripts/
    ├── sql/
    └── README.md
```

## Documentación

- [Propuesta y alcance](docs/propuesta.md)
- [Arquitectura y datos](docs/arquitectura-y-datos.md)
- [Estrategia de IA](docs/estrategia-ia.md)
- [Validación](docs/validacion.md)
- [Guion de exposición](docs/guion-exposicion.md)
- [Hoja de ruta](docs/plan-desarrollo.md)
- [Backend y API](backend/README.md)
- [Esquema PostgreSQL](backend/sql/001_initial_schema.sql)

## Equipo
- Jorge Alejandro Mejías Martínez
- Carlos Alejandro Arcia Miranda
- Jorge Manuel Cutiño
- Nelson Guillermo Fernández Roca

Universidad de Oriente · Design Thinking

## Principio de confianza
La plataforma debe distinguir información confirmada, estimada/provisional y pendiente. La IA no debe inventar horarios, causas ni tiempos de restablecimiento. Cuando no existan datos confiables, debe reconocerlo.

**Estado:** proyecto en desarrollo académico. El backend y las migraciones están publicados como código, pero todavía no se han ejecutado contra una base de datos ni desplegado.

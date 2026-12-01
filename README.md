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
- [ ] Conectar el frontend con la API.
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

## Panel administrativo

Abre `admin.html` desde un servidor estático local y configura la URL de la API. Permite iniciar sesión, revisar reportes y registrar horarios, incidencias y avisos. Requiere que el backend y PostgreSQL estén ejecutándose.

## Backend local

Consulta [backend/README.md](backend/README.md). Requiere Node.js 20+ y PostgreSQL. No hay credenciales por defecto; crea tu propio archivo `.env` a partir de `.env.example`. Nunca subas secretos al repositorio.

## Estructura

```
AquaSantiago/
├── index.html
├── admin.html
├── docs/
│   ├── propuesta.md
│   ├── arquitectura-y-datos.md
│   ├── estrategia-ia.md
│   ├── validacion.md
│   ├── guion-exposicion.md
│   └── plan-desarrollo.md
└── backend/
    ├── src/
    ├── scripts/
    ├── sql/
    ├── src/
    └── scripts/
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

Universidad de Oriente · Design Thinking

## Principio de confianza
La plataforma debe distinguir información confirmada, estimada/provisional y pendiente. La IA no debe inventar horarios, causas ni tiempos de restablecimiento. Cuando no existan datos confiables, debe reconocerlo.

**Estado:** proyecto en desarrollo académico. El backend y las migraciones están publicados como código, pero todavía no se han ejecutado contra una base de datos ni desplegado.

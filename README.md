# AquaSantiago 💧

**Plataforma web de información sobre el abastecimiento de agua en Santiago de Cuba.**

AquaSantiago es un proyecto académico desarrollado mediante Design Thinking. Su objetivo es reducir la incertidumbre informativa que experimentan los residentes ante interrupciones del suministro, facilitando la consulta por zonas, avisos, incidencias y orientación mediante un asistente digital.

> **Aviso:** esta versión es un prototipo académico. Los horarios, estados, avisos e incidencias de la demo son ficticios. No existe integración oficial con Aguas Santiago, datos operativos en tiempo real ni un modelo de IA conectado.

## Estado del proyecto

- [x] Primera interfaz web responsive.
- [x] Consulta demostrativa por zonas.
- [x] Avisos e incidencias de ejemplo.
- [x] Asistente conversacional simulado.
- [x] Formulario de reporte de prueba.
- [x] Hoja de ruta técnica del MVP.
- [x] Esquema relacional inicial PostgreSQL.
- [ ] Backend y API funcionales.
- [ ] Base de datos desplegada y conectada.
- [ ] Panel administrativo con roles.
- [ ] Asistente RAG conectado a fuentes autorizadas.
- [ ] Evaluación de datos y modelo predictivo.
- [ ] Notificaciones reales.
- [ ] Pruebas formales con usuarios.

## Ejecutar el prototipo actual

No requiere instalación ni dependencias:

1. Clona el repositorio.
2. Abre `index.html` en un navegador moderno.
3. Navega por Inicio, Mi zona, Incidencias, Asistente IA y Reportar.

## Estructura

```
AquaSantiago/
├── index.html
├── README.md
├── docs/
│   ├── propuesta.md
│   ├── arquitectura-y-datos.md
│   ├── estrategia-ia.md
│   ├── validacion.md
│   ├── guion-exposicion.md
│   └── plan-desarrollo.md
└── backend/
    ├── README.md
    └── sql/
        └── 001_initial_schema.sql
```

## Documentación técnica

- [Propuesta y alcance](docs/propuesta.md)
- [Arquitectura y datos](docs/arquitectura-y-datos.md)
- [Estrategia de IA](docs/estrategia-ia.md)
- [Validación](docs/validacion.md)
- [Guion de exposición](docs/guion-exposicion.md)
- [Hoja de ruta de desarrollo](docs/plan-desarrollo.md)
- [Diseño inicial del backend](backend/README.md)
- [Esquema PostgreSQL inicial](backend/sql/001_initial_schema.sql)

## Equipo

- Jorge Alejandro Mejías Martínez
- Carlos Alejandro Arcia Miranda

Universidad de Oriente · Design Thinking

## Principio de confianza

La plataforma debe diferenciar siempre:

- **Confirmado:** información revisada y publicada por una fuente autorizada.
- **Estimado:** resultado orientativo calculado a partir de datos suficientes.
- **Pendiente:** información no verificada o aún no disponible.

La IA no debe inventar horarios, causas ni tiempos de restablecimiento. Cuando no haya datos confiables, debe reconocerlo.

## Importante

El esquema SQL es una estructura propuesta para desarrollo y pruebas. No se ha conectado a una base de datos en producción. Las funciones administrativas, autenticación, API, RAG y predicción siguen pendientes.

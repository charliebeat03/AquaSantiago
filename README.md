# AquaSantiago 💧

**Plataforma web de información sobre el abastecimiento de agua en Santiago de Cuba.**

Proyecto académico desarrollado mediante Design Thinking. Su objetivo es reducir la incertidumbre informativa ante interrupciones del suministro, facilitando consultas por zonas, avisos, incidencias y reportes ciudadanos sujetos a revisión.

> **Importante:** los datos de demostración son ficticios. No existe integración oficial con Aguas Santiago ni datos operativos en tiempo real. La demo autónoma no equivale a un despliegue productivo.

## Demo funcional para exposición

Abre **[`demo.html`](demo.html)** en un navegador moderno. No necesita Supabase, PostgreSQL, Node.js ni conexión a una API.

La demo permite:
- Consultar información ficticia por zona.
- Enviar un reporte ciudadano que queda pendiente.
- Entrar al panel de demostración.
- Revisar y cambiar el estado de reportes.
- Publicar avisos e incidencias y registrar horarios.
- Ver las publicaciones en la vista ciudadana.
- Conservar los cambios en el almacenamiento local del navegador.

**Credenciales solo para demo:**
- Usuario: `admin@aquasantiago.demo`
- Contraseña: `AquaDemo2026!`

El almacenamiento local no sincroniza dispositivos, no es una base de datos remota y no ofrece seguridad de producción. Consulta [la guía de demo y vídeo](docs/guia-demo-video.md).

## Estado técnico

- [x] Prototipo ciudadano responsive.
- [x] Demo autónoma con persistencia local y recorrido ciudadano/administrativo.
- [x] Panel web inicial conectado a la API (pendiente de prueba integrada).
- [x] API REST inicial Node.js/Express.
- [x] Esquema relacional y migraciones PostgreSQL.
- [x] Autenticación JWT, hash bcrypt, validación y auditoría en el código del backend.
- [x] Adaptador opcional del frontend para consumir la API.
- [ ] Ejecutar pruebas integradas contra PostgreSQL.
- [ ] Desplegar API y base de datos.
- [ ] Validar seguridad, carga y recuperación de respaldos.
- [ ] Conectar un RAG real y evaluar modelos.
- [ ] Validar formalmente con usuarios y fuentes institucionales.

## Ejecutar la demo

1. Descarga el repositorio o el archivo ZIP de GitHub.
2. Abre `demo.html` en Chrome, Edge o Firefox.
3. Entra en Administración con las credenciales de demo indicadas arriba.
4. Los cambios se guardan en ese navegador mediante localStorage.

Para grabar, sigue [docs/guia-demo-video.md](docs/guia-demo-video.md).

## Prototipo API

El prototipo original está en `index.html`. Puede usar `public-api.js` si se configura `window.AQUA_API_BASE` con una URL de API válida. Si se deja vacío, conserva el modo demostrativo original.

El panel `admin.html` consume la API real y requiere backend y PostgreSQL en ejecución. Consulta [backend/README.md](backend/README.md). No hay credenciales predeterminadas y no deben subirse secretos al repositorio.

## Documentación académica

- [Modelo Design Thinking completo](docs/design-thinking-entrega.md)
- [Guion de exposición de 15 minutos](docs/guion-exposicion-15-min.md)
- [Arquitectura, flujo y despliegue en Cuba](docs/arquitectura-flujo-y-despliegue.md)
- [Estrategia de IA y RAG](docs/estrategia-ia-rag.md)
- [Sostenibilidad, adopción y escalabilidad](docs/sostenibilidad-escalabilidad.md)
- [Guía de demostración y vídeo](docs/guia-demo-video.md)
- [Preguntas probables de defensa](docs/preguntas-defensa.md)
- [Propuesta y alcance](docs/propuesta.md)
- [Arquitectura y datos original](docs/arquitectura-y-datos.md)
- [Estrategia IA original](docs/estrategia-ia.md)
- [Plan de validación](docs/validacion.md)
- [Hoja de ruta](docs/plan-desarrollo.md)
- [Backend y API](backend/README.md)
- [Esquema PostgreSQL](backend/sql/001_initial_schema.sql)

## Equipo

- Jorge Alejandro Mejías Martínez
- Carlos Alejandro Arcia Miranda
- Jorge Manuel Cutiño
- Nelson Guillermo Fernández Roca

**Tutor:** Dr.C. Dionis López Ramos  
Universidad de Oriente · Facultad de Ingeniería en Telecomunicaciones, Informática y Biomédica · Curso 2026–2027.

## Principio de confianza

AquaSantiago distingue información confirmada, estimada y pendiente. Los reportes ciudadanos no se publican automáticamente. La IA no debe inventar horarios, causas ni tiempos de restablecimiento; si no hay evidencia suficiente, debe abstenerse.

**Estado:** proyecto académico en desarrollo. El código de API y las migraciones están publicados, pero todavía no se han ejecutado contra una base de datos ni desplegado.
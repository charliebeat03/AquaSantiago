# AquaSantiago 💧

**Plataforma web de información sobre el abastecimiento de agua en Santiago de Cuba.**

Proyecto académico desarrollado mediante Design Thinking. Su objetivo es reducir la incertidumbre informativa ante interrupciones del suministro, facilitando consultas por zonas, avisos, incidencias y reportes ciudadanos sujetos a revisión.

> **Importante:** los datos de demostración son ficticios. No existe integración oficial con Aguas Santiago ni datos operativos en tiempo real. La demo autónoma no equivale a un despliegue productivo.

## Demo interactiva, sin instalaciones

Abre **[`demo.html`](demo.html)** en Chrome, Edge o Firefox. **Ahora es un único archivo autónomo:** el JavaScript está integrado dentro del HTML. No necesitas descargar `demo.js`, instalar Node.js, Python, extensiones, paquetes ni iniciar un servidor.

- [Descargar solo la demo HTML](https://raw.githubusercontent.com/charliebeat03/AquaSantiago/main/demo.html)
- [Descargar el repositorio completo ZIP](https://github.com/charliebeat03/AquaSantiago/archive/refs/heads/main.zip)

La demo permite:
- Consultar información ficticia por zona.
- Enviar reportes ciudadanos que quedan pendientes.
- Entrar al panel administrativo de demostración.
- Revisar y cambiar el estado de los reportes.
- Publicar avisos e incidencias y registrar horarios.
- Ver las publicaciones en la vista ciudadana.
- Conservar cambios en el almacenamiento local del navegador cuando este lo permite.

**Credenciales solo para demo:**
- Usuario: `admin@aquasantiago.demo`
- Contraseña: `AquaDemo2026!`

El almacenamiento local no sincroniza dispositivos, no es una base de datos remota y no ofrece seguridad de producción. Consulta [la guía de demo y vídeo](docs/guia-demo-video.md) y [las instrucciones rápidas de ejecución](docs/ejecutar-y-grabar-demo.md).

## Estado técnico

- [x] Prototipo ciudadano responsive.
- [x] Demo autónoma de un solo archivo, con navegación y flujo ciudadano/administrativo.
- [x] Persistencia local opcional y funcionamiento sin dependencias.
- [x] Panel web inicial conectado a la API (pendiente de prueba integrada).
- [x] API REST inicial Node.js/Express.
- [x] Esquema relacional y migraciones PostgreSQL.
- [x] Autenticación JWT, hash bcrypt, validación y auditoría en el código del backend.
- [ ] Ejecutar pruebas integradas contra PostgreSQL.
- [ ] Desplegar API y base de datos.
- [ ] Validar seguridad, carga y recuperación de respaldos.
- [ ] Conectar un RAG real y evaluar modelos.
- [ ] Validar formalmente con usuarios y fuentes institucionales.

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
- [Instrucciones rápidas para ejecutar y grabar](docs/ejecutar-y-grabar-demo.md)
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

# AquaSantiago | Guía de demostración y vídeo

## Qué es este demo
`demo.html` es una demostración autónoma de interfaz. Simula el flujo ciudadano y administrativo sin Supabase, PostgreSQL ni backend desplegado. Los datos se guardan en localStorage del navegador y permanecen en ese navegador mientras no se borren los datos del sitio.

**No es un despliegue real ni un sistema seguro de producción.** La autenticación y los datos son únicamente demostrativos.

## Cómo abrir
1. Descargar el repositorio ZIP desde GitHub o clonar el repositorio.
2. Abrir `demo.html` en Chrome, Edge o Firefox.
3. Permitir JavaScript y almacenamiento local.
4. No abrir en modo incógnito si se quiere conservar el estado durante la grabación.

También puede servirse desde un servidor estático local. No necesita Node.js ni instalar dependencias.

## Credenciales de demostración
- Usuario: `admin@aquasantiago.demo`
- Contraseña: `AquaDemo2026!`

Estas credenciales solo abren el panel local del demo. No sirven para la API real.

## Recorrido recomendado para grabar (2–3 minutos)
1. Inicio: explicar el problema y mostrar el resumen.
2. Mi zona: seleccionar Vista Alegre o Centro y mostrar estado, horario y certeza.
3. Asistente: preguntar «¿Qué ocurre en Centro?» y explicar que usa reglas locales.
4. Reportar: enviar «Se observa una posible fuga en la esquina» para una zona.
5. Administración: iniciar sesión, encontrar el reporte y marcarlo en revisión o aceptado.
6. Publicar: crear un aviso o incidencia de ejemplo.
7. Regresar a Inicio o Avisos e incidencias y demostrar que aparece la publicación.
8. Cerrar explicando que los cambios persisten localmente y no se transmiten a una institución.

## Preparación antes de grabar
- Abrir la demo una vez y comprobar que carga.
- Restablecer los datos de ejemplo desde Administración si se hicieron pruebas previas.
- Mantener el zoom del navegador al 90–100 %.
- Cerrar notificaciones personales y pestañas innecesarias.
- Grabar la pantalla completa o el navegador, con narración breve.
- No mostrar datos personales reales.

## Guion de narración para el vídeo
«Este es AquaSantiago, un prototipo académico para centralizar información del abastecimiento por zonas. En la vista ciudadana seleccionamos una zona y consultamos su estado informativo. El sistema diferencia datos confirmados, estimados y pendientes. Si un residente observa una afectación, puede enviar un reporte. El reporte queda pendiente y no se publica automáticamente. Desde el panel administrativo, un operador revisa el reporte y puede actualizar su estado. También puede publicar avisos e incidencias, que pasan a mostrarse en el apartado público. Esta versión funciona de forma autónoma con datos ficticios y almacenamiento local. La API y el esquema PostgreSQL están en el repositorio como siguiente paso de integración; todavía no existe conexión oficial con Aguas Santiago ni IA generativa conectada».

## Qué demuestra y qué no
**Demuestra:** navegación, selección de zona, envío y revisión de reportes, publicación de avisos/incidencias, registro de horario y persistencia local.

**No demuestra:** despliegue real del backend, sincronización multiusuario, base de datos remota, autenticación segura, conexión institucional, datos reales, notificaciones ni RAG.

# AquaSantiago | Guía de demostración y vídeo

## Qué es esta demo

`demo.html` es una demostración autónoma de interfaz. **Toda la lógica JavaScript está integrada en el propio HTML**, por lo que no depende de `demo.js`, Node.js, Python, npm, extensiones ni conexión a una API. Simula el flujo ciudadano y administrativo con datos ficticios.

Los cambios se guardan en el almacenamiento local del navegador cuando este está disponible. No se sincronizan entre dispositivos.

**No es un despliegue real ni un sistema seguro de producción.** La autenticación y los datos son únicamente demostrativos.

## Descarga y ejecución en laptop Windows

1. Descarga el archivo único: [demo.html](https://raw.githubusercontent.com/charliebeat03/AquaSantiago/main/demo.html). En la página de GitHub Raw puedes usar **Guardar como**.
2. Si descargaste el repositorio completo, extrae el ZIP y abre la carpeta.
3. Haz doble clic en `demo.html`. Si Windows pregunta con qué aplicación abrirlo, selecciona Google Chrome.
4. Comprueba que aparecen las seis secciones: Inicio, Mi zona, Avisos, Asistente, Reportar y Administración.
5. Pulsa «Consultar mi zona». Debe cambiar a la sección Mi zona.
6. No necesitas abrir una terminal ni instalar nada.

Si la página muestra código en vez de la interfaz, revisa que el archivo termine en `.html` y no en `.html.txt`. Si el navegador muestra una versión antigua, cierra la pestaña y vuelve a abrir el archivo descargado más reciente.

## Uso en teléfono Android

1. Descarga `demo.html` desde el enlace anterior.
2. Abre la carpeta Descargas con el administrador de archivos.
3. Toca el archivo y elige Chrome o un navegador moderno.
4. Si Android no permite abrirlo directamente, usa el repositorio desde el navegador y abre la demo alojada en GitHub Pages si el proyecto tiene Pages habilitado; como alternativa inmediata, transfiere el archivo a la laptop.

El archivo no requiere instalación. La compatibilidad de apertura de archivos HTML locales depende del administrador de archivos y de la versión de Android. La experiencia de grabación más fiable es en laptop.

## Credenciales de demostración

- Usuario: `admin@aquasantiago.demo`
- Contraseña: `AquaDemo2026!`

Estas credenciales solo abren el panel local del demo. No sirven para la API real.

## Recorrido recomendado para grabar (2–3 minutos)

1. **Inicio:** presenta el problema y el resumen.
2. **Mi zona:** selecciona Vista Alegre o Centro y muestra estado, horario y certeza.
3. **Asistente:** pregunta «¿Qué ocurre en Centro?» y aclara que responde mediante reglas locales.
4. **Reportar:** envía «Se observa una posible fuga en la esquina» para una zona.
5. **Administración:** inicia sesión y localiza el reporte recién creado.
6. **Revisión:** marca el reporte «En revisión» y luego «Aceptado».
7. **Publicación:** crea un aviso o incidencia de ejemplo.
8. **Vista pública:** vuelve a Avisos y demuestra que la publicación aparece.
9. **Cierre:** explica que los cambios se guardan localmente y no se transmiten a una institución.

## Preparación antes de grabar

- Abre la demo y recorre cada sección antes de iniciar la grabación.
- Restablece los datos desde Administración si hiciste pruebas previas.
- Mantén el zoom del navegador entre 90 % y 100 %.
- Maximiza Chrome y cierra notificaciones personales y pestañas innecesarias.
- Graba la ventana del navegador o la pantalla completa.
- No muestres datos personales reales.

## Guion de narración

«Este es AquaSantiago, un prototipo académico para centralizar información del abastecimiento por zonas. En la vista ciudadana seleccionamos una zona y consultamos su estado informativo. El sistema diferencia datos confirmados, estimados y pendientes. Si un residente observa una afectación, puede enviar un reporte. El reporte queda pendiente y no se publica automáticamente. Desde el panel administrativo, un operador revisa el reporte y puede actualizar su estado. También puede publicar avisos e incidencias, que pasan a mostrarse en el apartado público. Esta versión funciona de forma autónoma con datos ficticios y almacenamiento local. La API y el esquema PostgreSQL están en el repositorio como siguiente paso de integración; todavía no existe conexión oficial con Aguas Santiago ni IA generativa conectada».

## Qué demuestra y qué no

**Demuestra:** navegación entre secciones, selección de zona, envío y revisión de reportes, publicación de avisos/incidencias, registro de horario y persistencia local opcional.

**No demuestra:** despliegue real del backend, sincronización multiusuario, base de datos remota, autenticación segura, conexión institucional, datos reales, notificaciones ni RAG.

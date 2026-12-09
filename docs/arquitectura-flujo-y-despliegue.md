# AquaSantiago | Flujo de información, componentes y despliegue

## 1. Arquitectura lógica

La solución se divide en cuatro capas:

1. **Presentación:** sitio público móvil, panel del personal y canales complementarios.
2. **API y reglas de negocio:** valida solicitudes, aplica permisos, filtra publicaciones y registra auditoría.
3. **Persistencia:** PostgreSQL almacena zonas, horarios, incidencias, avisos, reportes, usuarios y auditoría. pgvector se propone para embeddings en una fase posterior.
4. **Servicios inteligentes:** recuperación de documentos y modelo de lenguaje, con acceso de solo lectura a información autorizada.

## 2. Flujo de información

### Publicación institucional
Personal autorizado → panel administrativo → API → validación y permisos → PostgreSQL → auditoría → vistas públicas por zona.

### Reporte ciudadano
Ciudadano → formulario → API → validación → reporte con estado pendiente → panel del operador → revisión y decisión → si corresponde, el operador crea una incidencia pública independiente.

**Regla:** un reporte ciudadano nunca se transforma automáticamente en un hecho confirmado.

### Consulta ciudadana
Navegador → selección de zona → API → consulta de registros publicados y vigentes → respuesta con fuente, fecha y certeza → interfaz.

### Consulta al asistente (fase futura)
Pregunta → detección de intención y zona → recuperación semántica filtrada por zona y vigencia → verificación de fuente y certeza → modelo redacta usando el contexto → respuesta con referencias o abstención.

## 3. Componentes implementados y propuestos

| Componente | Tecnología | Estado |
|---|---|---|
| Sitio ciudadano | HTML, CSS, JavaScript | Prototipo y demo local |
| Demo interactivo | JavaScript + localStorage | Implementado para exposición |
| Panel API | HTML, CSS, JavaScript | Primera versión publicada |
| API REST | Node.js 20, Express, Zod | Código publicado; integración pendiente |
| Seguridad API | JWT, bcrypt, Helmet, rate limit | Código inicial publicado; requiere pruebas |
| Base de datos | PostgreSQL | Esquema y migraciones publicados; sin instancia |
| Búsqueda vectorial | pgvector | Propuesta |
| Embeddings | multilingual-e5-small | Propuesta |
| LLM | modelo abierto cuantizado | Propuesta |
| RAG | recuperación + contexto + generación | Propuesta, no conectado |

## 4. Persistencia de datos

En producción:
- PostgreSQL será la fuente principal de verdad.
- Reportes ciudadanos se guardarán con estado, fecha y zona.
- Horarios, incidencias y avisos guardarán fuente, responsable, vigencia y certeza.
- Auditoría conservará quién realizó cada cambio y cuándo.
- Contraseñas se almacenarán mediante hash robusto, nunca en texto plano.
- Las copias de seguridad deberán ser periódicas y verificadas.
- Los vectores de documentos publicados se guardarán en pgvector, vinculados al registro original.

En el demo:
- Los cambios se guardan en localStorage del navegador.
- Los datos no se sincronizan entre dispositivos ni usuarios.
- Borrar los datos del navegador puede eliminarlos.
- No es una persistencia adecuada para producción y no sustituye PostgreSQL.

## 5. Despliegue propuesto

**Fase académica inmediata:** servir los archivos estáticos desde un hosting web o abrir `demo.html` en el navegador. El demo no necesita backend, Supabase ni credenciales externas.

**Fase piloto:** desplegar frontend estático y API Node.js en servicios compatibles; conectar PostgreSQL administrado o una instancia institucional; configurar CORS, variables de entorno, HTTPS, copias de seguridad y monitoreo. No se ha seleccionado ni contratado proveedor definitivo.

**Fase institucional:** evaluar alojamiento en infraestructura nacional o universitaria con respaldo energético, conectividad y acuerdo de intercambio de información con Aguas Santiago.

## 6. Consideraciones específicas para Cuba

- **Conectividad y costo de datos:** interfaz ligera, sin video ni bibliotecas pesadas, respuestas compactas, caché de la última consulta y carga progresiva.
- **Intermitencia y apagones:** la aplicación debe degradarse con elegancia; mostrar claramente la fecha del último dato almacenado y no presentar caché antigua como información actual. La infraestructura central requiere respaldo eléctrico y plan de recuperación.
- **Dispositivos modestos:** web responsive, sin exigir instalación ni hardware reciente.
- **Acceso desigual a Internet:** considerar puntos de consulta en instituciones, publicaciones resumidas, canales de mensajería y línea telefónica como complementos.
- **Pagos y dependencia de proveedores:** priorizar software libre, evitar servicios de pago como requisito de funcionamiento y no basar la operación en APIs que requieran tarjetas internacionales.
- **Disponibilidad de servicios externos:** disponer de modo básico sin IA; si el proveedor o modelo no está disponible, la consulta tradicional debe seguir funcionando.
- **Privacidad y seguridad:** no exponer datos de contacto ni ubicación personal innecesaria; proteger credenciales y respaldos.
- **Fuente institucional:** sin convenio o canal autorizado, los datos reales no pueden atribuirse a Aguas Santiago. El sistema se presenta como propuesta académica.
- **Alfabetización digital:** lenguaje claro, botones grandes, navegación sencilla y posibilidad de apoyo por operadores.
- **Energía del usuario:** evitar procesos largos en el teléfono y permitir que la consulta esencial consuma pocos recursos.

## 7. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Aviso desactualizado | Fecha, vigencia, fuente y alerta de antigüedad |
| Rumor presentado como oficial | Separar reportes de publicaciones verificadas |
| Caída de Internet | Caché claramente fechada y canales alternativos |
| Caída de IA | Respuesta convencional y búsqueda por zona |
| Acceso administrativo indebido | Roles, JWT, contraseñas cifradas, rate limit y auditoría |
| Pérdida de datos | Backups y pruebas de restauración |
| Falta de colaboración institucional | Etiquetar el sistema como académico y no publicar datos no autorizados |

# AquaSantiago | Preguntas probables de la defensa

## ¿Cuál es el problema exacto?
La incertidumbre y dispersión de la información sobre el abastecimiento por zonas, además de las interrupciones del servicio.

## ¿Quiénes son los actores?
Residentes, familias con necesidades especiales, pequeños negocios, personal de atención, personal técnico, gestores autorizados, ciudadanos que reportan afectaciones y administradores.

## ¿Qué aporta frente a redes sociales?
Centraliza la información por zona, conserva fecha y fuente, diferencia certeza y separa observaciones ciudadanas de publicaciones validadas. Las redes pueden seguir siendo un canal de difusión complementario.

## ¿Cómo fluye la información?
Personal autorizado publica mediante panel y API. Los reportes ciudadanos se guardan pendientes, son revisados y solo después pueden originar una incidencia pública independiente.

## ¿Qué tecnologías usa?
HTML, CSS y JavaScript en la interfaz; Node.js y Express para API; PostgreSQL para persistencia; JWT y bcrypt para autenticación; GitHub y Actions para control y comprobaciones. pgvector y modelos de IA están propuestos, no integrados.

## ¿Qué IA usarán y por qué?
PLN ligero para intención y zona; multilingual-e5-small para embeddings; pgvector para búsqueda semántica filtrada; un LLM abierto cuantizado para redactar con RAG. La elección final depende de pruebas de español, latencia y hardware.

## ¿Cómo servirán los modelos?
Preferentemente local o en infraestructura institucional con llama.cpp/Ollama. La API invoca el servicio de inferencia. Si el modelo no está disponible, la consulta tradicional sigue funcionando.

## ¿Qué es RAG?
Recuperación aumentada por generación: antes de redactar, el sistema recupera documentos autorizados y vigentes, los entrega como contexto al modelo y muestra las fuentes. Si no encuentra evidencia, se abstiene.

## ¿Dónde persisten los datos?
PostgreSQL en la arquitectura real. Los embeddings en pgvector. Los respaldos deben ser periódicos. En el demo actual los cambios se guardan solo en localStorage del navegador.

## ¿Por qué no Supabase todavía?
El prototipo no necesita una instancia remota para demostrar el flujo. PostgreSQL y sus migraciones ya están descritos en el repositorio; la conexión administrada se hará cuando se disponga de un proyecto y credenciales apropiados. No se ha reutilizado otro proyecto.

## ¿Cómo contemplan las condiciones de Cuba?
Web ligera, bajo consumo, caché con fecha, funcionamiento sin IA, software abierto, infraestructura institucional con respaldo energético y canales alternativos. Se debe considerar conectividad, apagones, dispositivos modestos, pagos internacionales y disponibilidad de proveedores.

## ¿Cuántos usuarios esperan?
No hay datos de demanda todavía. Se plantea un piloto de planificación de 50–100 usuarios activos diarios, con pruebas de carga y ampliación gradual. No es una estadística ni promesa.

## ¿Cómo se sostiene?
Colaboración institucional y universitaria, software libre, responsables de contenido, documentación, copias de seguridad y despliegue por etapas. El presupuesto debe calcularse con el proveedor y la infraestructura reales.

## ¿Cómo se divulga?
QR autorizados, centros de estudio y trabajo, redes comunitarias, mensajería por zonas y orientación del personal de atención, manteniendo alternativas para quien no usa Internet.

## ¿Qué está realmente funcionando hoy?
La demo autónoma permite simular consulta, reporte, revisión administrativa y publicación con datos ficticios y persistencia local. La API y el esquema de PostgreSQL están publicados como código, pero todavía no se han probado integrados ni desplegado. El asistente demo usa reglas, no un LLM/RAG.

## ¿Qué falta para producción?
Acuerdo con fuentes autorizadas, base de datos conectada, despliegue API, pruebas de seguridad y carga, validación con usuarios, política de datos, respaldo energético y operación institucional.

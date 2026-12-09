# AquaSantiago | Estrategia de Inteligencia Artificial

## Objetivo de la IA
Facilitar que una persona formule preguntas en lenguaje cotidiano y encuentre avisos, incidencias y horarios publicados. La IA es auxiliar, no fuente de verdad ni autoridad para publicar información.

## Tipos de modelos y por qué

### 1. PLN ligero para intención y zona
Primera etapa: reglas, normalización de texto y coincidencia aproximada con nombres y alias de zonas. Es barato, rápido, auditable y puede funcionar sin conexión.

Etapa posterior: clasificador pequeño si se reúnen ejemplos etiquetados suficientes. No se justifica entrenarlo antes de disponer de datos.

### 2. Modelo de embeddings
Se propone `multilingual-e5-small` o un modelo multilingüe abierto de tamaño reducido para convertir avisos y preguntas en vectores. La búsqueda semántica encuentra textos relacionados aunque no compartan exactamente las palabras.

### 3. Modelo generativo
Se propone evaluar un LLM abierto y cuantizado de pocos miles de millones de parámetros, por ejemplo una variante pequeña de Qwen, servido localmente con llama.cpp u Ollama. La selección final dependerá de pruebas de español, latencia, memoria y calidad en el hardware disponible.

No se propone entrenar un LLM desde cero: sería costoso y no necesario para el alcance.

## Forma de servir los modelos
- **PLN:** módulo dentro del backend o servicio ligero.
- **Embeddings:** proceso local por lotes al crear o actualizar publicaciones.
- **LLM:** servicio local separado, invocado por la API cuando exista capacidad.
- **Fallback:** si el modelo no está disponible, responder con resultados estructurados y mostrar la fuente; nunca bloquear la consulta básica.

Para un piloto con pocos usuarios, un único servidor institucional podría alojar API, PostgreSQL y un servicio de inferencia ligero, siempre que el hardware lo permita. En equipos modestos, la IA podría ejecutarse en un servidor separado o quedar desactivada.

## RAG propuesto

1. Ingerir únicamente avisos, incidencias, horarios y preguntas frecuentes publicados.
2. Normalizar el texto e incorporar metadatos: zona, fecha, vigencia, fuente y certeza.
3. Generar embeddings.
4. Guardar vectores en PostgreSQL con pgvector, junto al identificador del registro.
5. Ante una pregunta, detectar zona e intención.
6. Filtrar por zona, estado publicado y vigencia.
7. Recuperar los fragmentos más relevantes.
8. Comprobar fuente y fecha.
9. Entregar el contexto al LLM con instrucciones de no inventar.
10. Mostrar respuesta y fuentes. Si no hay evidencia suficiente, abstenerse.

### ¿Por qué PostgreSQL + pgvector?
Permite mantener datos estructurados y vectores en la misma plataforma, aplicar filtros relacionales por zona y vigencia y reducir la complejidad operativa de administrar otra base vectorial. La extensión debe habilitarse en la instancia elegida.

## Persistencia y ciclo de actualización
- Datos operativos: PostgreSQL.
- Vectores: pgvector, asociados a la publicación original.
- Modelo: archivos locales versionados, no datos de usuarios.
- Caché: respuestas públicas recientes con marca temporal.
- Auditoría: cambios de publicación y revisión.
- Reportes no revisados: excluidos del índice RAG.

Cuando una publicación cambie o expire, su vector debe actualizarse o excluirse de la recuperación.

## Seguridad y límites
El asistente tendrá acceso de solo lectura a contenido autorizado. No podrá cambiar horarios, publicar avisos ni revisar reportes. No debe recibir datos personales innecesarios. Toda respuesta debe citar la fuente y la fecha del registro recuperado.

## Evaluación
Crear un conjunto de preguntas reales anonimizadas y autorizadas. Medir:
- precisión al identificar zona e intención;
- relevancia de documentos recuperados;
- respuestas sustentadas en fuentes;
- tasa de abstención correcta;
- latencia y consumo de memoria;
- errores de alucinación.

## Estado real
El asistente de `demo.html` usa reglas sobre datos ficticios guardados localmente. No ejecuta embeddings, LLM, pgvector ni RAG. Estos elementos son una propuesta técnica para una fase posterior.

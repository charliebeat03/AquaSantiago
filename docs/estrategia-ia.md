# Estrategia de Inteligencia Artificial

## Principio
La IA se incorpora para resolver tareas concretas. La plataforma debe seguir siendo útil aunque los modelos no estén disponibles. La información operativa debe proceder de registros confiables, no de la imaginación del modelo.

## Componente 1: PLN para comprender consultas
**Objetivo:** reconocer intención y zona en preguntas como «¿Hay afectación en Vista Alegre?».

**Entradas:** texto del usuario, catálogo de zonas, alias y categorías de consulta.

**Salida:** intención detectada, zona candidata y necesidad de aclaración.

**Control:** si el nombre de la zona es ambiguo, el sistema pregunta; no adivina.

## Componente 2: asistente generativo con RAG
RAG significa generación aumentada por recuperación. Antes de redactar, el sistema busca información en una colección autorizada de avisos, horarios y preguntas frecuentes.

Flujo:
1. Recibir la pregunta.
2. Identificar intención y zona.
3. Recuperar documentos y registros pertinentes.
4. Comprobar vigencia, fuente y estado de validación.
5. Redactar una respuesta breve usando solo el contexto recuperado.
6. Mostrar fuente y fecha de actualización.
7. Abstenerse cuando no exista evidencia suficiente.

El asistente no debe inventar causas, horarios ni tiempos de reparación. Debe diferenciar información confirmada, estimada y pendiente.

## Componente 3: analítica y predicción (fase futura)
**Objetivo posible:** analizar patrones históricos de distribución o duración de incidencias.

**Datos necesarios:** registros históricos consistentes por zona, fecha, horario previsto, horario real, tipo de evento, duración, estado y variables operativas que la entidad autorice.

**Proceso de evaluación:**
- Revisar faltantes, duplicados y sesgos por zona.
- Establecer una línea base sencilla.
- Separar datos de entrenamiento y prueba respetando el orden temporal.
- Comparar modelos y medir error.
- Evaluar desempeño por zona y periodo.
- Publicar solo estimaciones con incertidumbre comprensible.
- Mantener supervisión humana.

Si los datos no alcanzan calidad o volumen suficiente, no se activa la predicción. Se muestra «sin estimación disponible».

## Métricas
- PLN: exactitud de intención y porcentaje de zonas correctamente identificadas.
- RAG: respuestas respaldadas por fuentes, tasa de abstención correcta y errores factuales.
- Predicción: MAE/RMSE para duración estimada, cobertura de intervalos y error por zona.
- Experiencia: tiempo para encontrar información, comprensión y confianza.

## Estado real de este repositorio
El asistente del prototipo actual usa respuestas demostrativas basadas en reglas. No hay proveedor de IA, embeddings, vector store, modelo entrenado ni integración externa conectada.

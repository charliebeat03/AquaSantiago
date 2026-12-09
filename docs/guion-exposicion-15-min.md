# AquaSantiago | Guion de exposición de 15 minutos

**Equipo:** Jorge Alejandro Mejías Martínez, Carlos Alejandro Arcia Miranda, Jorge Manuel Cutiño y Nelson Guillermo Fernández Roca.  
**Duración total:** 15 minutos.  
**Regla:** ajustar el orden de los tres primeros bloques según quién domine cada parte. Carlos cierra con la arquitectura, el demo y el estado real. Si Carlos no puede asistir, el integrante 3 debe leer también el cierre resumido incluido al final.

## Distribución

| Tiempo | Responsable | Contenido |
|---|---|---|
| 0:00–3:30 | Jorge Alejandro Mejías Martínez | Problema, contexto, empatía y actores |
| 3:30–7:00 | Jorge Manuel Cutiño | Definición, propuesta de valor e ideación |
| 7:00–10:30 | Nelson Guillermo Fernández Roca | Prototipo, flujo de información y componentes |
| 10:30–15:00 | Carlos Alejandro Arcia Miranda | IA, persistencia, despliegue en Cuba, sostenibilidad, escalabilidad y demo |

## Bloque 1 · Problema y actores (3:30)

**Guion sugerido**

Buenos días. Nuestro proyecto se llama AquaSantiago y aborda un problema cotidiano en Santiago de Cuba: la dificultad para conocer de forma clara y oportuna la situación del abastecimiento de agua en cada zona.

El problema no es únicamente que el servicio pueda ser irregular. También existe incertidumbre: las personas reciben información por distintas vías, como vecinos, redes sociales y llamadas, pero muchas veces no saben si un aviso corresponde a su barrio, cuándo fue publicado, quién lo emitió o si sigue vigente.

Esto afecta a residentes, familias con personas dependientes, pequeños negocios, personal de atención al usuario, trabajadores técnicos y ciudadanos que detectan averías.

Las consecuencias son pérdida de tiempo, dificultad para organizar las reservas de agua, circulación de rumores y consultas repetidas a los canales de atención.

No contamos todavía con una estadística oficial ni presentamos frases ilustrativas como entrevistas reales. Nuestro punto de partida es el análisis del problema y la necesidad de validarlo con usuarios.

**Transición:** A partir de ese problema definimos qué necesidad concreta debía resolver la propuesta.

## Bloque 2 · Definir, propuesta de valor e idear (3:30)

**Guion sugerido**

Definimos el reto de esta manera: ¿cómo facilitar a los residentes el acceso a información organizada y verificable sobre el abastecimiento de su zona, incluso con conectividad limitada?

La propuesta de valor de AquaSantiago es centralizar horarios, avisos e incidencias en una plataforma web adaptable a móviles. Cada información debe mostrar fecha, fuente y nivel de certeza.

Analizamos distintas alternativas: boletines en redes, llamadas, mensajería por zonas, aplicación móvil nativa y portal web. Elegimos el portal web como punto central porque no exige instalar una aplicación y puede utilizarse desde teléfonos y computadoras. Los otros canales pueden complementar la solución.

Un principio fundamental es separar tres estados: confirmado, estimado y pendiente. Además, los reportes ciudadanos no se publican automáticamente: primero los revisa personal autorizado.

La plataforma no controla el bombeo ni repara redes. Su objetivo es reducir la incertidumbre informativa.

**Transición:** Con esa idea pasamos a diseñar cómo se usaría y cómo circularía la información.

## Bloque 3 · Diseño, prototipo y flujo de información (3:30)

**Guion sugerido**

AquaSantiago tiene una parte pública y otra para personal autorizado.

El ciudadano abre la web, selecciona su zona y consulta el estado informativo, horarios, avisos e incidencias. Si observa una afectación, puede enviar un reporte. Ese reporte queda pendiente.

El operador entra al panel, revisa el reporte y decide si lo marca en revisión, acepta, rechaza o cierra. Si procede, crea una incidencia pública independiente. Así evitamos que un reporte no verificado se convierta en información oficial.

Los componentes se relacionan de esta forma: la interfaz envía solicitudes a una API; la API valida permisos y datos; PostgreSQL almacena la información y la auditoría; y la API devuelve al ciudadano solo publicaciones autorizadas.

El prototipo incluye una web ciudadana, un panel administrativo, una API Node.js con Express y un esquema de base de datos PostgreSQL. También tenemos un demo autónomo que simula el flujo sin depender de una base de datos desplegada.

**Transición:** Además de organizar la información, proponemos un asistente y una estrategia de operación realista para nuestro contexto.

## Bloque 4 · IA, despliegue, sostenibilidad y demostración (4:30)

**Guion sugerido**

La IA se plantea como apoyo, no como fuente de verdad. Primero usaríamos PLN ligero para reconocer la intención y la zona. Después, embeddings multilingües para recuperar avisos relacionados. Proponemos pgvector dentro de PostgreSQL para almacenar vectores junto a los datos. Finalmente, un modelo de lenguaje abierto y cuantizado podría redactar una respuesta mediante RAG, utilizando solo documentos publicados y mostrando fuente y fecha.

Para servir los modelos, proponemos ejecutarlos localmente con herramientas como llama.cpp u Ollama, o en un servidor institucional separado si el hardware no alcanza. Si la IA falla, la consulta normal debe seguir funcionando. En el demo actual el asistente usa reglas; no afirmamos que ya sea un LLM o RAG real.

En Cuba debemos considerar conectividad limitada, costo de datos, apagones, dispositivos modestos, dificultad para contratar servicios externos y acceso desigual a Internet. Por eso priorizamos una web ligera, caché con fecha visible, software abierto, infraestructura institucional y canales complementarios.

La sostenibilidad requiere colaboración institucional, responsables de actualización, soporte y copias de seguridad. Para dimensionar un piloto planteamos escenarios de 50 a 100 usuarios activos diarios, ampliables gradualmente si las mediciones lo justifican. Son escenarios de planificación, no estadísticas.

**Demostración en pantalla (60–90 segundos dentro del bloque):**
1. Abrir la demo y seleccionar una zona.
2. Enviar un reporte ciudadano.
3. Entrar a Administración con las credenciales de demo.
4. Cambiar el estado del reporte.
5. Publicar un aviso o incidencia y regresar a la vista pública.

Cerramos señalando que el prototipo demuestra el flujo de interacción, pero usa datos ficticios. El siguiente paso para un piloto real es acordar fuentes oficiales, conectar PostgreSQL, desplegar la API y validar con usuarios.

## Cierre alternativo si Carlos no asiste
El integrante 3 puede leer: «La IA se propone con PLN, embeddings, pgvector y un modelo abierto servido localmente mediante RAG, pero todavía no está conectada. En Cuba priorizamos una web ligera, caché, software libre y operación institucional. El demo usa datos ficticios y almacenamiento local. El siguiente paso es conectar una base real, desplegar la API y validar con usuarios».

## Consejos de tiempo
- No leer todas las tablas.
- Mostrar el demo solo una vez y seguir el recorrido preparado.
- No afirmar que hay conexión oficial, datos reales, IA generativa o pruebas de campo concluidas.
- Reservar el cambio de pantalla y cualquier demora dentro de los 15 minutos.

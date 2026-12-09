# AquaSantiago | Modelo de Design Thinking

**Universidad de Oriente · Facultad de Ingeniería en Telecomunicaciones, Informática y Biomédica · Curso 2026-2027**

**Integrantes:** Jorge Alejandro Mejías Martínez, Carlos Alejandro Arcia Miranda, Jorge Manuel Cutiño y Nelson Guillermo Fernández Roca.  
**Tutor:** Dr.C. Dionis López Ramos.

> **Alcance académico:** este documento organiza la propuesta y el prototipo. Las situaciones y perfiles descritos son una caracterización del problema, no resultados estadísticos ni testimonios de entrevistas. Los datos del demo son ficticios. AquaSantiago no está integrado con Aguas Santiago.

## Resumen de la propuesta

AquaSantiago es una plataforma web adaptable a teléfonos y computadoras que busca reducir la incertidumbre informativa sobre el abastecimiento de agua en Santiago de Cuba. Centraliza información por zonas: horarios publicados, avisos, incidencias y reportes ciudadanos sujetos a revisión. Cada dato debe mostrar fecha, fuente y nivel de certeza.

**Problema central:** además de las interrupciones del servicio, existe dificultad para obtener información oportuna, específica y confiable sobre qué ocurre en cada zona, cuándo se actualizó el aviso y si la información está confirmada.

**Pregunta de diseño:** ¿Cómo podríamos facilitar a los residentes de Santiago de Cuba el acceso a información organizada, comprensible y verificable sobre el abastecimiento de agua de su zona, incluso con conectividad limitada?

**Propuesta de valor:** un punto único, ligero y accesible desde el navegador que permite consultar información por zona, distinguir hechos confirmados de estimaciones y comunicar observaciones sin convertir automáticamente rumores en información oficial.

## 1. Empatizar

### Personas y actores
- Residentes y familias que necesitan organizar almacenamiento y tareas domésticas.
- Hogares con niños, adultos mayores o personas con movilidad reducida, para quienes una interrupción imprevista puede tener mayor impacto.
- Propietarios de pequeños negocios que dependen del agua para organizar su jornada.
- Personal de atención al usuario que responde consultas repetidas.
- Personal técnico y gestores autorizados que registran incidencias, horarios y avisos.
- Ciudadanos que observan salideros o afectaciones y desean reportarlos.
- Administradores responsables de cuentas, permisos y trazabilidad.

### Dolores observados en el análisis del problema
- No saber si existe información actualizada para el barrio.
- Recibir avisos generales sin zona, fuente o fecha claras.
- Confundir rumores, previsiones y comunicaciones confirmadas.
- Tener que consultar vecinos, redes y canales telefónicos por separado.
- No conocer el estado de una observación reportada.

### Necesidades
Consultar por zona; conocer fecha y fuente; diferenciar confirmado, estimado y pendiente; ver vigencia; reportar observaciones; recibir orientación clara; usar la herramienta desde dispositivos modestos y conexiones limitadas.

### Límites de evidencia
No se dispone en este trabajo de una cifra oficial de personas afectadas ni de resultados de entrevistas o pruebas de campo documentados. Las frases ilustrativas del documento de trabajo no deben presentarse como citas reales de ciudadanos.

## 2. Definir

**Enunciado del problema:** los residentes de Santiago de Cuba necesitan una forma sencilla de consultar información del abastecimiento específica de su zona porque los datos pueden estar dispersos, desactualizados o carecer de fuente y nivel de certeza visibles, lo que dificulta organizar actividades cotidianas.

**Objetivo:** diseñar y prototipar una plataforma informativa que reúna horarios, avisos, incidencias y reportes ciudadanos revisables, con transparencia sobre la procedencia y vigencia de los datos.

**Criterios de éxito propuestos:** que una persona encuentre la ficha de su zona en pocos pasos; que identifique si un dato está confirmado, estimado o pendiente; que pueda enviar un reporte; y que un operador pueda revisarlo sin publicarlo automáticamente. Estos criterios deberán medirse con pruebas de usuarios, aún pendientes.

## 3. Idear

Se consideraron boletines en redes sociales, línea telefónica, mensajería por zonas, portal web, aplicación móvil nativa, reportes ciudadanos, notificaciones y asistente virtual.

Se selecciona un **portal web adaptable** como punto central porque evita exigir instalación, puede funcionar en teléfonos modestos y permite que otros canales complementarios reutilicen la misma información. Redes, mensajería y teléfono no se eliminan: se contemplan como vías complementarias.

## 4. Prototipar

### Experiencia ciudadana
1. Abrir la web sin crear cuenta.
2. Seleccionar una zona.
3. Consultar estado informativo, horario disponible, avisos e incidencias.
4. Ver fecha, fuente y nivel de certeza.
5. Enviar un reporte ciudadano que queda pendiente de revisión.
6. Formular una pregunta al asistente demostrativo.

### Experiencia del personal autorizado
1. Acceder a un panel protegido en la arquitectura real.
2. Revisar reportes.
3. Marcar un reporte en revisión, aceptado, rechazado o cerrado.
4. Registrar horarios, incidencias y avisos.
5. Mantener trazabilidad de las operaciones.

### Principio de confianza
- **Confirmado:** revisado y publicado por una fuente autorizada.
- **Estimado:** previsión orientativa con incertidumbre visible.
- **Pendiente:** no verificado o sin información disponible.

Los reportes ciudadanos no se publican automáticamente. La ausencia de información no se sustituye por una predicción inventada.

### Estado real del prototipo a la fecha de entrega
- Interfaz ciudadana original: prototipo navegable.
- Demo autónomo `demo.html`: permite consultar zonas, enviar reportes, iniciar sesión de demostración, revisar reportes, publicar avisos e incidencias y registrar horarios. Persiste cambios en el almacenamiento local del navegador.
- Panel `admin.html`: interfaz para la API real, aún pendiente de validación integrada con PostgreSQL.
- API Node.js/Express: código fuente y rutas iniciales publicados, sin despliegue operativo.
- Esquema PostgreSQL y migraciones: publicados, sin instancia conectada.
- IA: el demo responde mediante reglas; no es un modelo generativo ni un RAG conectado.
- Datos: ficticios y locales al navegador en el demo.

## 5. Probar

La validación con usuarios reales está pendiente. Se propone probar con residentes de distintas zonas y al menos un operador simulado, sin afirmar que estas pruebas ya se realizaron.

**Tareas de prueba:**
1. Encontrar la información de una zona.
2. Explicar si el horario es confirmado o estimado.
3. Identificar la fuente y fecha.
4. Enviar un reporte.
5. Revisar el reporte desde el panel.
6. Publicar un aviso y comprobar que aparece en la vista ciudadana.

**Métricas:** porcentaje de tareas completadas, tiempo para encontrar información, errores de interpretación del nivel de certeza, claridad percibida y consumo de datos aproximado.

## Consideraciones éticas y de seguridad
No mostrar datos personales de reportes en vistas públicas; minimizar datos recogidos; proteger cuentas del personal; registrar cambios; no atribuir al sistema autoridad institucional que no posee; identificar claramente los datos simulados; y permitir que la plataforma siga ofreciendo información básica aunque el asistente IA no esté disponible.

## Resultado
AquaSantiago propone una herramienta de coordinación informativa, no un sistema que controle bombas, repare redes o garantice horarios de suministro. Su utilidad depende de la colaboración con fuentes autorizadas y de la actualización responsable de la información.

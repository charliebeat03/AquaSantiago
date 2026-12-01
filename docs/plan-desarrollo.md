# Hoja de ruta de desarrollo de AquaSantiago

## 1. Objetivo del desarrollo

Construir gradualmente una plataforma web adaptable a móviles que centralice información sobre el abastecimiento de agua por zonas, avisos, incidencias y reportes ciudadanos. La prioridad funcional es que la información sea comprensible, trazable y confiable.

AquaSantiago es un proyecto académico en desarrollo. No existe integración oficial confirmada con Aguas Santiago, ni se dispone de un suministro de datos operativos autorizado. Ninguna pantalla o dato de demostración debe interpretarse como información real.

## 2. Estado actual

- Prototipo web estático disponible en `index.html`.
- Documentación de propuesta, arquitectura, estrategia de IA y validación.
- La interfaz utiliza datos ficticios de demostración.
- No existe todavía backend conectado ni base de datos operativa.
- No existe autenticación administrativa ni panel de gestión real.
- No hay un modelo de IA conectado ni predicciones operativas.
- No se han realizado pruebas formales con usuarios.

## 3. Principios de diseño

1. **Primero la confiabilidad:** cada dato operativo futuro deberá tener fuente, fecha de actualización y responsable.
2. **Separar certeza de estimación:** confirmado, provisional/estimado y pendiente no deben confundirse.
3. **No inventar información:** si no hay un dato, la interfaz debe decir que no está disponible.
4. **Diseño móvil primero:** la consulta ciudadana debe ser ligera y usable con conexiones limitadas.
5. **Privacidad y seguridad:** los reportes ciudadanos no deben exponer públicamente datos personales.
6. **Trazabilidad:** los cambios administrativos deben quedar registrados.
7. **IA subordinada a los datos:** ningún asistente podrá convertir una ausencia de información en una respuesta afirmativa.

## 4. Fases de implementación

### Fase 1. Consolidar el prototipo web
- Revisar navegación móvil y accesibilidad.
- Separar claramente contenido demostrativo de información real.
- Añadir estados vacíos, errores y carga.
- Mejorar validación de formularios y mensajes de confirmación.
- Mantener la aplicación ligera y sin dependencias innecesarias.

**Criterio de salida:** una persona puede consultar una zona, entender un aviso y reconocer cuándo los datos son ficticios.

### Fase 2. Backend y persistencia
- Crear API REST.
- Incorporar PostgreSQL.
- Implementar entidades de zonas, horarios, incidencias, actualizaciones, avisos y reportes.
- Validar entradas en el servidor.
- Registrar cambios y autoría.
- Mantener credenciales y secretos fuera del frontend y del repositorio.

**Criterio de salida:** la interfaz puede consultar información almacenada y el backend valida las operaciones.

### Fase 3. Panel administrativo
- Autenticación de personal autorizado.
- Roles y permisos mínimos.
- Crear y actualizar horarios, avisos e incidencias.
- Registrar cambios con fecha y usuario responsable.
- Revisar reportes ciudadanos antes de convertirlos en incidencias oficiales.
- Mostrar claramente información pendiente de confirmación.

**Criterio de salida:** un administrador autorizado puede mantener la información y consultar el historial de cambios.

### Fase 4. Notificaciones y asistente informativo
- Definir canales de notificación según conectividad y viabilidad.
- Crear una base de preguntas frecuentes y documentación validada.
- Implementar búsqueda de información por zona.
- Añadir respuestas asistidas con recuperación de fuentes (RAG), solo cuando existan documentos autorizados.
- Mostrar la fuente y fecha de la información usada.

**Criterio de salida:** el asistente responde desde fuentes disponibles y se abstiene cuando no encuentra información suficiente.

### Fase 5. Analítica y posible predicción
- Recopilar datos históricos autorizados y consistentes.
- Evaluar calidad, cobertura y frecuencia de actualización.
- Construir una línea base antes de entrenar modelos.
- Separar entrenamiento y evaluación por tiempo.
- Medir errores y comunicar incertidumbre.
- No publicar predicciones por zona si los datos no alcanzan un mínimo de calidad.

**Criterio de salida:** solo se considera publicar una estimación si supera una evaluación documentada y cuenta con supervisión.

### Fase 6. Validación y despliegue
- Pruebas de usabilidad con residentes de diferentes zonas.
- Pruebas de comprensión de estados confirmados y estimados.
- Pruebas de seguridad y accesibilidad.
- Despliegue controlado y monitoreo.
- Revisión de consentimiento, privacidad y responsabilidades institucionales.

## 5. Orden de prioridades del MVP

1. Consulta pública por zona.
2. Horarios y avisos con fecha de actualización.
3. Incidencias y estados claros.
4. Panel administrativo protegido.
5. Reportes ciudadanos sujetos a revisión.
6. Asistente basado en fuentes verificadas.
7. Analítica y predicción, en una etapa posterior.

## 6. Decisiones técnicas iniciales

- Frontend: HTML, CSS y JavaScript del prototipo actual; la evolución a un framework se decidirá cuando la complejidad lo justifique.
- Backend: API REST ligera.
- Base de datos: PostgreSQL.
- Contratos de API: JSON.
- Seguridad: autenticación en servidor, autorización por rol, validación de entradas y registro de auditoría.
- Despliegue: elegir proveedor después de definir disponibilidad, costos, conectividad y administración de credenciales.

## 7. Riesgos y dependencias

- **Datos no disponibles:** sin datos autorizados no puede ofrecerse un horario real ni entrenarse una predicción fiable.
- **Ausencia de acuerdo institucional:** la plataforma debe seguir identificándose como propuesta académica.
- **Conectividad limitada:** optimizar tamaño, consultas y recursos.
- **Información desactualizada:** mostrar siempre la última actualización y el estado de verificación.
- **Reportes falsos o duplicados:** aplicar moderación y revisión administrativa.

## 8. Próximo incremento técnico

El siguiente incremento consiste en establecer el esquema relacional inicial de PostgreSQL y el contrato de la API. Después se podrá conectar el prototipo a datos de prueba controlados sin presentarlos como datos reales.

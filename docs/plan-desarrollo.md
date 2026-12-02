# Hoja de ruta de desarrollo de AquaSantiago

## 1. Objetivo
Construir una plataforma web adaptable a móviles que organice información del abastecimiento por zonas, horarios, avisos, incidencias y reportes ciudadanos. La prioridad es la confiabilidad, trazabilidad y claridad.

AquaSantiago es un proyecto académico en desarrollo. No existe integración oficial confirmada con Aguas Santiago ni una fuente de datos operativos autorizada. Ningún dato de demostración debe interpretarse como información real.

## 2. Estado verificado
- Prototipo web estático disponible en `index.html`.
- Documentación de propuesta, arquitectura, estrategia de IA y validación.
- Esquema PostgreSQL inicial y migración para cuentas administrativas.
- API REST inicial en Node.js/Express con rutas públicas y administrativas protegidas.
- Validación de entradas, autenticación JWT, contraseñas bcrypt, limitación básica de solicitudes y registro de auditoría.
- No existe base de datos remota conectada ni despliegue del backend.
- Existe una primera versión del panel administrativo visual en `admin.html`.
- No hay integración oficial, IA conectada ni predicciones.
- No se han realizado pruebas formales con usuarios.

## 3. Principios
1. Primero la confiabilidad: cada dato operativo debe tener fuente, fecha de actualización y responsable.
2. Separar certeza y estimación: confirmado, provisional/estimado y pendiente no deben confundirse.
3. No inventar información: si no hay un dato, la interfaz debe decirlo.
4. Diseño móvil primero y consultas ligeras.
5. Privacidad: los reportes no exponen datos personales en rutas públicas.
6. Trazabilidad de cambios administrativos.
7. IA subordinada a datos autorizados y verificables.

## 4. Fases

### Fase 1. Prototipo web
- Revisar navegación móvil, accesibilidad y estados vacíos.
- Separar demostración de información real.
- Mejorar validación de formularios y mensajes.

### Fase 2. API y persistencia
- Implementar API REST y PostgreSQL.
- Validar entradas en servidor.
- Separar rutas públicas y administrativas.
- Registrar autoría y cambios.

**Avance:** primera versión de la API y migraciones publicadas. La pantalla ciudadana cuenta con integración opcional preparada para consumir los endpoints públicos cuando se configure la URL de la API. Pendiente: instalar dependencias, ejecutar migraciones en una base de datos local y probar el flujo completo.

### Fase 3. Panel administrativo
- Autenticación de personal autorizado.
- Crear y actualizar horarios, avisos e incidencias.
- Revisar reportes ciudadanos.
- Consultar historial de cambios.

### Fase 4. Notificaciones y asistente
- Definir canales de notificación viables.
- Crear base de preguntas frecuentes y fuentes autorizadas.
- Implementar búsqueda/RAG con referencias y abstención ante falta de datos.

### Fase 5. Analítica y predicción
- Reunir datos históricos autorizados.
- Evaluar calidad y cobertura.
- Crear una línea base y separar evaluación por tiempo.
- Medir errores e incertidumbre antes de publicar estimaciones.

### Fase 6. Validación y despliegue
- Pruebas de usabilidad y comprensión.
- Pruebas de seguridad y accesibilidad.
- Despliegue controlado, monitoreo y revisión de privacidad.

## 5. Prioridades del MVP
1. Consulta pública por zona.
2. Horarios y avisos con fuente y fecha.
3. Incidencias con estados claros.
4. Panel administrativo protegido.
5. Reportes sujetos a revisión.
6. Asistente basado en fuentes verificadas.
7. Analítica y predicción en etapa posterior.

## 6. Riesgos y dependencias
- Sin datos autorizados no se puede ofrecer un horario real ni una predicción fiable.
- Sin acuerdo institucional, el proyecto debe identificarse como propuesta académica.
- Conectividad limitada exige optimizar tamaño y consultas.
- Información desactualizada requiere mostrar fecha y estado de verificación.
- Reportes falsos o duplicados requieren moderación y revisión.

## 7. Próximo incremento
Ejecutar y probar el backend en un entorno PostgreSQL local, añadir pruebas automatizadas y validar la integración opcional del frontend con endpoints públicos usando exclusivamente datos de desarrollo claramente identificados.

# Guion de exposición de AquaSantiago

## 1. Presentación
AquaSantiago es una propuesta de plataforma web adaptable a móviles para mejorar el acceso a información sobre el abastecimiento de agua en Santiago de Cuba.

## 2. Problema
La dificultad no se limita a la interrupción del suministro. También existe incertidumbre cuando las personas no conocen la situación de su zona, los avisos, las causas registradas o el estado de una incidencia.

## 3. Empatía y definición
Explicar los hallazgos del trabajo del equipo y el caso de Marta recogido en los documentos originales. Relacionar las necesidades de almacenamiento y organización doméstica con la necesidad de información confiable.

## 4. Ideación
Se consideraron boletines en redes, línea telefónica, mensajería por zonas y portal web. Se seleccionó el portal como punto central de consulta, sin descartar canales complementarios.

## 5. Demostración
Mostrar:
1. Inicio y avisos.
2. Consulta por zona.
3. Detalle de incidencias.
4. Asistente demostrativo.
5. Formulario de reporte.

Aclarar que los datos son ficticios.

## 6. Inteligencia Artificial
- PLN: comprender qué pregunta el usuario y qué zona menciona.
- RAG: buscar en documentos autorizados y redactar una explicación basada en ellos.
- Predicción: estudiar patrones históricos cuando existan datos suficientes.

## 7. Límites y responsabilidad
El prototipo no está conectado a Aguas Santiago, no tiene datos en tiempo real y no contiene IA real conectada ni un modelo predictivo entrenado. No se deben presentar las simulaciones como resultados reales.

## 8. Validación
Se propone probar tareas con residentes, medir éxito, tiempo, comprensión, confianza y errores. Los resultados se incorporarán después de realizar las pruebas.

## Posibles preguntas del profesor

**¿Qué problema resuelve la IA?**  
Ayuda a comprender consultas, recuperar información y analizar patrones. La información oficial sigue dependiendo de fuentes autorizadas.

**¿De dónde salen los horarios?**  
En el prototipo son ficticios. Una versión real necesitaría datos autorizados y un proceso de actualización definido con la entidad responsable.

**¿La aplicación puede saber cuándo llegará el agua?**  
No puede garantizarlo. Solo podría ofrecer una estimación si existieran datos históricos adecuados y un modelo evaluado; de lo contrario, debe indicar que no hay estimación.

**¿Qué ocurre si alguien reporta una avería falsa?**  
El reporte se almacena como pendiente y necesita revisión antes de convertirse en información pública.

**¿Por qué una web y no una aplicación móvil nativa?**  
Puede abrirse desde el navegador sin instalar una app y adaptarse a teléfonos y computadoras. Una PWA podría evaluarse más adelante.

**¿Cómo se mediría el éxito?**  
Con pruebas de tareas: encontrar la información, comprender avisos, reconocer incertidumbre y completar reportes. No se afirmará impacto sin medirlo.

**¿AquaSantiago está implementada oficialmente?**  
No. Es un proyecto académico y el prototipo no tiene integración institucional.

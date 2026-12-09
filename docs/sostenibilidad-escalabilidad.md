# AquaSantiago | Sostenibilidad, adopción y escalabilidad

## 1. Sostenibilidad

La propuesta debe evitar depender de pagos internacionales, servicios propietarios obligatorios o una infraestructura difícil de mantener.

**Estrategia:**
- Tecnologías abiertas: HTML, JavaScript, Node.js, PostgreSQL y pgvector.
- Despliegue gradual: primero web y API básica; IA y notificaciones solo cuando exista capacidad.
- Alojamiento institucional o universitario como opción de continuidad.
- Mantenimiento compartido por responsables técnicos y personal autorizado.
- Copias de seguridad, documentación y transferencia de conocimiento.
- Canales alternativos para ciudadanos sin conectividad constante.

No se presenta un presupuesto monetario definitivo porque no existe proveedor ni infraestructura acordados. Antes de producción se debe estimar costo de servidor, energía, conectividad, dominio, soporte, respaldo y mantenimiento.

## 2. Propuesta de sostenibilidad operativa
1. Buscar colaboración con la entidad responsable del servicio y la universidad.
2. Definir quién valida, publica y retira información.
3. Designar responsables de administración, soporte y seguridad.
4. Establecer política de actualización y caducidad de avisos.
5. Publicar métricas de calidad sin revelar datos personales.
6. Mantener el modo básico operativo aunque la IA esté apagada.

## 3. Adopción y divulgación
- QR en carteles comunitarios e instituciones, una vez exista autorización.
- Publicaciones en canales comunitarios y redes que ya utiliza la población.
- Mensajes cortos en grupos de mensajería con enlace a la ficha por zona.
- Demostraciones en centros de estudio, centros laborales y reuniones comunitarias.
- Coordinación con atención al usuario para que el personal pueda orientar a los residentes.
- Alternativa de consulta telefónica o boletín resumido para quienes no usan Internet.

La divulgación debe explicar que AquaSantiago es una herramienta informativa y no garantiza el suministro. No se debe usar el nombre o imagen institucional como aval sin autorización.

## 4. Estimación inicial de usuarios y crecimiento

No existe una estadística de demanda ni un estudio de usuarios que permita predecir adopción real. Para dimensionar un piloto se proponen escenarios de planificación, no pronósticos:

| Escenario | Usuarios activos diarios | Supuesto |
|---|---:|---|
| Prueba académica | 10–30 | Equipo, compañeros y usuarios invitados |
| Piloto limitado | 50–100 | Un conjunto reducido de zonas y difusión controlada |
| Expansión inicial | 100–300 | Más zonas y uso comunitario recurrente |
| Expansión amplia | 500–1 000 | Acuerdo institucional, divulgación y operación estable |

**Crecimiento:** iniciar con una zona piloto, medir concurrencia y consumo, y ampliar por grupos de zonas. No se debe prometer una tasa porcentual fija sin mediciones. Como hipótesis de planificación, se puede evaluar un crecimiento de 10–20 % mensual durante un piloto si la adopción y la capacidad operativa lo permiten; se revisará con datos reales y no constituye una predicción.

## 5. Escalabilidad técnica
- API stateless para permitir más de una instancia cuando sea necesario.
- Índices PostgreSQL por zona, fecha, estado y publicación.
- Paginación y límites de consulta.
- Caché de consultas frecuentes y contenido público.
- Procesamiento de embeddings en segundo plano.
- Servicio de IA separado para escalarlo o apagarlo sin afectar la API.
- Monitoreo de latencia, errores, uso de CPU, memoria y conexiones.
- Pruebas de carga antes de aumentar cobertura.

## 6. Indicadores
- Usuarios activos diarios y semanales.
- Consultas por zona.
- Tiempo medio para encontrar una actualización.
- Porcentaje de avisos con fuente y fecha.
- Antigüedad media de publicaciones.
- Reportes revisados y tiempo de revisión.
- Disponibilidad y tiempo de respuesta.
- Porcentaje de respuestas del asistente sustentadas en fuentes.

## 7. Riesgos de sostenibilidad
La dependencia de una sola persona, la falta de actualización institucional, los apagones, la conectividad y la pérdida de acceso a servicios externos pueden afectar continuidad. La mitigación es institucionalizar responsables, documentar procedimientos, respaldar datos, mantener canales alternativos y no hacer que la IA sea requisito para consultar información.

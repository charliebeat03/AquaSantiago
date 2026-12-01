-- Datos ficticios para desarrollo local. No representan horarios ni estados reales.
-- Ejecutar después de 001_initial_schema.sql y antes de probar la interfaz.
INSERT INTO zones (name,zone_code,district,description)
VALUES
 ('Centro','DEMO-CENTRO','Santiago de Cuba','Zona ficticia para pruebas. No representa una delimitación oficial.'),
 ('Vista Alegre','DEMO-VISTA-ALEGRE','Santiago de Cuba','Zona ficticia para pruebas. No representa una delimitación oficial.'),
 ('Micro 3','DEMO-MICRO-3','Santiago de Cuba','Zona ficticia para pruebas. No representa una delimitación oficial.'),
 ('Altamira','DEMO-ALTAMIRA','Santiago de Cuba','Zona ficticia para pruebas. No representa una delimitación oficial.'),
 ('El Caney','DEMO-EL-CANEY','Santiago de Cuba','Zona ficticia para pruebas. No representa una delimitación oficial.')
ON CONFLICT (zone_code) DO NOTHING;

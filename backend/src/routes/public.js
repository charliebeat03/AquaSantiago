const express = require("express");
const { z } = require("zod");
const db = require("../db");
const router = express.Router();

const reportSchema = z.object({
  zoneId: z.coerce.number().int().positive(),
  category: z.enum(["no_supply","low_pressure","leak","water_quality","other"]),
  description: z.string().trim().min(10).max(500),
  contactName: z.string().trim().max(120).optional().or(z.literal("")),
  contactMethod: z.string().trim().max(180).optional().or(z.literal(""))
});

router.get("/zones", async (_req,res,next) => {
  try {
    const r = await db.query("SELECT id,name,zone_code,district,description FROM zones WHERE is_active=TRUE ORDER BY name");
    res.json({data:r.rows});
  } catch(e) { next(e); }
});

router.get("/zones/:id/summary", async (req,res,next) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({error:"Identificador de zona inválido."});
  try {
    const zrow = await db.query("SELECT id,name,zone_code,district,description FROM zones WHERE id=$1 AND is_active=TRUE",[id]);
    if (!zrow.rowCount) return res.status(404).json({error:"Zona no encontrada."});
    const [s,i,n] = await Promise.all([
      db.query("SELECT id,planned_start,planned_end,status,source_name,verified_at,published_at,notes FROM schedules WHERE zone_id=$1 AND published_at IS NOT NULL AND status IN ('confirmed','estimated') ORDER BY published_at DESC LIMIT 1",[id]),
      db.query("SELECT id,title,description,category,status,certainty,started_at,estimated_resolution_at,source_name,verified_at,published_at,updated_at FROM incidents WHERE zone_id=$1 AND published_at IS NOT NULL AND status IN ('confirmed','in_progress','resolved') AND certainty IN ('verified','provisional') ORDER BY updated_at DESC LIMIT 5",[id]),
      db.query("SELECT id,title,body,severity,certainty,source_name,verified_at,published_at,expires_at FROM notices WHERE (zone_id=$1 OR zone_id IS NULL) AND status='published' AND certainty IN ('verified','provisional') AND published_at IS NOT NULL AND (expires_at IS NULL OR expires_at>NOW()) ORDER BY published_at DESC LIMIT 5",[id])
    ]);
    res.json({data:{zone:zrow.rows[0],latestSchedule:s.rows[0]||null,incidents:i.rows,notices:n.rows,
      informationNote:"Solo se muestran registros publicados. Las fechas estimadas no garantizan el restablecimiento."}});
  } catch(e) { next(e); }
});

router.get("/zones/:id/schedules", async (req,res,next) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({error:"Identificador de zona inválido."});
  try {
    const r = await db.query("SELECT id,planned_start,planned_end,status,source_name,verified_at,published_at,notes FROM schedules WHERE zone_id=$1 AND published_at IS NOT NULL AND status IN ('confirmed','estimated') ORDER BY planned_start DESC NULLS LAST LIMIT 30",[id]);
    res.json({data:r.rows});
  } catch(e) { next(e); }
});

router.get("/incidents", async (req,res,next) => {
  const id = req.query.zoneId ? Number(req.query.zoneId) : null;
  if (id !== null && (!Number.isSafeInteger(id) || id < 1)) return res.status(400).json({error:"Identificador de zona inválido."});
  try {
    const r = await db.query(`SELECT i.id,i.zone_id,z.name AS zone_name,i.title,i.description,i.category,i.status,i.certainty,
      i.started_at,i.estimated_resolution_at,i.source_name,i.verified_at,i.published_at,i.updated_at
      FROM incidents i JOIN zones z ON z.id=i.zone_id
      WHERE i.published_at IS NOT NULL AND i.status IN ('confirmed','in_progress','resolved')
      AND i.certainty IN ('verified','provisional') AND ($1::bigint IS NULL OR i.zone_id=$1)
      ORDER BY i.updated_at DESC LIMIT 50`,[id]);
    res.json({data:r.rows});
  } catch(e) { next(e); }
});

router.get("/notices", async (req,res,next) => {
  const id = req.query.zoneId ? Number(req.query.zoneId) : null;
  if (id !== null && (!Number.isSafeInteger(id) || id < 1)) return res.status(400).json({error:"Identificador de zona inválido."});
  try {
    const r = await db.query(`SELECT n.id,n.zone_id,z.name AS zone_name,n.title,n.body,n.severity,n.certainty,
      n.source_name,n.verified_at,n.published_at,n.expires_at FROM notices n LEFT JOIN zones z ON z.id=n.zone_id
      WHERE n.status='published' AND n.published_at IS NOT NULL AND (n.expires_at IS NULL OR n.expires_at>NOW())
      AND ($1::bigint IS NULL OR n.zone_id=$1 OR n.zone_id IS NULL) ORDER BY n.published_at DESC LIMIT 50`,[id]);
    res.json({data:r.rows});
  } catch(e) { next(e); }
});

router.post("/reports", async (req,res,next) => {
  const parsed = reportSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({error:"Revisa los datos del reporte.",details:parsed.error.flatten().fieldErrors});
  try {
    const d = parsed.data;
    const zone = await db.query("SELECT id FROM zones WHERE id=$1 AND is_active=TRUE",[d.zoneId]);
    if (!zone.rowCount) return res.status(400).json({error:"La zona seleccionada no está disponible."});
    const r = await db.query(`INSERT INTO citizen_reports(zone_id,category,description,contact_name,contact_method)
      VALUES($1,$2,$3,NULLIF($4,''),NULLIF($5,'')) RETURNING id,status,created_at`,
      [d.zoneId,d.category,d.description,d.contactName||"",d.contactMethod||""]);
    res.status(201).json({message:"Reporte recibido y pendiente de revisión. No constituye una incidencia confirmada.",data:r.rows[0]});
  } catch(e) { next(e); }
});
module.exports = router;

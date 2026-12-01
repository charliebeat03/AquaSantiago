const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const db = require("../db");
const { requireAuth, requireRole } = require("../middleware/auth");
const router = express.Router();

router.post("/auth/login", async (req,res,next) => {
  const parsed = z.object({email:z.string().email().max(180),password:z.string().min(1).max(200)}).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({error:"Credenciales inválidas."});
  try {
    const r = await db.query("SELECT id,email,display_name,role,password_hash,is_active FROM admin_users WHERE lower(email)=lower($1)",[parsed.data.email]);
    const u = r.rows[0];
    if (!u || !u.is_active || !(await bcrypt.compare(parsed.data.password,u.password_hash))) {
      return res.status(401).json({error:"Correo o contraseña incorrectos."});
    }
    const token = jwt.sign({sub:String(u.id),email:u.email,name:u.display_name,role:u.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||"8h"});
    res.json({token,tokenType:"Bearer",expiresIn:process.env.JWT_EXPIRES_IN||"8h",user:{id:u.id,email:u.email,displayName:u.display_name,role:u.role}});
  } catch(e) { next(e); }
});

router.use(requireAuth,requireRole("admin","editor"));

router.get("/reports", async (req,res,next) => {
  const status = req.query.status || "submitted";
  if (!["submitted","under_review","accepted","rejected","closed"].includes(status)) return res.status(400).json({error:"Estado de reporte inválido."});
  try {
    const r = await db.query("SELECT r.id,r.zone_id,z.name AS zone_name,r.category,r.description,r.contact_name,r.contact_method,r.status,r.review_note,r.created_at FROM citizen_reports r JOIN zones z ON z.id=r.zone_id WHERE r.status=$1 ORDER BY r.created_at ASC LIMIT 100",[status]);
    res.json({data:r.rows});
  } catch(e) { next(e); }
});

router.patch("/reports/:id/review", async (req,res,next) => {
  const id = Number(req.params.id);
  const parsed = z.object({status:z.enum(["under_review","accepted","rejected","closed"]),reviewNote:z.string().trim().max(1000).optional().default("")}).safeParse(req.body);
  if (!Number.isSafeInteger(id)||id<1) return res.status(400).json({error:"Identificador inválido."});
  if (!parsed.success) return res.status(400).json({error:"Datos de revisión inválidos."});
  const client = await db.getClient();
  try {
    await client.query("BEGIN");
    const r = await client.query("UPDATE citizen_reports SET status=$1,reviewed_by=$2,reviewed_at=NOW(),review_note=$3 WHERE id=$4 RETURNING id,status,reviewed_at",[parsed.data.status,req.user.sub,parsed.data.reviewNote,id]);
    if (!r.rowCount) { await client.query("ROLLBACK"); return res.status(404).json({error:"Reporte no encontrado."}); }
    await client.query("INSERT INTO audit_log(actor_id,action,entity_type,entity_id,change_summary) VALUES($1,$2,$3,$4,$5)",[req.user.sub,"review_report","citizen_report",id,JSON.stringify({status:parsed.data.status})]);
    await client.query("COMMIT");
    res.json({data:r.rows[0]});
  } catch(e) { await client.query("ROLLBACK"); next(e); }
  finally { client.release(); }
});

const incidentSchema = z.object({
  zoneId:z.number().int().positive(),title:z.string().trim().min(4).max(180),
  description:z.string().trim().min(10).max(3000),
  category:z.enum(["pipe_break","pumping","energy","maintenance","availability","other"]).default("other"),
  status:z.enum(["pending","confirmed","in_progress","resolved","cancelled"]).default("pending"),
  certainty:z.enum(["unverified","provisional","verified"]).default("unverified"),
  startedAt:z.string().datetime().nullable().optional(),
  estimatedResolutionAt:z.string().datetime().nullable().optional(),
  sourceName:z.string().trim().max(200).optional().or(z.literal("")),
  sourceReference:z.string().trim().max(1000).optional().or(z.literal("")),
  publish:z.boolean().default(false)
});

router.post("/incidents", async (req,res,next) => {
  const p = incidentSchema.safeParse(req.body);
  if (!p.success) return res.status(400).json({error:"Datos de incidencia inválidos.",details:p.error.flatten().fieldErrors});
  try {
    const d=p.data;
    const zone=await db.query("SELECT id FROM zones WHERE id=$1 AND is_active=TRUE",[d.zoneId]);
    if(!zone.rowCount) return res.status(400).json({error:"Zona no disponible."});
    const r=await db.query(`INSERT INTO incidents(zone_id,title,description,category,status,certainty,started_at,estimated_resolution_at,source_name,source_reference,verified_at,published_at,created_by,updated_by)
      VALUES($1,$2,$3,$4,$5,$6,$7,$8,NULLIF($9,''),NULLIF($10,''),CASE WHEN $6='verified' THEN NOW() ELSE NULL END,CASE WHEN $11 THEN NOW() ELSE NULL END,$12,$12)
      RETURNING id,title,status,certainty,published_at,created_at`,
      [d.zoneId,d.title,d.description,d.category,d.status,d.certainty,d.startedAt||null,d.estimatedResolutionAt||null,d.sourceName||"",d.sourceReference||"",d.publish,req.user.sub]);
    await db.query("INSERT INTO audit_log(actor_id,action,entity_type,entity_id,change_summary) VALUES($1,$2,$3,$4,$5)",[req.user.sub,"create_incident","incident",r.rows[0].id,JSON.stringify({status:d.status,certainty:d.certainty,published:d.publish})]);
    res.status(201).json({data:r.rows[0]});
  } catch(e) { next(e); }
});

router.patch("/incidents/:id", async (req,res,next) => {
  const id=Number(req.params.id);
  const schema=incidentSchema.omit({zoneId:true}).partial();
  const p=schema.safeParse(req.body);
  if(!Number.isSafeInteger(id)||id<1) return res.status(400).json({error:"Identificador inválido."});
  if(!p.success||Object.keys(req.body).length===0) return res.status(400).json({error:"No hay cambios válidos."});
  try {
    const oldResult=await db.query("SELECT * FROM incidents WHERE id=$1",[id]);
    if(!oldResult.rowCount) return res.status(404).json({error:"Incidencia no encontrada."});
    const old=oldResult.rows[0],d=p.data;
    const v={
      title:d.title??old.title,description:d.description??old.description,category:d.category??old.category,
      status:d.status??old.status,certainty:d.certainty??old.certainty,
      started:d.startedAt===undefined?old.started_at:d.startedAt,
      eta:d.estimatedResolutionAt===undefined?old.estimated_resolution_at:d.estimatedResolutionAt,
      source:d.sourceName??old.source_name,reference:d.sourceReference??old.source_reference,
      publish:d.publish??Boolean(old.published_at)
    };
    const r=await db.query(`UPDATE incidents SET title=$1,description=$2,category=$3,status=$4,certainty=$5,started_at=$6,
      estimated_resolution_at=$7,source_name=$8,source_reference=$9,
      verified_at=CASE WHEN $5='verified' THEN COALESCE(verified_at,NOW()) ELSE NULL END,
      published_at=CASE WHEN $10 THEN COALESCE(published_at,NOW()) ELSE NULL END,updated_by=$11
      WHERE id=$12 RETURNING id,title,status,certainty,published_at,updated_at`,
      [v.title,v.description,v.category,v.status,v.certainty,v.started,v.eta,v.source,v.reference,v.publish,req.user.sub,id]);
    await db.query("INSERT INTO audit_log(actor_id,action,entity_type,entity_id,change_summary) VALUES($1,$2,$3,$4,$5)",[req.user.sub,"update_incident","incident",id,JSON.stringify({fields:Object.keys(d)})]);
    res.json({data:r.rows[0]});
  } catch(e) { next(e); }
});

const noticeSchema=z.object({
  zoneId:z.number().int().positive().nullable().optional(),title:z.string().trim().min(4).max(180),
  body:z.string().trim().min(10).max(5000),severity:z.enum(["info","warning","urgent"]).default("info"),
  certainty:z.enum(["unverified","provisional","verified"]).default("unverified"),
  sourceName:z.string().trim().max(200).optional().or(z.literal("")),
  sourceReference:z.string().trim().max(1000).optional().or(z.literal("")),
  expiresAt:z.string().datetime().nullable().optional(),publish:z.boolean().default(false)
});

router.post("/notices", async (req,res,next) => {
  const p=noticeSchema.safeParse(req.body);
  if(!p.success) return res.status(400).json({error:"Datos de aviso inválidos.",details:p.error.flatten().fieldErrors});
  try {
    const d=p.data;
    if(d.zoneId!==undefined&&d.zoneId!==null){
      const zrow=await db.query("SELECT id FROM zones WHERE id=$1 AND is_active=TRUE",[d.zoneId]);
      if(!zrow.rowCount) return res.status(400).json({error:"Zona no disponible."});
    }
    const r=await db.query(`INSERT INTO notices(zone_id,title,body,severity,status,certainty,source_name,source_reference,verified_at,published_at,expires_at,created_by,updated_by)
      VALUES($1,$2,$3,$4,CASE WHEN $5 THEN 'published' ELSE 'draft' END,$6,NULLIF($7,''),NULLIF($8,''),
      CASE WHEN $6='verified' THEN NOW() ELSE NULL END,CASE WHEN $5 THEN NOW() ELSE NULL END,$9,$10,$10)
      RETURNING id,title,status,certainty,published_at,created_at`,
      [d.zoneId??null,d.title,d.body,d.severity,d.publish,d.certainty,d.sourceName||"",d.sourceReference||"",d.expiresAt||null,req.user.sub]);
    await db.query("INSERT INTO audit_log(actor_id,action,entity_type,entity_id,change_summary) VALUES($1,$2,$3,$4,$5)",[req.user.sub,"create_notice","notice",r.rows[0].id,JSON.stringify({published:d.publish,certainty:d.certainty})]);
    res.status(201).json({data:r.rows[0]});
  } catch(e) { next(e); }
});

const scheduleSchema=z.object({
  zoneId:z.number().int().positive(),
  plannedStart:z.string().datetime().nullable().optional(),
  plannedEnd:z.string().datetime().nullable().optional(),
  status:z.enum(["confirmed","estimated","pending","cancelled"]).default("pending"),
  sourceName:z.string().trim().max(200).optional().or(z.literal("")),
  sourceReference:z.string().trim().max(1000).optional().or(z.literal("")),
  notes:z.string().trim().max(2000).optional().or(z.literal("")),
  publish:z.boolean().default(false)
});

router.post("/schedules", async (req,res,next) => {
  const p=scheduleSchema.safeParse(req.body);
  if(!p.success) return res.status(400).json({error:"Datos de horario inválidos.",details:p.error.flatten().fieldErrors});
  try {
    const d=p.data;
    const zone=await db.query("SELECT id FROM zones WHERE id=$1 AND is_active=TRUE",[d.zoneId]);
    if(!zone.rowCount) return res.status(400).json({error:"Zona no disponible."});
    if(d.plannedStart&&d.plannedEnd&&new Date(d.plannedEnd)<=new Date(d.plannedStart)) return res.status(400).json({error:"La hora final debe ser posterior a la inicial."});
    const r=await db.query(`INSERT INTO schedules(zone_id,planned_start,planned_end,status,source_name,source_reference,verified_at,published_at,notes)
      VALUES($1,$2,$3,$4,NULLIF($5,''),NULLIF($6,''),CASE WHEN $4='confirmed' THEN NOW() ELSE NULL END,CASE WHEN $7 THEN NOW() ELSE NULL END,NULLIF($8,''))
      RETURNING id,zone_id,planned_start,planned_end,status,source_name,verified_at,published_at,notes,created_at`,
      [d.zoneId,d.plannedStart||null,d.plannedEnd||null,d.status,d.sourceName||"",d.sourceReference||"",d.publish,d.notes||""]);
    await db.query("INSERT INTO audit_log(actor_id,action,entity_type,entity_id,change_summary) VALUES($1,$2,$3,$4,$5)",[req.user.sub,"create_schedule","schedule",r.rows[0].id,JSON.stringify({status:d.status,published:d.publish})]);
    res.status(201).json({data:r.rows[0]});
  } catch(e) { next(e); }
});

router.patch("/schedules/:id", async (req,res,next) => {
  const id=Number(req.params.id);
  const p=scheduleSchema.omit({zoneId:true}).partial().safeParse(req.body);
  if(!Number.isSafeInteger(id)||id<1) return res.status(400).json({error:"Identificador inválido."});
  if(!p.success||Object.keys(req.body).length===0) return res.status(400).json({error:"No hay cambios válidos."});
  try {
    const found=await db.query("SELECT * FROM schedules WHERE id=$1",[id]);
    if(!found.rowCount) return res.status(404).json({error:"Horario no encontrado."});
    const old=found.rows[0],d=p.data;
    const v={
      start:d.plannedStart===undefined?old.planned_start:d.plannedStart,
      end:d.plannedEnd===undefined?old.planned_end:d.plannedEnd,
      status:d.status??old.status,source:d.sourceName??old.source_name,
      reference:d.sourceReference??old.source_reference,notes:d.notes??old.notes,
      publish:d.publish??Boolean(old.published_at)
    };
    if(v.start&&v.end&&new Date(v.end)<=new Date(v.start)) return res.status(400).json({error:"La hora final debe ser posterior a la inicial."});
    const r=await db.query(`UPDATE schedules SET planned_start=$1,planned_end=$2,status=$3,source_name=$4,source_reference=$5,
      notes=$6,verified_at=CASE WHEN $3='confirmed' THEN COALESCE(verified_at,NOW()) ELSE NULL END,
      published_at=CASE WHEN $7 THEN COALESCE(published_at,NOW()) ELSE NULL END
      WHERE id=$8 RETURNING id,zone_id,planned_start,planned_end,status,source_name,verified_at,published_at,notes,updated_at`,
      [v.start,v.end,v.status,v.source,v.reference,v.notes,v.publish,id]);
    await db.query("INSERT INTO audit_log(actor_id,action,entity_type,entity_id,change_summary) VALUES($1,$2,$3,$4,$5)",[req.user.sub,"update_schedule","schedule",id,JSON.stringify({fields:Object.keys(d)})]);
    res.json({data:r.rows[0]});
  } catch(e) { next(e); }
});

module.exports=router;

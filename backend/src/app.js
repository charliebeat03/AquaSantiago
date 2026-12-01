const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const publicRoutes = require("./routes/public");
const adminRoutes = require("./routes/admin");
const app = express();
const origins = (process.env.CORS_ORIGIN || "").split(",").map(x => x.trim()).filter(Boolean);
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin(origin, cb) {
  if (!origin || origins.includes(origin)) return cb(null, true);
  return cb(new Error("Origen no permitido por CORS."));
}, methods:["GET","POST","PATCH","OPTIONS"], allowedHeaders:["Content-Type","Authorization"] }));
app.use(express.json({ limit:"32kb" }));
app.use(rateLimit({ windowMs:900000, limit:180, standardHeaders:"draft-7", legacyHeaders:false }));
app.get("/health", (_req,res) => res.json({status:"ok",service:"AquaSantiago API",mode:"academic-development"}));
app.use("/api/v1/admin/auth/login", rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: "draft-7", legacyHeaders: false }));
app.use("/api/v1", publicRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use((_req,res) => res.status(404).json({error:"Ruta no encontrada."}));
app.use((error,_req,res,_next) => {
  if (error.message === "Origen no permitido por CORS.") return res.status(403).json({error:"Origen no permitido."});
  console.error("API error:",error.message);
  return res.status(500).json({error:"Ocurrió un error interno. Inténtalo más tarde."});
});
module.exports = app;

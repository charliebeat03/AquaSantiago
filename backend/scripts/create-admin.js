require("dotenv").config();
const readline = require("node:readline/promises");
const {stdin,stdout} = require("node:process");
const bcrypt = require("bcryptjs");
const db = require("../src/db");
async function main() {
  const rl = readline.createInterface({input:stdin,output:stdout});
  try {
    const email = (await rl.question("Correo del administrador: ")).trim().toLowerCase();
    const name = (await rl.question("Nombre visible: ")).trim();
    const password = await rl.question("Contraseña (mínimo 12 caracteres): ");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Correo no válido.");
    if (name.length < 2 || name.length > 100) throw new Error("Nombre no válido.");
    if (password.length < 12 || password.length > 200) throw new Error("La contraseña debe tener entre 12 y 200 caracteres.");
    const hash = await bcrypt.hash(password,12);
    const r = await db.query("INSERT INTO admin_users(email,display_name,password_hash,role) VALUES($1,$2,$3,'admin') ON CONFLICT(email) DO NOTHING RETURNING id",[email,name,hash]);
    console.log(r.rowCount ? "Administrador creado." : "Ese correo ya existe; no se modificó la cuenta.");
  } finally { rl.close(); await db.close(); }
}
main().catch(e => {console.error("No se pudo crear el administrador:",e.message);process.exitCode=1;});

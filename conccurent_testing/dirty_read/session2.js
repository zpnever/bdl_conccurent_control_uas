import { db } from "../db.js";

const conn = await db.getConnection();
// Tanpa READ COMMITTED
// await conn.query("SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED");
// Pakai READ COMMITTED
await conn.query("SET TRANSACTION ISOLATION LEVEL READ COMMITTED");
await conn.beginTransaction();

const [rows] = await conn.query(`
  SELECT age 
  FROM appointments 
  WHERE appointmentid = 5030230
`);

console.log("Session 2 read:", rows[0].age);

await conn.commit();
conn.release();

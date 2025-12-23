import { db } from "../db.js";

const conn = await db.getConnection();
// Tanpa READ COMMITTED
// await conn.query("SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED");
// Pakai READ COMMITTED
await conn.query("SET TRANSACTION ISOLATION LEVEL READ COMMITTED");
await conn.beginTransaction();

await conn.query(`
  UPDATE appointments 
  SET age = 10
  WHERE appointmentid = 5030230
`);

console.log("Session 1 update done (not committed)");

setTimeout(async () => {
	await conn.rollback();
	console.log("Session 1 rollback");
	conn.release();
}, 10000);

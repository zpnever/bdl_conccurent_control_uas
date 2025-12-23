import { db } from "../db.js";

const conn = await db.getConnection();
// Tambahkan ini untuk masuk ke kondisi PHANTOM READ
// await conn.query("SET TRANSACTION ISOLATION LEVEL READ COMMITTED");

// Tambahkan atau hapus kolom ini untuk terhindar dari PHANTOM READ
await conn.query("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE");
await conn.beginTransaction();

const [[r1]] = await conn.query(`
  SELECT COUNT(*) AS total
  FROM appointments 
  WHERE Age > 60;
`);
console.log("total:", r1.total);

await new Promise((r) => setTimeout(r, 7000));

const [[r2]] = await conn.query(`
  SELECT COUNT(*) AS total
  FROM appointments 
  WHERE Age > 60;
`);
console.log("total:", r2.total);

await conn.commit();
conn.release();

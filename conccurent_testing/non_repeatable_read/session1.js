import { db } from "../db.js";

const conn = await db.getConnection();
// Untuk masuk ke kondisi non_repeatable_read
// await conn.query("SET TRANSACTION ISOLATION LEVEL READ COMMITTED");

// Penerapan REAPETABLE READ
// Ini sebenernya bisa di delete saja karena engine pakai InnoDB
await conn.query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ");

await conn.beginTransaction();

const [[r1]] = await conn.query(`
  SELECT COUNT(*) AS total 
  FROM appointments 
  WHERE no_show = 1
`);
console.log("First read:", r1.total);

await new Promise((r) => setTimeout(r, 14000));

const [[r2]] = await conn.query(`
  SELECT COUNT(*) AS total 
  FROM appointments 
  WHERE no_show = 1
`);
console.log("Second read:", r2.total);

await conn.commit();
conn.release();

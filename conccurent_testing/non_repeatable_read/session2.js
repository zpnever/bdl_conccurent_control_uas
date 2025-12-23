import { db } from "../db.js";

const conn = await db.getConnection();
await conn.beginTransaction();

await conn.query(`
  UPDATE appointments 
  SET no_show = 1 
  WHERE appointmentid = 5356379
`);

await conn.commit();
conn.release();

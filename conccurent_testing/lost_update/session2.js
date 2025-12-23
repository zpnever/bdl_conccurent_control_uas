import { db } from "../db.js";

const conn = await db.getConnection();
await conn.beginTransaction();

const [[row]] = await conn.query(`
  SELECT neighbourhood 
  FROM appointments 
  WHERE appointmentid = 5139834
`);

await conn.query(`
  UPDATE appointments 
  SET neighbourhood = 'EDWARD NEW GATE' 
  WHERE appointmentid = 5139834
`);

await conn.commit();
conn.release();

import { db } from "../db.js";

const conn = await db.getConnection();
await conn.beginTransaction();

// Tanpa FOR UPDATE
// const [[row]] = await conn.query(`
//   SELECT neighbourhood
//   FROM appointments
//   WHERE AppointmentID = 5139834
// `);

// Dengan FOR UPDATE
const [[row]] = await conn.query(`
  SELECT neighbourhood 
  FROM appointments 
  WHERE AppointmentID = 5139834
  FOR UPDATE;
`);

await new Promise((r) => setTimeout(r, 5000));

await conn.query(`
  UPDATE appointments 
  SET neighbourhood = 'PORTGAS D ACE' 
  WHERE appointmentid = 5139834
`);

await conn.commit();
conn.release();

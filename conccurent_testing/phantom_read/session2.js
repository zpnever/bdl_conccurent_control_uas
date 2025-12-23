import { db } from "../db.js";

const conn = await db.getConnection();
await conn.beginTransaction();

await conn.query(`
  INSERT INTO appointments VALUES (101020, 21213, 'M', NOW(), NOW(), 100, 'WILL OF DAMN', 1, 1, 1, 0, 1, 0, 1)
`);

await conn.commit();
conn.release();

import mysql from "mysql2/promise";

export const db = await mysql.createPool({
	host: "localhost",
	user: "root",
	password: "",
	database: "bdl_medical_appointment",
	waitForConnections: true,
	connectionLimit: 10,
});

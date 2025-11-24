import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

// Create a connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // required for Neon
});

/*******************************************************************
    Database Tester - Uses Test table "users"
*******************************************************************/
// pool.query("SELECT NOW()", (err, res) => {
//   if (err) {
//     console.error("❌ Database connection failed:", err);
//   } else {
//     console.log("✅ Database connected successfully:", res.rows[0]);
//   }
// });

// pool.query("SELECT * FROM users LIMIT 1;", (err, res) => {
//   if (err) {
//     console.error("❌ Query failed:", err);
//   } else {
//     console.log("✅ Sample user record:", res.rows);
//   }
// });
/*******************************************************************/


export default pool;

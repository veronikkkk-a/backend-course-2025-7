require("dotenv").config();

const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

pool.query(`
CREATE TABLE IF NOT EXISTS inventory(
 id SERIAL PRIMARY KEY,
 name TEXT,
 description TEXT
)
`);

app.get("/", (req,res)=>{
 res.send("Server works");
});

app.post("/register", async (req,res)=>{
 const { name, description } = req.body;

 const result = await pool.query(
   "INSERT INTO inventory(name,description) VALUES($1,$2) RETURNING *",
   [name, description]
 );

 res.status(201).json(result.rows[0]);
});

app.get("/inventory", async (req,res)=>{
 const result = await pool.query("SELECT * FROM inventory ORDER BY id");
 res.json(result.rows);
});

app.listen(process.env.PORT, process.env.HOST, ()=>{
 console.log("Server started");
});
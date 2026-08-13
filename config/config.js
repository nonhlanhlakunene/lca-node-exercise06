//tool that lets your Node code talk to MySQL
import mysql from 'mysql2/promise'

// loads variables from .env into process.env
import 'dotenv/config'

export const pool = mysql.createPool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
})
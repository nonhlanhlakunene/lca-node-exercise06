import { pool } from "../config/config.js";

export const getEmployees = async () => {
  const [rows] = await pool.query ('SELECT * FROM employees')
  return rows
}


export const getEmployeeById = async (employee_id) => {
  const[rows] = await pool.query ('SELECT * FROM employees WHERE employee_id = ?', [employee_id])
  return rows
}



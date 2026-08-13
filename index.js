// E6 syntax and structure to define routes/paths and handle requests
import express from 'express'

import { getEmployeesCon } from './controller/employeesCon.js'
import { getEmployeeCon } from './controller/employeesCon.js'
const app = express()

app.use(express.json())


//Route with a path of 'employees' that:
// returns all employee in the database
app.get('/employees', getEmployeesCon )

// returns a single emloyee based on its primary key
app.get('/employees/:employee_id', getEmployeeCon)

// that inserts a new employee within the database.
// app.post('/employees', async (req, res) => {
//   const {first_name, last_name, email, phone_number, salary, department_id} = req.body
//   const[rows] = await pool.query('INSERT INTO employees (first_name, last_name, email, phone_number, salary, department_id) VALUES (?,?,?,?,?,?)', [first_name, last_name, email, phone_number, salary, department_id] )
//   res.json(rows)
// })

//  that deletes an employee based on its primary key.
app.delete('/employees/:employee_id', async (req, res) => {
  const {employee_id} = req.params
  const [rows] = await pool.query('DELETE FROM employees WHERE employee_id = ?', [employee_id] )
  res.json(rows)
})

// that removes all employees.
// app.delete('/employees', async (req, res) => {
//   const [rows] = await pool.query('DELETE FROM employees')
//   res.json(rows)
// })

//bonus: returns all employees in the department located in South Africa
app.get('/employees/south-africa', async (req, res) => {
  const [rows] = await pool.query(
    `SELECT employees.*, departments.department_name, departments.location
     FROM employees
     JOIN departments ON employees.department_id = departments.department_id
     WHERE departments.location = 'South Africa'`
  )
  res.json(rows)
})

app.listen(2012, ()=>{
  console.log('http://localhost:2012')
})


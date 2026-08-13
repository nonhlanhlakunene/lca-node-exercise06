import { getEmployees } from "../model/employeesDb.js";
import { getEmployeeById } from "../model/employeesDb.js";


export const getEmployeesCon = async (req, res) => {
    res.json({employees : await getEmployees()})
}

export const getEmployeeCon = async (req, res) => {
  const{employee_id} = req.params
  res.json({employees: await getEmployeeById(employee_id)})
}
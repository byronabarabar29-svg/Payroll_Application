import { db } from "../db.js"

export const getAllEmployees = async(req,res) =>{
    try{
        const [rows] = await db.query("SELECT * FROM employees")
        const employees = rows

        return res.status(200).json({message : "Employee Fetching Successful", data: employees})

    }catch(error){
        return res.status(404).json({message : "Error Fetching Employees" , error : error})
    }
}
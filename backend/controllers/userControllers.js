import { db } from "../db.js"
import bcrypt from 'bcrypt'
// export const getUser = (req, res) =>{
//     return res.status(200).json({message : "Success" , data : JSON.stringify(sampleObject)})
// }


export const addUser = async(req,res) =>{
    const {username,password} = req.body

    try{
        const hashedPassword = await bcrypt.hash(password,10)
        const [result] = await db.query(
            "INSERT INTO users (username,password) VALUES (?,?)",
            [
                username,
                hashedPassword
            ]
        ) 
        return res.status(200).json({message : `User ${username} successfully registered`, data : result})
    }catch(error){
        console.log(error)
        return res.status(500).json({message : "Failed to reg"})

    }
}
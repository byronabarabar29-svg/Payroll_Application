import express from 'express'
import { getAllEmployees } from '../controllers/employeeController.js'

export const employeeRouter = express.Router()

employeeRouter.get('/', getAllEmployees)
import express from 'express'
import { addUser } from '../controllers/userControllers.js'

export const userRoutes = express.Router()

// userRoutes.get('/', getUser)
userRoutes.post('/', addUser)
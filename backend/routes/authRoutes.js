import express from 'express'
import { login, logout, refresh } from '../controllers/authController.js'


export const authRoutes = express.Router()

authRoutes.post('/',login)

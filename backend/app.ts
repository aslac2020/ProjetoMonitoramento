import express from 'express'

import schoolsRoutes from './modules/schools/schools.routes'
import authRoutes from './modules/auth/auth.routes'

import driversRoutes from './modules/drivers/drivers.routes'
import parentsRoutes from './modules/parents/parents.routes'
import vansRoutes from './modules/vans/vans.routes'
import studentsRoutes from './modules/students/students.routes'
import { contextMiddleware } from './core/middlewares/context.middleware'
const app = express()

app.use(express.json())

/*
ROTAS PÚBLICAS
*/

app.use('/auth', authRoutes)
app.use('/schools', schoolsRoutes)

/*
listar vans para pais escolherem
*/

import { VansController } from './modules/vans/vans.controller'
const vansController = new VansController()

app.get('/vans/public', vansController.listPublic)

/*
ROTAS PROTEGIDAS
*/

app.use(contextMiddleware)

app.use('/drivers', driversRoutes)
app.use('/parents', parentsRoutes)
app.use('/vans', vansRoutes)
app.use('/students', studentsRoutes)

/*
HEALTH
*/

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

export default app
import { Router } from 'express'
import { VansController } from './vans.controller'

const router = Router()
const controller = new VansController()

router.post('/', controller.create)

export default router
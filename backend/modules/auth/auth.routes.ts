import { Router } from 'express'
import { AuthController } from './auth.controller'

const router = Router()
const controller = new AuthController()

router.post('/register/driver', controller.registerDriver.bind(controller))
router.post('/register/parent', controller.registerParent.bind(controller))
router.post('/login', controller.login.bind(controller))

export default router
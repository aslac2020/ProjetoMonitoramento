import { Router } from 'express'
import { DriversController } from './drivers.controller'
import { requireRole } from '../../core/middlewares/role.middleware'

const router = Router()
const controller = new DriversController()

router.get(
  '/me',
  requireRole('driver'),
  controller.me.bind(controller)
)

router.get(
  '/students',
  requireRole('driver'),
  controller.myStudents.bind(controller)
)

export default router
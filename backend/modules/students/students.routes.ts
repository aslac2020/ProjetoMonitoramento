import { Router } from 'express'
import { StudentsController } from './students.controller'
import { requireRole } from '../../core/middlewares/role.middleware'

const router = Router()
const controller = new StudentsController()

router.post(
  '/',
  requireRole('parent'),
  controller.create.bind(controller)
)

router.get(
  '/my-children',
  requireRole('parent'),
  controller.myChildren.bind(controller)
)

export default router
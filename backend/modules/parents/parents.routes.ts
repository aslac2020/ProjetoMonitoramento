import { Router } from 'express'
import { requireRole } from '../../core/middlewares/role.middleware'
import { ParentsController } from './parents.controller'

const router = Router()
const controller = new ParentsController()

// Perfil do pai
router.get(
  '/me',
  requireRole('parent'),
  controller.me.bind(controller)
)

// Criar aluno
router.post(
  '/students',
  requireRole('parent'),
  controller.createStudent.bind(controller)
)

// Listar alunos do pai
router.get(
  '/students',
  requireRole('parent'),
  controller.listStudents.bind(controller)
)



export default router
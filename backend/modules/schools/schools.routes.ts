import { Router } from 'express'
import { SchoolsController } from './schools.controller'


const router = Router()
const controller = new SchoolsController()

router.get('/', controller.getSchools)

export default router
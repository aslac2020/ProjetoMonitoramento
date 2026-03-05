import { Request, Response } from 'express'
import { StudentsService } from './students.service'

export class StudentsController {

  private service = new StudentsService()

  async create(req: Request, res: Response) {
    try {

      const student = req.body
      const parentId = req.context.userId

      console.log('Criando estudante:', student, 'para o pai:', parentId)

      const data = await this.service.createStudent(
       student, parentId as string
      )

      return res.status(201).json(data)

    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  async myChildren(req: Request, res: Response) {
    try {

      const parentId = req.context.userId

      const data = await this.service.listMyChildren(parentId as string)

      return res.json(data)

    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

}
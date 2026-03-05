import { Request, Response } from 'express'
import { SchoolsService } from './schools.service'

  const service = new SchoolsService()

export class SchoolsController {


  async getSchools(req: Request, res: Response) {
    console.log('Listando escolas', req.context)
    try {
      const data = await service.getSchools()
      return res.json(data)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }


}
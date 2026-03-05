import { Request, Response } from 'express'
import { VansService } from './vans.service'

const service = new VansService()

export class VansController {

  async create(req: Request, res: Response) {

    try {

      const driverId = req.context!.userId

      const data = await service.createVan(driverId as string, req.body)

      return res.json(data)

    } catch (error: any) {

      return res.status(400).json({ error: error.message })

    }

  }

  async listPublic(req: Request, res: Response) {

    try {

      const data = await service.listPublic()

      return res.json(data)

    } catch (error: any) {

      return res.status(400).json({ error: error.message })

    }

  }

}
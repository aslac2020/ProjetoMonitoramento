import { Request, Response } from 'express'
import { DriversService } from './drivers.service'

export class DriversController {

  private service = new DriversService()

  async me(req: Request, res: Response) {

    try {

      const driverId = req.context.userId

      const data = await this.service.getDriver(driverId as string)

      return res.json(data)

    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  async myStudents(req: Request, res: Response) {

    try {

      const driverId = req.context.userId

      const data = await this.service.getMyStudents(driverId as string)

      return res.json(data)

    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

}
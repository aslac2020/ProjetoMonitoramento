import { Request, Response } from 'express'
import { AuthService } from './auth.service'

const service = new AuthService()

export class AuthController {

  async registerDriver(req: Request, res: Response) {
    try {
      const result = await service.registerDriver(req.body)
      return res.status(201).json(result)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  async registerParent(req: Request, res: Response) {
    try {
      const result = await service.registerParent(req.body)
      return res.status(201).json(result)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body
      const result = await service.login(email, password)
      return res.json(result)
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }
}
import { Request, Response, NextFunction } from 'express'

export function requireRole(role: 'driver' | 'parent') {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.context) {
      return res.status(401).json({ error: 'Unauthorized' })
    }

    if (req.context.role !== role) {
      return res.status(403).json({ error: 'Forbidden' })
    }

    next()
  }
}
declare namespace Express {
    export interface Request {
      context: {
        userId?: string
        role: 'driver' | 'parent'
        driverId?: string
      }
    }
  }
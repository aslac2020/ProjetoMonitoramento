import { Request, Response } from 'express'
import { supabase } from '../../infrastructure/database/supabaseClient'

export class ParentsController {
  
  async me(req: Request, res: Response) {
    try {
      const { userId } = req.context!

      const { data, error } = await supabase
        .from('parents')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) {
        return res.status(400).json({ error: error.message })
      }

      return res.json(data)
    } catch {
      return res.status(500).json({ error: 'Internal error' })
    }
  }

  async createStudent(req: Request, res: Response) {
    try {
      const { userId, driverId } = req.context!
      const { name, school_id } = req.body

      const { data, error } = await supabase
        .from('students')
        .insert({
          name,
          school_id,
          parent_id: userId,
          driver_id: driverId
        })
        .select()
        .single()

      if (error) {
        return res.status(400).json({ error: error.message })
      }

      return res.status(201).json(data)
    } catch {
      return res.status(500).json({ error: 'Internal error' })
    }
  }

  async listStudents(req: Request, res: Response) {
    try {
      const { userId } = req.context!

      const { data, error } = await supabase
        .from('students')
        .select(`
          *,
          schools (
            id,
            name,
            neighborhood
          )
        `)
        .eq('parent_id', userId)

      if (error) {
        return res.status(400).json({ error: error.message })
      }

      return res.json(data)
    } catch {
      return res.status(500).json({ error: 'Internal error' })
    }
  }


}
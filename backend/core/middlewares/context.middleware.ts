import { Request, Response, NextFunction } from 'express'
import { supabase } from '../../infrastructure/database/supabaseClient'

export async function contextMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {

    // 🔓 Rotas públicas
    if (
      req.path.startsWith('/auth') ||
      req.path.startsWith('/schools') ||
      req.path.startsWith('/vans/public')
    ) {
      return next()
    }

    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Token missing' })
    }

    const token = authHeader.split(' ')[1]

    // validar token
    const { data, error } = await supabase.auth.getUser(token)

    if (error || !data.user) {
      return res.status(401).json({ error: 'Invalid token' })
    }

    const userId = data.user.id

    console.log('USER ID DO TOKEN:', userId)

    // buscar role
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single()

    console.log('PROFILE ENCONTRADO:', profile)

    if (profileError || !profile) {
      return res.status(403).json({ error: 'Profile not found' })
    }

    req.context = {
      userId,
      role: profile.role
    }

    next()

  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
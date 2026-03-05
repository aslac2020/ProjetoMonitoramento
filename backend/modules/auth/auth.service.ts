import { supabaseAdmin } from '../../infrastructure/database/supabaseClient'
import { supabase } from '../../infrastructure/database/supabaseClient'

interface RegisterDTO {
  name: string
  email: string
  password: string
  phone: string
}

export class AuthService {

  async registerDriver(data: RegisterDTO) {
  const { data: userData, error } =
    await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true
    })

  if (error) throw new Error(error.message)

  const userId = userData.user.id

  const { error: profileError } = await supabaseAdmin
    .from('profiles')
    .insert({
      id: userId,
      role: 'driver'
    })

  if (profileError) {
    console.error('PROFILE ERROR:', profileError)
    throw new Error(profileError.message)
  }

  const { error: driverError } = await supabaseAdmin
    .from('drivers')
    .insert({
      id: userId,
      name: data.name,
      phone: data.phone
    })

  if (driverError) {
    console.error('DRIVER ERROR:', driverError)
    throw new Error(driverError.message)
  }

  return this.login(data.email, data.password)
}

  async registerParent(data: RegisterDTO) {
    const { data: userData, error } =
      await supabaseAdmin.auth.admin.createUser({
        email: data.email,
        password: data.password,
        email_confirm: true
      })

    if (error) throw new Error(error.message)

    const userId = userData.user.id

    await supabaseAdmin.from('profiles').insert({
      id: userId,
      role: 'parent'
    })

    await supabaseAdmin.from('parents').insert({
      id: userId,
      name: data.name,
      phone: data.phone
    })

    return this.login(data.email, data.password)
  }

  async login(email: string, password: string) {
    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password
      })

    if (error) throw new Error(error.message)

    return data
  }
}
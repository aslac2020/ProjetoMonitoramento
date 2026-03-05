import { supabase } from '../../infrastructure/database/supabaseClient'

export class ParentsService {
  async createParent(driverId: string, data: {
    name: string
    email: string
    password: string
    phone?: string
  }) {
    const { data: authData, error: authError } =
      await supabase.auth.signUp({
        email: data.email,
        password: data.password
      })

    if (authError) throw new Error(authError.message)

    const userId = authData.user?.id
    if (!userId) throw new Error('User not created')

    // Criar profile
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: userId,
        name: data.name,
        phone: data.phone,
        role: 'parent'
      })

    if (profileError) throw new Error(profileError.message)

    // Criar parent
    const { error: parentError } = await supabase
      .from('parents')
      .insert({
        id: userId,
        name: data.name,
        phone: data.phone,
        email: data.email,
        driver_id: driverId
      })

    if (parentError) throw new Error(parentError.message)

    return { success: true }
  }
}
import { supabase } from '../../infrastructure/database/supabaseClient'

export class VansService {

  async createVan(driverId: string, data: any) {

    const { data: van, error } = await supabase
      .from('vans')
      .insert({
        driver_id: driverId,
        model: data.model,
        plate: data.plate,
        capacity: data.capacity
      })
      .select()
      .single()

    if (error) throw new Error(error.message)

    return van
  }

  async listPublic() {

    const { data, error } = await supabase
      .from('vans')
      .select(`
        id,
        model,
        plate,
        capacity,
        drivers(
        id,
        name,
        phone
        )
      `)
    if (error) throw new Error(error.message)

    return data
  }

}
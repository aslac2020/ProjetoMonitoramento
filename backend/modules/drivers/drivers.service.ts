import { supabase } from '../../infrastructure/database/supabaseClient'

export class DriversService {

  async getDriver(driverId: string) {

    const { data, error } = await supabase
      .from('drivers')
      .select('*')
      .eq('id', driverId)
      .single()

    if (error) throw new Error(error.message)

    return data
  }


  async getMyStudents(driverId: string) {
    const { data, error } = await supabase
      .from('students')
      .select(`
        id,
        name,
        shift,
        schools (
          id,
          name,
          address
        ),
        vans!inner(
        id,
        plate,
        model,
        driver_id
        )
      `)
      .eq('vans.driver_id', driverId)
      .order('name')

    if (error) throw new Error(error.message)

    return data
  }


  

}
import { supabase } from '../../infrastructure/database/supabaseClient'


export class SchoolsService {

  async getSchools() {
    const { data, error } = await supabase
      .from('schools')
      .select('*')
      .order('name', { ascending: true })


    if (error) {
      throw new Error(error.message)
    } 

  return data;
}

}
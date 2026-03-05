import { supabase } from '../../infrastructure/database/supabaseClient'

export class StudentsService {

 async createStudent(student: any, parentId: string) {

  const { data, error } = await supabase
    .from('students')
    .insert({
      name: student.name,
      school_id: student.school_id,
      shift: student.shift,
      van_id: student.van_id,
      parent_id: parentId
    })
    .select()
    .single()

  if (error) throw new Error(error.message)

  return data
}


  async listMyChildren(parentId: string) {

    const { data, error } = await supabase
      .from('students')
      .select(`
        id,
        name,
        shift,
        schools(name),
        vans(model, plate)
      `)
      .eq('parent_id', parentId)

    if (error) throw new Error(error.message)

    return data
  }

}
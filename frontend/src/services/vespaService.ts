import { getSupabase } from './supabase';
import { Student, StudentStatus, School, Profile } from '../types/vespa';

export const vespaService = {
  // Schools
  async getSchools(): Promise<School[]> {
    const { data, error } = await getSupabase()
      .from('schools')
      .select('*')
      .order('name');
    if (error) throw error;
    return data || [];
  },

  // Drivers
  async getDrivers(): Promise<Profile[]> {
    const { data, error } = await getSupabase()
      .from('profiles')
      .select('*')
      .eq('role', 'driver')
      .order('name');
    if (error) throw error;
    return data || [];
  },

  // Students
  async getMyStudents(parentId: string): Promise<Student[]> {
    const { data, error } = await getSupabase()
      .from('students')
      .select(`
        *,
        school:schools(*),
        driver:profiles(*)
      `)
      .eq('parent_id', parentId);
    if (error) throw error;
    return data || [];
  },

  async getDriverStudents(driverId: string): Promise<Student[]> {
    const { data, error } = await getSupabase()
      .from('students')
      .select(`
        *,
        school:schools(*),
        parent:profiles(*)
      `)
      .eq('driver_id', driverId);
    if (error) throw error;
    return data || [];
  },

  async createStudent(student: Omit<Student, 'id' | 'status'>): Promise<Student> {
    const { data, error } = await getSupabase()
      .from('students')
      .insert([{ ...student, status: 'pendente' }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async updateStudentStatus(studentId: string, status: StudentStatus): Promise<void> {
    const { error } = await getSupabase()
      .from('students')
      .update({ status })
      .eq('id', studentId);
    if (error) throw error;
  },

  // Locations
  async getDriverLocation(driverId: string) {
    const { data, error } = await getSupabase()
      .from('locations')
      .select('*')
      .eq('driver_id', driverId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  }
};

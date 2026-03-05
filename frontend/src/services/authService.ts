import { getSupabase } from './supabase';
import { Profile, Role } from '../types/vespa';

export const authService = {
  async signUp(email: string, password: string, name: string, role: Role, extra?: { phone?: string, license_plate?: string }) {
    const { data: authData, error: authError } = await getSupabase().auth.signUp({
      email,
      password,
    });

    if (authError) throw authError;
    if (!authData.user) throw new Error('Erro ao criar usuário');

    const { error: profileError } = await getSupabase()
      .from('profiles')
      .insert([{
        id: authData.user.id,
        name,
        role,
        ...extra
      }]);

    if (profileError) throw profileError;
    return authData.user;
  },

  async signIn(email: string, password: string) {
    const { data, error } = await getSupabase().auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data.user;
  },

  

  async signOut() {
    const { error } = await getSupabase().auth.signOut();
    if (error) throw error;
  },

  async getProfile(userId: string): Promise<Profile | null> {
    const { data, error } = await getSupabase()
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) return null;
    return data;
  },

  async getCurrentSession() {
    const { data: { session } } = await getSupabase().auth.getSession();
    return session;
  }
};

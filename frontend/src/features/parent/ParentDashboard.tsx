import React, { useState, useEffect } from 'react';
import { getSupabase } from '../../services/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { MapPin, Clock, RefreshCw, Navigation, Plus, X, Loader2, User, LogOut } from 'lucide-react';
import { VespaIcon } from '../../components/VespaIcon';
import { motion, AnimatePresence } from 'motion/react';

export default function ParentDashboard() {
  const { profile, signOut } = useAuth();
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [driverLocation, setDriverLocation] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!profile) return;
      try {
        const supabase = getSupabase();
        const { data, error } = await supabase
          .from('students')
          .select('*, school:schools(*), driver:profiles(*)')
          .eq('parent_id', profile.id);
        
        if (error) throw error;
        setStudents(data || []);
        if (data && data.length > 0) setSelectedStudent(data[0]);
      } catch (err) {
        console.error('Error fetching students:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [profile]);

  useEffect(() => {
    if (!selectedStudent?.driver_id) return;

    const supabase = getSupabase();
    const fetchLocation = async () => {
      const { data } = await supabase
        .from('locations')
        .select('*')
        .eq('driver_id', selectedStudent.driver_id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (data) setDriverLocation(data);
    };

    fetchLocation();

    const channel = supabase
      .channel(`location-${selectedStudent.driver_id}`)
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'locations',
        filter: `driver_id=eq.${selectedStudent.driver_id}`
      }, (payload) => {
        setDriverLocation(payload.new);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedStudent]);

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-vespa-yellow" /></div>;

  return (
    <div className="max-w-md mx-auto space-y-6 pb-24 px-4 pt-24">
      <header className="fixed top-0 left-0 right-0 z-50 bg-vespa-dark/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-md mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-vespa-yellow p-1.5 rounded-lg rotate-12">
              <VespaIcon className="text-vespa-black fill-vespa-black" size={18} />
            </div>
            <h1 className="font-black text-2xl tracking-tighter italic uppercase text-white">VESPA</h1>
          </div>
          <button onClick={signOut} className="p-2 text-zinc-500 hover:text-vespa-yellow transition-colors">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <div className="space-y-1">
        <h2 className="text-2xl font-black italic uppercase tracking-tighter">Olá, {profile?.name.split(' ')[0]}</h2>
        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Seus Filhos Cadastrados</p>
      </div>

      {students.length > 0 ? (
        <>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {students.map(s => (
              <button
                key={s.id}
                onClick={() => setSelectedStudent(s)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                  selectedStudent?.id === s.id 
                    ? 'bg-vespa-yellow border-vespa-yellow text-vespa-black' 
                    : 'bg-vespa-card border-white/5 text-zinc-500'
                }`}
              >
                {s.name.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="vespa-card h-64 relative overflow-hidden">
            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
              {driverLocation ? (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="relative z-10">
                  <div className="w-12 h-12 bg-vespa-yellow rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(250,204,21,0.4)] border-4 border-vespa-dark">
                    <Navigation size={20} className="text-vespa-black fill-vespa-black rotate-45" />
                  </div>
                  <div className="absolute -inset-4 bg-vespa-yellow/20 rounded-full animate-ping" />
                </motion.div>
              ) : (
                <div className="text-center opacity-30">
                  <RefreshCw className="animate-spin mx-auto mb-2" size={32} />
                  <p className="text-[10px] font-black uppercase tracking-widest">Aguardando Sinal...</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-vespa-yellow text-vespa-black p-8 rounded-[2.5rem] relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Status de {selectedStudent.name}</span>
                <span className="text-[10px] font-black uppercase tracking-widest bg-vespa-black/10 px-2 py-1 rounded-md">Tempo Real</span>
              </div>
              <div className="space-y-1">
                <h3 className="text-4xl font-black italic uppercase tracking-tighter leading-none">{selectedStudent.status}</h3>
                <p className="text-xs font-bold opacity-60">Motorista: {selectedStudent.driver?.name}</p>
              </div>
              <div className="pt-4 border-t border-vespa-black/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock size={14} />
                  <span className="text-[10px] font-bold uppercase">{selectedStudent.shift}</span>
                </div>
                <span className="text-[10px] font-bold">{selectedStudent.school?.name}</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="vespa-card p-12 text-center space-y-6">
          <User size={40} className="mx-auto text-zinc-700" />
          <p className="text-xs text-zinc-500">Nenhum filho cadastrado.</p>
        </div>
      )}
    </div>
  );
}

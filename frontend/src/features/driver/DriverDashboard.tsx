import React, { useState, useEffect, useRef } from 'react';
import { getSupabase } from '../../services/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { MapPin, Navigation, StopCircle, UserCheck, UserMinus, Loader2, LogOut } from 'lucide-react';
import { VespaIcon } from '../../components/VespaIcon';
import { motion } from 'motion/react';

export default function DriverDashboard() {
  const { profile, signOut } = useAuth();
  const [isTracking, setIsTracking] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const watchId = useRef<number | null>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      if (!profile) return;
      try {
        const supabase = getSupabase();
        const { data } = await supabase
          .from('students')
          .select('*, school:schools(*)')
          .eq('driver_id', profile.id);
        setStudents(data || []);
      } catch (err) {
        console.error('Error fetching students:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, [profile]);

  const updateStatus = async (id: string, status: string) => {
    try {
      const supabase = getSupabase();
      await supabase.from('students').update({ status }).eq('id', id);
      setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    } catch (err) {
      alert('Erro ao atualizar status');
    }
  };

  const startRoute = () => {
    if (!navigator.geolocation) return;
    setIsTracking(true);
    watchId.current = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentLocation({ latitude, longitude });
        getSupabase().from('locations').insert([{ latitude, longitude, driver_id: profile?.id }]);
      },
      () => setIsTracking(false),
      { enableHighAccuracy: true }
    );
  };

  const stopRoute = () => {
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    setIsTracking(false);
    setCurrentLocation(null);
  };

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

      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter">Olá, {profile?.name.split(' ')[0]}</h2>
          <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Placa: {profile?.license_plate}</p>
        </div>
        <div className={`px-3 py-1 rounded-full border border-white/5 flex items-center gap-2 ${isTracking ? 'bg-vespa-yellow/10' : 'bg-zinc-900'}`}>
          <div className={`w-2 h-2 rounded-full ${isTracking ? 'bg-vespa-yellow animate-pulse' : 'bg-zinc-700'}`} />
          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{isTracking ? 'GPS Ativo' : 'Offline'}</span>
        </div>
      </div>

      <div className="vespa-card p-6">
        {!isTracking ? (
          <button onClick={startRoute} className="vespa-btn-primary w-full">
            <Navigation size={18} className="fill-vespa-black" />
            Ativar GPS
          </button>
        ) : (
          <div className="flex items-center justify-between bg-zinc-900/50 p-4 rounded-2xl border border-white/5">
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-vespa-yellow" />
              <div>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Localização</p>
                <p className="text-xs font-mono text-white">{currentLocation?.latitude.toFixed(4)}, {currentLocation?.longitude.toFixed(4)}</p>
              </div>
            </div>
            <button onClick={stopRoute} className="p-3 bg-red-500/10 text-red-500 rounded-xl border border-red-500/20">
              <StopCircle size={18} />
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500">Alunos na Rota</h3>
        {students.map(s => (
          <div key={s.id} className="vespa-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white">{s.name}</h4>
                <p className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">{s.school?.name}</p>
              </div>
              <span className="status-badge">{s.status}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => updateStatus(s.id, 'embarcado')} className="p-3 bg-zinc-900 rounded-xl border border-white/5 text-[10px] font-black uppercase">Emb</button>
              <button onClick={() => updateStatus(s.id, 'faltou')} className="p-3 bg-zinc-900 rounded-xl border border-white/5 text-[10px] font-black uppercase">Falt</button>
              <button onClick={() => updateStatus(s.id, 'entregue')} className="p-3 bg-zinc-900 rounded-xl border border-white/5 text-[10px] font-black uppercase">Ent</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

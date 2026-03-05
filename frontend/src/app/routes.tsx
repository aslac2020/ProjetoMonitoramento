import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Login from '../features/auth/Login';
import Register from '../features/auth/Register';
import ParentDashboard from '../features/parent/ParentDashboard';
import DriverDashboard from '../features/driver/DriverDashboard';
import { Loader2 } from 'lucide-react';
import { VespaIcon } from '../components/VespaIcon';

export default function Routes() {
  const { user, profile, loading } = useAuth();
  const [isRegister, setIsRegister] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-vespa-dark flex flex-col items-center justify-center gap-6">
        <div className="bg-vespa-yellow p-4 rounded-2xl rotate-12 animate-bounce">
          <VespaIcon className="text-vespa-black fill-vespa-black" size={40} />
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">Carregando...</p>
      </div>
    );
  }

  if (!user) {
    return isRegister ? (
      <Register onSwitch={() => setIsRegister(false)} />
    ) : (
      <Login onSwitch={() => setIsRegister(true)} />
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-vespa-dark flex flex-col items-center justify-center p-8 text-center gap-4">
        <h2 className="text-xl font-black uppercase italic">Perfil não encontrado</h2>
        <p className="text-zinc-500 text-sm">Sua conta foi criada mas o perfil ainda não está pronto.</p>
        <button 
          onClick={() => window.location.reload()} 
          className="vespa-btn-primary"
        >
          Tentar Novamente
        </button>
      </div>
    );
  }

  if (profile.role === 'parent') {
    return <ParentDashboard />;
  }

  if (profile.role === 'driver') {
    return <DriverDashboard />;
  }

  return <div>Role desconhecida</div>;
}

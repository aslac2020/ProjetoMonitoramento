import React, { useState } from 'react';
import { getSupabase } from '../../services/supabase';
import { VespaIcon } from '../../components/VespaIcon';
import { Mail, Lock, Loader2, ArrowRight } from 'lucide-react';

export default function Login({ onSwitch }: { onSwitch: () => void }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const supabase = getSupabase();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (error: any) {
      alert(error.message || 'Erro ao entrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 px-4">
      <div className="text-center mb-12 space-y-4">
        <div className="inline-block bg-vespa-yellow p-3 rounded-2xl rotate-12 shadow-lg shadow-vespa-yellow/20 mb-4">
          <VespaIcon className="text-vespa-black fill-vespa-black" size={32} />
        </div>
        <h1 className="text-4xl font-black italic uppercase tracking-tighter">VESPA</h1>
        <p className="text-zinc-500 font-medium">Bem-vindo de volta</p>
      </div>

      <div className="vespa-card p-8 space-y-8">
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
            <input
              required
              type="email"
              placeholder="E-mail"
              className="w-full bg-zinc-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-vespa-yellow outline-none transition-all"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
            <input
              required
              type="password"
              placeholder="Senha"
              className="w-full bg-zinc-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-vespa-yellow outline-none transition-all"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="vespa-btn-primary w-full mt-4"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : (
              <>
                Entrar no Sistema
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <button
          onClick={onSwitch}
          className="w-full text-center text-xs font-bold text-zinc-500 hover:text-vespa-yellow transition-colors"
        >
          Não tem conta? Cadastre-se
        </button>
      </div>
    </div>
  );
}

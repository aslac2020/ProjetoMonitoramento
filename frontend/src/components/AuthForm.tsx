import React, { useState } from 'react';
import { authService } from '../services/authService';
import { Role } from '../types/vespa';
import { VespaIcon } from './VespaIcon';
import { Mail, Lock, User, Phone, Truck, Loader2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AuthForm({ onAuthSuccess }: { onAuthSuccess: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<Role>('parent');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    license_plate: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await authService.signIn(formData.email, formData.password);
      } else {
        await authService.signUp(
          formData.email, 
          formData.password, 
          formData.name, 
          role, 
          { 
            phone: formData.phone, 
            license_plate: role === 'driver' ? formData.license_plate : undefined 
          }
        );
      }
      onAuthSuccess();
    } catch (error: any) {
      alert(error.message || 'Erro na autenticação');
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
        <p className="text-zinc-500 font-medium">
          {isLogin ? 'Bem-vindo de volta' : 'Crie sua conta tecnológica'}
        </p>
      </div>

      <div className="vespa-card p-8 space-y-8">
        {!isLogin && (
          <div className="flex p-1 bg-zinc-900 rounded-2xl border border-white/5">
            <button
              onClick={() => setRole('parent')}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${role === 'parent' ? 'bg-vespa-yellow text-vespa-black' : 'text-zinc-500'}`}
            >
              Responsável
            </button>
            <button
              onClick={() => setRole('driver')}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${role === 'driver' ? 'bg-vespa-yellow text-vespa-black' : 'text-zinc-500'}`}
            >
              Motorista
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="wait">
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 overflow-hidden"
              >
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                  <input
                    required
                    placeholder="Nome Completo"
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-vespa-yellow outline-none transition-all"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                  <input
                    required
                    placeholder="Telefone"
                    className="w-full bg-zinc-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-vespa-yellow outline-none transition-all"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                {role === 'driver' && (
                  <div className="relative">
                    <Truck className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                    <input
                      required
                      placeholder="Placa do Veículo"
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-vespa-yellow outline-none transition-all"
                      value={formData.license_plate}
                      onChange={e => setFormData({ ...formData, license_plate: e.target.value })}
                    />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
            <input
              required
              type="email"
              placeholder="E-mail"
              className="w-full bg-zinc-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-vespa-yellow outline-none transition-all"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
            <input
              required
              type="password"
              placeholder="Senha"
              className="w-full bg-zinc-900 border border-white/5 rounded-xl py-4 pl-12 pr-4 text-sm focus:border-vespa-yellow outline-none transition-all"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            disabled={loading}
            type="submit"
            className="vespa-btn-primary w-full mt-4"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : (
              <>
                {isLogin ? 'Entrar no Sistema' : 'Criar minha conta'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="w-full text-center text-xs font-bold text-zinc-500 hover:text-vespa-yellow transition-colors"
        >
          {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça login'}
        </button>
      </div>
    </div>
  );
}

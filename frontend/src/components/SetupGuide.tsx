import React from 'react';
import { VespaIcon } from './VespaIcon';
import { AlertCircle, ExternalLink, Key } from 'lucide-react';
import { motion } from 'motion/react';

export default function SetupGuide() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="vespa-card max-w-2xl mx-auto p-10 border-vespa-yellow/20"
    >
      <div className="flex items-center gap-6 mb-10">
        <div className="bg-vespa-yellow/10 p-4 rounded-3xl text-vespa-yellow">
          <AlertCircle size={40} />
        </div>
        <div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">Configuração</h2>
          <p className="text-zinc-500 font-medium">O motor VESPA precisa de conexão.</p>
        </div>
      </div>

      <div className="space-y-8 text-zinc-400">
        <p className="font-medium leading-relaxed">
          Para ativar o rastreamento em tempo real, conecte o núcleo <span className="text-white">VESPA</span> ao seu banco de dados Supabase.
        </p>

        <div className="bg-zinc-900/50 p-8 rounded-[2rem] border border-white/5 space-y-6">
          <h3 className="font-black text-white uppercase italic tracking-widest flex items-center gap-3">
            <VespaIcon size={18} className="text-vespa-yellow fill-vespa-yellow" />
            Protocolo de Ativação:
          </h3>
          <ol className="space-y-4 text-sm font-medium">
            <li className="flex gap-4">
              <span className="text-vespa-yellow font-black">01.</span>
              <span>Acesse o <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer" className="text-white underline decoration-vespa-yellow underline-offset-4 hover:text-vespa-yellow transition-colors">Dashboard do Supabase</a>.</span>
            </li>
            <li className="flex gap-4">
              <span className="text-vespa-yellow font-black">02.</span>
              <span>Vá em <strong className="text-white">Project Settings</strong> &gt; <strong className="text-white">API</strong>.</span>
            </li>
            <li className="flex gap-4">
              <span className="text-vespa-yellow font-black">03.</span>
              <span>Copie o <strong className="text-white">Project URL</strong> e a <strong className="text-white">anon public key</strong>.</span>
            </li>
            <li className="flex gap-4">
              <span className="text-vespa-yellow font-black">04.</span>
              <span>No painel lateral do <strong className="text-white">Google AI Studio</strong>, clique em <strong className="text-white">Secrets</strong>.</span>
            </li>
            <li className="flex gap-4">
              <span className="text-vespa-yellow font-black">05.</span>
              <span>Adicione as seguintes chaves de ambiente:</span>
            </li>
          </ol>
          
          <div className="mt-6 space-y-3 font-mono text-[10px] bg-vespa-black p-5 rounded-2xl border border-white/5">
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-zinc-600 font-bold uppercase tracking-widest">VITE_SUPABASE_URL</span>
              <span className="text-vespa-yellow font-bold">sua-url.supabase.co</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-zinc-600 font-bold uppercase tracking-widest">VITE_SUPABASE_ANON_KEY</span>
              <span className="text-vespa-yellow font-bold">sua-chave-anon</span>
            </div>
          </div>
        </div>

        <div className="p-5 bg-vespa-yellow/5 rounded-2xl border border-vespa-yellow/10">
          <p className="text-xs text-vespa-yellow/80 font-bold uppercase tracking-widest leading-relaxed text-center">
            Certifique-se de habilitar o Realtime na tabela "locations"
          </p>
        </div>
      </div>
    </motion.div>
  );
}

import React from 'react';
import { AuthProvider } from '../contexts/AuthContext';
import Routes from './routes';
import SetupGuide from '../components/SetupGuide';

export default function App() {
  const hasCredentials = !!import.meta.env.VITE_SUPABASE_URL && !!import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!hasCredentials) {
    return (
      <div className="min-h-screen bg-vespa-dark text-white font-sans p-8 flex items-center justify-center">
        <SetupGuide />
      </div>
    );
  }

  return (
    <AuthProvider>
      <div className="min-h-screen bg-vespa-dark text-white font-sans selection:bg-vespa-yellow selection:text-vespa-black">
        <Routes />
      </div>
    </AuthProvider>
  );
}

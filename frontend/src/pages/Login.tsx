import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { Mail, Lock, Loader2, AlertCircle } from 'lucide-react';
import logo from '../assets/logo-loader.jpg';

export const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      });

      if (authError) {
        setError(authError.message === 'Invalid login credentials' 
          ? 'Credenciais inválidas. Verifique seu e-mail e senha.' 
          : authError.message);
      } else if (data.session) {
        navigate('/inicio');
      }
    } catch (err) {
      console.error(err);
      setError('Erro ao conectar com o servidor. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-100 dark:bg-[#061320] px-4 overflow-hidden font-sans">
      {/* Visual background accents (Gradients for the glass effect to pick up) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-blue-400/20 dark:bg-blue-600/15 blur-[120px] pointer-events-none animate-float-1" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-purple-400/20 dark:bg-purple-600/15 blur-[100px] pointer-events-none animate-float-2" />

      {/* Main Glassmorphism Card */}
      <div 
        className="relative w-full max-w-sm rounded-[2rem] p-10 z-10 backdrop-blur-2xl bg-white/60 dark:bg-slate-900/50 border border-white/80 dark:border-white/10"
        style={{
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.08), inset 0 0 0 1px rgba(255,255,255,0.4)'
        }}
      >
        <div className="flex flex-col items-center mb-8">
          {/* Centered Elegant Logo */}
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl overflow-hidden border-2 border-white mb-5 p-1.5 transition-transform duration-500 hover:scale-105">
            <img 
              src={logo} 
              alt="Logo Conventinho" 
              className="w-full h-full object-contain"
            />
          </div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.25em] uppercase text-slate-600 dark:text-slate-300 text-center mb-2">
            Sistema de Gestão
          </h2>
        </div>

        {error && (
          <div className="w-full mx-auto p-3 border border-white/60 dark:border-red-500/20 rounded-2xl bg-gradient-to-b from-red-100 to-red-50 dark:from-red-950/40 dark:to-red-900/20 flex items-start space-x-3 shadow-md mb-6 backdrop-blur-md">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 flex items-center justify-center bg-white dark:bg-red-950/50 border border-red-300 dark:border-red-800/50 rounded-full shadow-sm">
                <span className="text-red-500 dark:text-red-400">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>
            </div>
            <div className="pt-0.5">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-red-100">Falha na Autenticação</h3>
              <p className="text-gray-700 dark:text-red-200/80 text-[11px] mt-0.5 leading-snug">
                {error}
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-blue-500 transition-colors">
              <Mail className="w-4 h-4" />
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu e-mail"
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-white/40 dark:border-white/5 bg-white/50 dark:bg-black/20 text-slate-800 dark:text-slate-100 text-sm placeholder-slate-400 focus:bg-white dark:focus:bg-black/40 focus:border-blue-400 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 shadow-sm"
            />
          </div>

          <div className="relative group">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-blue-500 transition-colors">
              <Lock className="w-4 h-4" />
            </span>
            <input
              type="password"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Sua senha"
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-white/40 dark:border-white/5 bg-white/50 dark:bg-black/20 text-slate-800 dark:text-slate-100 text-sm placeholder-slate-400 focus:bg-white dark:focus:bg-black/40 focus:border-blue-400 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 shadow-sm"
            />
          </div>
          
          <div className="flex justify-end pt-1 pb-3">
            <a href="#" className="text-xs text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Esqueci a senha
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:hover:-translate-y-0 transition-all duration-300"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                <span>Autenticando...</span>
              </>
            ) : (
              <span>Acessar Conta</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
export default Login;

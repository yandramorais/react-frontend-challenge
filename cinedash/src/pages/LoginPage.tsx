import { LoginForm } from '@/features/auth/LoginForm';
import { Clapperboard } from 'lucide-react';

export const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-950 px-4">
      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-violet-800/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-3/4 left-1/3 w-64 h-64 bg-indigo-700/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-violet-700 shadow-glow mb-5">
            <Clapperboard size={26} className="text-white" />
          </div>
          <h1 className="text-4xl font-black tracking-tight">
            <span className="text-white">Cine</span>
            <span className="text-violet-400">Dash</span>
          </h1>
          <p className="text-slate-400 mt-3 text-sm">
            Descubra e organize seus filmes favoritos
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
};

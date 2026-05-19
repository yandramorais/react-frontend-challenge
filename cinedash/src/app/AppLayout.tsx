import { ReactNode } from 'react';
import { useAuthStore } from '@/features/auth/store';
import { useThemeStore } from '@/shared/hooks/useTheme';
import { Toaster } from '@/shared/ui/Toast';
import { useNavigate, useRouterState } from '@tanstack/react-router';
import { Moon, Sun, Film, LogOut, Clapperboard } from 'lucide-react';

export interface AppLayoutProps {
  children: ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const handleNavigation = (path: string) => navigate({ to: path });

  const handleLogout = () => {
    logout();
    navigate({ to: '/login' });
  };

  const navLinkCls = (path: string) =>
    `relative text-sm font-medium transition-colors duration-150 pb-0.5 ${
      currentPath === path
        ? 'text-violet-500 dark:text-violet-400'
        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
    }`;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Glassmorphism header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            {/* Logo */}
            <button
              onClick={() => handleNavigation('/dashboard')}
              className="flex items-center gap-2 group"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center shadow-glow-sm">
                <Clapperboard size={14} className="text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                <span className="text-slate-900 dark:text-white">Cine</span>
                <span className="text-violet-500">Dash</span>
              </span>
            </button>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => handleNavigation('/dashboard')} className={navLinkCls('/dashboard')}>
                Descoberta
              </button>
              <button onClick={() => handleNavigation('/watchlist')} className={navLinkCls('/watchlist')}>
                Minha Lista
              </button>
            </nav>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                title={`Mudar para tema ${theme === 'light' ? 'escuro' : 'claro'}`}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              </button>

              {user && (
                <>
                  <span className="hidden sm:block text-xs text-slate-500 dark:text-slate-500 max-w-[140px] truncate">
                    {user.email}
                  </span>
                  <button
                    onClick={handleLogout}
                    title="Sair"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <LogOut size={15} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <Toaster />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-600">
            <div className="flex items-center gap-1.5">
              <Film size={12} />
              <span>CineDash © 2026 — React, Zustand & TanStack</span>
            </div>
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-violet-500 transition-colors"
            >
              Dados por The Movie Database (TMDB)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';
import { loginSchema, type LoginFormData } from '@/shared/lib/validations';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';
import { useAuthStore } from '@/features/auth/store';
import { AlertCircle } from 'lucide-react';

export const LoginForm = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const login = useAuthStore(state => state.login);
  const authError = useAuthStore(state => state.error);
  const clearError = useAuthStore(state => state.clearError);

  const onSubmit = async (data: LoginFormData) => {
    clearError();
    await login(data);
    navigate({ to: '/dashboard' });
  };

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">
      <h2 className="text-lg font-bold text-white mb-6">Entrar na sua conta</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {authError && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/15 border border-red-500/30 text-red-400 text-sm">
            <AlertCircle size={15} className="flex-shrink-0" />
            {authError}
          </div>
        )}

        <Input
          label="Email"
          type="email"
          placeholder="seu@email.com"
          {...register('email')}
          error={errors.email?.message}
          className="bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:ring-violet-500"
        />

        <Input
          label="Senha"
          type="password"
          placeholder="••••••••"
          {...register('password')}
          error={errors.password?.message}
          className="bg-white/10 border-white/20 text-white placeholder:text-slate-500 focus:ring-violet-500"
        />

        <Button
          type="submit"
          className="w-full mt-2"
          size="lg"
          isLoading={isSubmitting}
        >
          Entrar
        </Button>

        <p className="text-xs text-slate-500 text-center pt-2">
          Demo: qualquer e-mail + senha com 6+ caracteres
        </p>
      </form>
    </div>
  );
};

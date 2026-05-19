import { useEffect } from 'react';
import { RouterProvider } from '@tanstack/react-router';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { router } from '@/app/router';
import { useAuthStore } from '@/features/auth/store';
import { initializeTheme } from '@/shared/hooks/useTheme';
import '@/app/globals.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
    },
  },
});

function AppInitializer() {
  useEffect(() => {
    initializeTheme();
    useAuthStore.getState().restoreSession();
  }, []);

  return null;
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInitializer />
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

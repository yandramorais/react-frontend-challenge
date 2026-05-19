import { RootRoute, Route, Router } from '@tanstack/react-router';
import { AppLayout } from '@/app/AppLayout';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { MovieDetailsPage } from '@/pages/MovieDetailsPage';
import { WatchlistPage } from '@/pages/WatchlistPage';
import { useAuthStore } from '@/features/auth/store';

const requireAuth = () => {
  if (!useAuthStore.getState().isAuthenticated) {
    window.location.replace('/login');
  }
};

const rootRoute = new RootRoute();

const indexRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => null,
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState();
    window.location.replace(isAuthenticated ? '/dashboard' : '/login');
  },
});

const loginRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
});

const dashboardRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => (
    <AppLayout>
      <DashboardPage />
    </AppLayout>
  ),
  beforeLoad: requireAuth,
});

const watchlistRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/watchlist',
  component: () => (
    <AppLayout>
      <WatchlistPage />
    </AppLayout>
  ),
  beforeLoad: requireAuth,
});

const movieDetailsRoute = new Route({
  getParentRoute: () => rootRoute,
  path: '/movie/$id',
  component: () => (
    <AppLayout>
      <MovieDetailsPage />
    </AppLayout>
  ),
  beforeLoad: requireAuth,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  dashboardRoute,
  watchlistRoute,
  movieDetailsRoute,
]);

export const router = new Router({
  routeTree,
  defaultPreload: 'intent',
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

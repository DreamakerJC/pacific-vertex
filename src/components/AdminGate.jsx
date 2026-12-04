import { Outlet } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';

export default function AdminGate() {
  const { user, isAuthenticated, navigateToLogin, logout } = useAuth();
  if (isAuthenticated && user?.role === 'admin') return <Outlet />;

  return (
    <section className="mx-auto min-h-[55vh] max-w-lg px-6 pt-36 text-center">
      <h1 className="text-3xl font-semibold text-white">{isAuthenticated ? 'Administrator access required' : 'Admin sign in'}</h1>
      <p className="mt-4 text-white/70">Sign in with the Base44 account that has the administrator role for Pacific Vertex.</p>
      <button type="button" onClick={isAuthenticated ? () => logout() : navigateToLogin} className="mt-6 rounded-xl bg-gold-brand px-6 py-3 font-semibold text-navy">
        {isAuthenticated ? 'Sign out to switch accounts' : 'Continue to Base44 sign in'}
      </button>
    </section>
  );
}
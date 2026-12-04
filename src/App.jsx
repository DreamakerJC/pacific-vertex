import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { I18nProvider } from '@/lib/i18n';

// Layout
import AdminGate from '@/components/AdminGate';
import AIInsights from '@/pages/AIInsights';
import SiteLayout from '@/components/SiteLayout';

// Pages
import Home from '@/pages/Home';
import About from '@/pages/About';
import Projects from '@/pages/Projects';
import ProjectDetail from '@/pages/ProjectDetail';
import CaseStudies from '@/pages/CaseStudies';
import Contact from '@/pages/Contact';
import AdminPanel from '@/pages/AdminPanel';
import Tokens from '@/pages/Tokens';
import Discounts from '@/pages/Discounts';
import AuthorizedAgent from '@/pages/AuthorizedAgent';
import AdminTokens from '@/pages/AdminTokens';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-navy">
        <div className="w-8 h-8 border-2 border-white/10 border-t-yellow-400 rounded-full animate-spin" />
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') return <UserNotRegisteredError />;
    if (authError.type === 'auth_required') { navigateToLogin(); return null; }
  }

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/tokens" element={<Tokens />} />
        <Route path="/discounts" element={<Discounts />} />
        <Route path="/authorized-agent" element={<AuthorizedAgent />} />
        <Route path="/ai-insights" element={<AIInsights />} />
        <Route element={<AdminGate />}>
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/admin/tokens" element={<AdminTokens />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClientInstance}>
          <Router>
            <AuthenticatedApp />
          </Router>
          <Toaster />
        </QueryClientProvider>
      </AuthProvider>
    </I18nProvider>
  );
}

export default App;
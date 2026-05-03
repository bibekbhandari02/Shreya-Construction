import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import PageProgress from './components/PageProgress';
import PageTransition from './components/PageTransition';
import { PageLoader } from './components/LoadingSpinner';

// Layout components (always loaded)
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy-load all pages for code splitting + faster initial load
const Home          = lazy(() => import('./pages/Home'));
const About         = lazy(() => import('./pages/About'));
const Services      = lazy(() => import('./pages/Services'));
const Projects      = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Contact       = lazy(() => import('./pages/Contact'));
const NotFound      = lazy(() => import('./pages/NotFound'));

// Admin pages
const AdminLogin    = lazy(() => import('./pages/admin/AdminLogin'));
const AdminLayout   = lazy(() => import('./components/admin/AdminLayout'));
const Dashboard     = lazy(() => import('./pages/admin/Dashboard'));
const AdminProjects = lazy(() => import('./pages/admin/AdminProjects'));
const AdminServices = lazy(() => import('./pages/admin/AdminServices'));
const AdminMessages = lazy(() => import('./pages/admin/AdminMessages'));

// Public layout wrapper
function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}

// Inner router — needs to be inside BrowserRouter to use useLocation
function AppRoutes() {
  const location = useLocation();

  return (
    <>
      {/* Scroll to top on every navigation */}
      <ScrollToTop />

      {/* Gold progress bar on route change */}
      <PageProgress />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>

          {/* ── Public Routes ──────────────────────────────────── */}
          <Route path="/" element={
            <PublicLayout>
              <PageTransition><Home /></PageTransition>
            </PublicLayout>
          } />

          <Route path="/about" element={
            <PublicLayout>
              <PageTransition><About /></PageTransition>
            </PublicLayout>
          } />

          <Route path="/services" element={
            <PublicLayout>
              <PageTransition><Services /></PageTransition>
            </PublicLayout>
          } />

          <Route path="/projects" element={
            <PublicLayout>
              <PageTransition><Projects /></PageTransition>
            </PublicLayout>
          } />

          <Route path="/projects/:id" element={
            <PublicLayout>
              <PageTransition><ProjectDetail /></PageTransition>
            </PublicLayout>
          } />

          <Route path="/contact" element={
            <PublicLayout>
              <PageTransition><Contact /></PageTransition>
            </PublicLayout>
          } />

          {/* ── Admin Routes ───────────────────────────────────── */}
          <Route path="/admin/login" element={
            <PageTransition><AdminLogin /></PageTransition>
          } />

          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
            <Route path="projects"  element={<PageTransition><AdminProjects /></PageTransition>} />
            <Route path="services"  element={<PageTransition><AdminServices /></PageTransition>} />
            <Route path="messages"  element={<PageTransition><AdminMessages /></PageTransition>} />
          </Route>

          {/* ── 404 ────────────────────────────────────────────── */}
          <Route path="*" element={
            <PublicLayout>
              <PageTransition><NotFound /></PageTransition>
            </PublicLayout>
          } />

        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              fontSize: '14px',
              maxWidth: '400px',
              fontFamily: 'Inter, sans-serif',
              borderRadius: '12px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
            },
            success: {
              iconTheme: { primary: '#d4a843', secondary: '#fff' },
              style: { borderLeft: '4px solid #d4a843' },
            },
            error: {
              style: { borderLeft: '4px solid #ef4444' },
            },
          }}
        />
        {/* Suspense wraps lazy-loaded pages — shows PageLoader while chunk loads */}
        <Suspense fallback={<PageLoader />}>
          <AppRoutes />
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

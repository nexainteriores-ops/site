import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import App from './App.tsx';
import V2 from './V2.tsx';
import V3 from './V3.tsx';
import RepaginadaPage from './pages/repaginada/RepaginadaPage.tsx';
import { AdminLayout } from './pages/admin/AdminLayout.tsx';
import { AdminDashboard } from './pages/admin/AdminDashboard.tsx';
import { AdminInbox } from './pages/admin/AdminInbox.tsx';
import { AdminCRM } from './pages/admin/AdminCRM.tsx';
import { AdminInventory } from './pages/admin/AdminInventory.tsx';
import { AdminArchitects } from './pages/admin/AdminArchitects.tsx';
import './index.css';

// Remove instant skeleton loader on any route transition
function AppLoaderRemover() {
  const location = useLocation();

  useEffect(() => {
    const loader = document.getElementById('app-loader');
    if (loader) {
      loader.style.opacity = '0';
      loader.style.pointerEvents = 'none';
      setTimeout(() => {
        loader.remove();
      }, 300);
    }
  }, [location.pathname]);

  return null;
}

// Immediate removal as soon as JS bundle executes
if (typeof document !== 'undefined') {
  const earlyLoader = document.getElementById('app-loader');
  if (earlyLoader) {
    earlyLoader.style.opacity = '0';
    earlyLoader.style.pointerEvents = 'none';
    setTimeout(() => {
      earlyLoader.remove();
    }, 300);
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AppLoaderRemover />
      <Routes>
        {/* Vitrine do E-commerce Ultra-Premium */}
        <Route path="/" element={<App />} />
        <Route path="/repaginada" element={<RepaginadaPage />} />
        <Route path="/repaginada/*" element={<RepaginadaPage />} />
        <Route path="/v2" element={<V2 />} />
        <Route path="/v3" element={<V3 />} />

        {/* NEXA SUITE: Admin Hub, Meta Inbox, CRM, PIM & Arquitetos */}
        <Route 
          path="/admin" 
          element={
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          } 
        />
        <Route 
          path="/admin/inbox" 
          element={
            <AdminLayout>
              <AdminInbox />
            </AdminLayout>
          } 
        />
        <Route 
          path="/admin/crm" 
          element={
            <AdminLayout>
              <AdminCRM />
            </AdminLayout>
          } 
        />
        <Route 
          path="/admin/inventory" 
          element={
            <AdminLayout>
              <AdminInventory />
            </AdminLayout>
          } 
        />
        <Route 
          path="/admin/architects" 
          element={
            <AdminLayout>
              <AdminArchitects />
            </AdminLayout>
          } 
        />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

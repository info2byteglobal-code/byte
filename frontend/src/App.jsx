import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import CapabilityDetailPage from './pages/CapabilityDetailPage.jsx';
import IndustriesPage from './pages/IndustriesPage.jsx';
import TechnologiesPage from './pages/TechnologiesPage.jsx';
import InsightsPage from './pages/InsightsPage.jsx';
import CareersPage from './pages/CareersPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

/** Jump to top whenever the route path or query string changes. */
function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#070B14]">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/artificial-intelligence" element={<CapabilityDetailPage slug="artificial-intelligence" />} />
            <Route path="/service/:slug" element={<CapabilityDetailPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/technologies" element={<TechnologiesPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

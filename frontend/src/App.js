import React, { useState, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Home from './pages/Home';
import Footer from './components/Footer';
import Toast from './components/Toast';

// Lazy-loaded pages for code splitting
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const History = lazy(() => import('./pages/History'));
const Sell = lazy(() => import('./pages/Sell'));

function App() {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  return (
    <div className="App">
      <Header />
      <main>
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Routes>
            <Route path="/" element={<Home showToast={showToast} />} />
            <Route path="/services/:serviceId" element={<ServiceDetail showToast={showToast} />} />
            <Route path="/history" element={<History showToast={showToast} />} />
            <Route path="/sell" element={<Sell showToast={showToast} />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      )}
      <Analytics />
    </div>
  );
}

export default App;

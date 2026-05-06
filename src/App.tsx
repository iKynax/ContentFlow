/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { NavBar } from './components/layout/NavBar';
import { Footer } from './components/layout/Footer';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import HowItWorks from './pages/HowItWorks';
import Pricing from './pages/Pricing';
import Integrations from './pages/Integrations';
import Book from './pages/Book';
import { Chatbot } from './components/Chatbot';
import { Toaster } from 'sonner';
import posthog from 'posthog-js';

// Initialize PostHog (Safe even if env vars are missing for now)
if (typeof window !== 'undefined' && import.meta.env.VITE_POSTHOG_KEY) {
  posthog.init(import.meta.env.VITE_POSTHOG_KEY, {
    api_host: import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
    loaded: (posthog) => {
      if (import.meta.env.DEV) posthog.debug();
    }
  });
}

function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  
  useEffect(() => {
    // Notify PostHog of page views with a toast so recruiters see it working!
    // We only show the toast if we actually have PostHog configured.
    if (import.meta.env.VITE_POSTHOG_KEY) {
      posthog.capture('$pageview');
    }
  }, [location.pathname]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      {/* @ts-expect-error key is supported by React for all elements */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/solutions" element={<PageTransition><Solutions /></PageTransition>} />
        <Route path="/how-it-works" element={<PageTransition><HowItWorks /></PageTransition>} />
        <Route path="/pricing" element={<PageTransition><Pricing /></PageTransition>} />
        <Route path="/integrations" element={<PageTransition><Integrations /></PageTransition>} />
        <Route path="/book" element={<PageTransition><Book /></PageTransition>} />
        <Route path="*" element={<PageTransition><div className="pt-32 text-center text-text-primary text-2xl h-screen">Page not found</div></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-accent-primary/30 selection:text-text-primary overflow-x-hidden relative">
        <Toaster theme="dark" position="bottom-right" />
        <NavBar />
        <main className="flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}

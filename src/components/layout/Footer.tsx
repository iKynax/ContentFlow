import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { subscribeToNewsletter } from '../../lib/supabase';
import { trackEvent } from '../../lib/tracking';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    trackEvent('Newsletter Sign Up', { email });
    await subscribeToNewsletter(email);
    setEmail('');
  };

  return (
    <footer className="bg-bg-primary border-t border-border-default pt-24 pb-12 mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-accent-primary" />
              <span className="font-mono font-bold text-text-primary text-lg tracking-widest uppercase">ContentFlow OS</span>
            </Link>
            <p className="text-text-secondary text-sm max-w-sm mb-6">
              AI-Powered Content Automation. Built in your environment, owned by you.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-medium text-text-primary mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><Link to="/solutions" className="hover:text-text-primary transition-colors">Solutions</Link></li>
              <li><Link to="/how-it-works" className="hover:text-text-primary transition-colors">How It Works</Link></li>
              <li><Link to="/pricing" className="hover:text-text-primary transition-colors">Pricing</Link></li>
              <li><Link to="/integrations" className="hover:text-text-primary transition-colors">Integrations</Link></li>
              <li><Link to="/book" className="hover:text-text-primary transition-colors">Book a Call</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-medium text-text-primary mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><span className="cursor-pointer hover:text-text-primary transition-colors">Blog Automation</span></li>
              <li><span className="cursor-pointer hover:text-text-primary transition-colors">Social Media Pipelines</span></li>
              <li><span className="cursor-pointer hover:text-text-primary transition-colors">Email Systems</span></li>
              <li><span className="cursor-pointer hover:text-text-primary transition-colors">SEO Generation</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-medium text-text-primary mb-6">Join Newsletter</h4>
            <p className="text-sm text-text-secondary mb-4">Get the latest AI automation strategies.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="hello@acme.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-bg-secondary border border-border-default rounded-sm px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent-primary"
              />
              <button
                type="submit"
                className="bg-border-default text-text-primary hover:text-accent-primary text-xs font-mono py-2 rounded-sm uppercase tracking-wider transition-colors border border-transparent hover:border-accent-primary"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-text-muted mt-3">
              We process this via <span className="text-accent-primary">Supabase Postgres</span>. Try it out!
            </p>
          </div>
        </div>

        <div className="border-t border-border-default pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <span className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse-dot" />
            All systems operational
          </div>
          <div className="flex items-center gap-6 text-sm text-text-secondary flex-wrap justify-center">
            <span>© 2026 ContentFlow AI</span>
            <span className="cursor-pointer hover:text-text-primary">Privacy</span>
            <span className="cursor-pointer hover:text-text-primary">Terms</span>
            <span className="cursor-pointer hover:text-text-primary">hello@contentflow.ai</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

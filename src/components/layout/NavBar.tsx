import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Magnet } from '../anim/Magnet';

export function NavBar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const links = [
    { name: 'Solutions', href: '/solutions' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Integrations', href: '/integrations' },
  ];

  React.useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-border-default/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 relative">
          <div className="w-6 h-6 bg-accent-primary rounded-sm" />
          <span className="font-mono font-bold text-text-primary text-xl tracking-widest uppercase">ContentFlow</span>
          <span className="hidden lg:inline-flex absolute -top-5 -right-36 px-3 py-1 border border-accent-primary/30 bg-accent-primary/5 text-accent-primary text-[10px] font-mono tracking-widest uppercase items-center gap-1.5 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary relative">
              <span className="absolute inset-0 rounded-full bg-accent-secondary animate-pulse-dot" />
            </span>
            AI Agency
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-xs font-mono uppercase tracking-[0.2em] transition-colors ${
                location.pathname === link.href ? 'text-text-primary' : 'text-text-muted hover:text-text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center">
          <Magnet padding={20}>
            <Button as={Link} to="/book">Book a Call</Button>
          </Magnet>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden p-2 text-text-secondary hover:text-text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile nav */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full h-[calc(100vh-64px)] bg-bg-primary border-t border-border-default px-6 py-8 flex flex-col gap-6">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-2xl font-heading font-medium ${
                location.pathname === link.href ? 'text-accent-primary' : 'text-text-secondary'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="mt-8">
            <Button as={Link} to="/book" className="w-full justify-center">Book a Call</Button>
          </div>
        </div>
      )}
    </nav>
  );
}

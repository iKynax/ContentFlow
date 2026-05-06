import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'arrow';
  as?: any;
  to?: string;
  href?: string;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', as, children, ...props }, ref) => {
    const Component = as || 'button';
    
    let baseStyles = "inline-flex items-center justify-center font-mono text-[10px] uppercase font-bold tracking-widest transition-colors duration-200 outline-none ";
    
    if (variant === 'primary') {
      baseStyles += "bg-text-primary text-black px-8 py-4 hover:bg-accent-primary ";
    } else if (variant === 'secondary') {
      baseStyles += "bg-transparent text-text-primary border border-border-default hover:bg-border-default px-8 py-4 ";
    } else if (variant === 'ghost') {
      baseStyles += "bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-elevated px-4 py-2 ";
    } else if (variant === 'arrow') {
      baseStyles += "bg-transparent text-accent-primary hover:text-accent-secondary group ";
      
      return (
        <Component className={`${baseStyles} ${className}`} ref={ref} {...props}>
          {children}
          <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Component>
      );
    }
    
    return (
      <Component className={`${baseStyles} ${className}`} ref={ref} {...props}>
        {children}
      </Component>
    );
  }
);
Button.displayName = 'Button';


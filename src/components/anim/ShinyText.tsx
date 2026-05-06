import React from 'react';

export function ShinyText({ children, className = '', speed = 3 }: { children: React.ReactNode, className?: string, speed?: number }) {
  return (
    <span
      className={`inline-block animate-shine bg-[linear-gradient(110deg,#939393,45%,#fff,55%,#939393)] bg-[length:200%_100%] bg-clip-text text-transparent ${className}`}
      style={{ animationDuration: `${speed}s` }}
    >
      {children}
    </span>
  );
}

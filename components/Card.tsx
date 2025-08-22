
import type { ReactNode } from 'react';
import React from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className = '' }: CardProps): React.ReactNode => (
  <div className={`bg-[#1E1E1E] border border-[#333] rounded-lg p-6 flex flex-col transition-all duration-300 ${className}`}>
    {children}
  </div>
);

interface CardContentProps {
    children: ReactNode;
    className?: string;
}

export const CardContent = ({ children, className = '' }: CardContentProps): React.ReactNode => (
    <div className={`flex-grow ${className}`}>{children}</div>
);

interface CardTitleProps {
    children: ReactNode;
}
export const CardTitle = ({ children }: CardTitleProps): React.ReactNode => (
    <h3 className="font-teko text-3xl mb-2">{children}</h3>
);

interface CardDescriptionProps {
    children: ReactNode;
}
export const CardDescription = ({ children }: CardDescriptionProps): React.ReactNode => (
    <p className="text-sm text-gray-400 mb-4">{children}</p>
);
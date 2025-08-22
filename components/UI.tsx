import type { ReactNode, ButtonHTMLAttributes, TextareaHTMLAttributes } from 'react';
import React from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export const AiButton = ({ children, className, ...props }: ButtonProps): React.ReactNode => (
  <button
    className={`w-full font-teko bg-[#39FF14] text-[#121212] py-2 px-4 rounded-sm text-xl tracking-[0.05em] transition-transform duration-200 ease-in-out hover:scale-105 disabled:bg-[#333] disabled:text-[#666] disabled:cursor-not-allowed disabled:transform-none ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const PostButton = ({ children, className, ...props }: ButtonProps): React.ReactNode => (
  <button
    className={`w-full flex items-center justify-center gap-2 bg-[#222] text-[#E0E0E0] border border-[#39FF14] py-2 px-4 rounded-sm transition-colors duration-200 hover:bg-[#39FF14] hover:text-[#121212] disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[#222] disabled:text-[#E0E0E0] ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const ScheduleButton = ({ children, className, ...props }: ButtonProps): React.ReactNode => (
  <button
    className={`w-full flex items-center justify-center gap-2 bg-transparent text-[#E0E0E0] border border-[#444] py-2 px-4 rounded-sm transition-colors duration-200 hover:bg-[#222] hover:border-[#39FF14] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const RestockButton = ({ children, className, ...props }: ButtonProps): React.ReactNode => (
    <button
      className={`text-xs bg-yellow-400 text-black font-bold py-1 px-2 rounded-sm transition-all hover:bg-yellow-300 disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
);

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const ComposerTextarea = ({ className, ...props }: TextareaProps): React.ReactNode => (
  <textarea
    className={`bg-black border border-[#444] w-full p-2 mt-4 rounded-sm text-sm text-[#E0E0E0] flex-grow focus:outline-none focus:ring-1 focus:ring-[#39FF14] ${className}`}
    {...props}
  />
);
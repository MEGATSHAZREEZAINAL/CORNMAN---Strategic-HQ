
import type { ReactNode } from 'react';
import React from 'react';

interface SectionProps {
  title: string;
  children: ReactNode;
}

export const Section = ({ title, children }: SectionProps): React.ReactNode => (
  <section className="mb-12">
    <h2 className="font-teko text-4xl border-b-2 border-[#39FF14] pb-2 mb-8">
      {title}
    </h2>
    {children}
  </section>
);

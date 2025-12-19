import { ReactNode } from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export interface CardProps {
  icon: ReactNode;
  title: string;
  description: string;
  color?: 'blue' | 'green' | 'yellow' | 'coral';
}
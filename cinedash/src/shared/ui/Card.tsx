import { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

export interface CardProps {
  children: ReactNode;
  className?: string;
}

export const Card = ({ children, className }: CardProps) => {
  return (
    <div className={cn(
      'rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm',
      className
    )}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className }: CardProps) => {
  return (
    <div className={cn('border-b border-slate-100 dark:border-slate-800 px-6 py-5', className)}>
      {children}
    </div>
  );
};

export const CardTitle = ({ children, className }: CardProps) => {
  return (
    <h2 className={cn('text-xl font-bold text-slate-900 dark:text-white', className)}>
      {children}
    </h2>
  );
};

export const CardContent = ({ children, className }: CardProps) => {
  return (
    <div className={cn('p-6', className)}>
      {children}
    </div>
  );
};

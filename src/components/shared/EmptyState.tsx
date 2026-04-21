import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="text-center py-8 px-4">
      <div className="mx-auto h-10 w-10 rounded-full bg-bg-tertiary mb-3" aria-hidden />
      <h3 className="text-sm font-semibold text-text-primary tracking-apple-tight">
        {title}
      </h3>
      {description && (
        <p className="text-xs font-normal text-text-secondary mt-1 max-w-xs mx-auto">
          {description}
        </p>
      )}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

import type { ReactNode } from 'react';
import { EmptyClipboardIllustration } from './Illustrations';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="text-center py-8 px-4">
      <EmptyClipboardIllustration className="mx-auto h-20 w-20 mb-3" />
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

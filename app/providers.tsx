'use client';

import { type ReactNode } from 'react';
import { ToastProvider, PostsProvider } from '@/context';

interface ProvidersProps {
  children: ReactNode;
}

/**
 * Providers - Client component that wraps the app with all providers
 * Centralized provider composition for cleaner layout
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <ToastProvider>
      <PostsProvider>
        {children}
      </PostsProvider>
    </ToastProvider>
  );
}


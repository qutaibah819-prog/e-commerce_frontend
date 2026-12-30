'use client';

import React, { useContext } from 'react';
import { AppContext } from '@/shared/providers/context';

export const FullScreenLoader = () => {
  const ctx = useContext(AppContext);

  if (!ctx?.isLoading) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-xs">
      <div className="flex items-center gap-2">
        <span className="w-3.5 h-3.5 rounded-full bg-indigo-600 animate-bounce [animation-delay:-0.3s]" />
        <span className="w-3.5 h-3.5 rounded-full bg-indigo-600 animate-bounce [animation-delay:-0.15s]" />
        <span className="w-3.5 h-3.5 rounded-full bg-indigo-600 animate-bounce" />
      </div>
    </div>
  );
};

'use client';

import React, { useContext } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, X } from 'lucide-react';
import { AppContext } from '@/shared/providers/context';

export default function AlertBanner() {
  const ctx = useContext(AppContext);

  if (!ctx?.alert) {
    return null;
  }

  const { type, message } = ctx.alert;

  const styles = {
    success: {
      container: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
    },
    error: {
      container: 'bg-red-50 border-red-200 text-red-800',
      icon: <XCircle className="w-5 h-5 text-red-600 shrink-0" />,
    },
    warning: {
      container: 'bg-amber-50 border-amber-200 text-amber-800',
      icon: <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />,
    },
  };

  const currentStyle = styles[type] || styles.warning;

  return (
    <div className="fixed top-5 right-5 z-50 max-w-md w-full animate-in fade-in slide-in-from-top-2 duration-200">
      <div
        className={`flex items-center justify-between gap-3 p-4 rounded-xl border shadow-sm ${currentStyle.container}`}
        role="alert"
      >
        <div className="flex items-center gap-3">
          {currentStyle.icon}
          <p className="text-sm font-medium">{message}</p>
        </div>

        {ctx.clearAlert && (
          <button
            onClick={ctx.clearAlert}
            className="p-1 rounded-lg opacity-70 hover:opacity-100 transition cursor-pointer"
            aria-label="Close alert"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

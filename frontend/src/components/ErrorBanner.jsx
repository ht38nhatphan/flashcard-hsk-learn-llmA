import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function ErrorBanner({ message }) {
  if (!message) return null;

  return (
    <div className="mb-6 p-4 bg-red-50/80 backdrop-blur-md text-red-600 rounded-2xl border border-red-200 shadow-sm flex items-center gap-3 animate-bounce shadow-red-100/50">
      <AlertCircle size={20} className="shrink-0" />
      <p className="font-medium text-sm">{message}</p>
    </div>
  );
}

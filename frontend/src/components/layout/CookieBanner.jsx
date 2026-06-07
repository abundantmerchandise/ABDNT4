import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';

const STORAGE_KEY = 'am_cookie_consent';

export const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch { /* noop */ }
  }, []);

  const accept = () => {
    try { localStorage.setItem(STORAGE_KEY, 'accepted'); } catch { /* noop */ }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      data-testid="cookie-banner"
      className="fixed bottom-16 lg:bottom-0 left-0 right-0 z-50 bg-ink-900 border-t border-ink-700 px-4 py-4 lg:px-8 animate-in slide-in-from-bottom duration-300"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Cookie className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" strokeWidth={1.75} />
          <p className="text-sm text-ink-300 leading-relaxed">
            We use cookies to improve your experience. By continuing, you agree to our{' '}
            <Link to="/privacy" className="text-brand hover:underline font-medium">
              Privacy Policy
            </Link>.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            data-testid="cookie-accept"
            onClick={accept}
            className="h-9 px-4 bg-brand hover:bg-brand-600 text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
          >
            Accept all
          </button>
          <button
            data-testid="cookie-dismiss"
            onClick={accept}
            className="h-9 px-4 border border-ink-600 hover:border-ink-400 text-ink-300 hover:text-white text-sm rounded-md transition-colors whitespace-nowrap"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};

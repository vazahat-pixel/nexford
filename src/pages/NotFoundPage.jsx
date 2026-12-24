import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { site } from '@/content/site.config';
import { CrosshairGroup } from '@/components/ui/Crosshair';

export function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | {site.name}</title>
      </Helmet>

      <div className="shell py-32 flex flex-col items-center justify-center text-center space-y-6">
        <div className="surface p-10 rounded-2xl relative max-w-md w-full space-y-4">
          <CrosshairGroup />
          <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 text-accent-text flex items-center justify-center mx-auto">
            <Compass className="w-6 h-6" />
          </div>
          <div className="text-3xl font-mono font-bold text-ink">404</div>
          <h1 className="text-lg font-semibold text-ink">Route Not Found</h1>
          <p className="text-xs font-mono text-muted leading-relaxed">
            The requested path does not exist or has been relocated within the engineering catalog.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-2 hover:bg-surface-3 border border-line text-xs font-mono text-ink transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to System Index
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}


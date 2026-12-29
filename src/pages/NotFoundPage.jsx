import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Model3D } from '@/components/three/Model3D';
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
          <Model3D name="pin" className="h-44" />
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


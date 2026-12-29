import React from 'react';
import { Helmet } from 'react-helmet-async';
import { GitBranch, ShieldCheck, Database, Layers, CheckCircle2, ArrowRight } from 'lucide-react';
import { Model3D } from '@/components/three/Model3D';
import { site } from '@/content/site.config';
import { FlowDiagram } from '@/components/diagrams/FlowDiagram';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { CrosshairGroup } from '@/components/ui/Crosshair';

export function ArchitecturePage() {
  const decisions = [
    {
      title: 'ADR 01 // Financial Webhook Idempotency & Replay Protection',
      category: 'Financial Safety',
      context:
        'Payment gateways (Razorpay, Stripe) retry webhooks upon transient network timeouts. Naive handlers can double-credit wallets or mark an order processed multiple times.',
      solution:
        'Enforce a strict two-stage guard: 1) HMAC-SHA256 signature verification over raw request body; 2) Atomic insert into a ProcessedWebhookEvent table with unique event ID index before state mutation.',
      flow: {
        title: 'Webhook Replay-Protected Execution',
        nodes: ['Raw Webhook POST', 'HMAC Verification', 'Duplicate Check', 'Wallet Debit / Credit', 'Emit Socket Event', 'Return 200 OK'],
        verified: true,
      },
      code: {
        title: 'webhookGuard.js',
        lang: 'javascript',
        content: `// Atomic deduplication before transaction processing
const isDuplicate = await ProcessedWebhookEvent.findOneAndUpdate(
  { eventId: webhookData.event_id },
  { $setOnInsert: { processedAt: new Date(), payload: webhookData } },
  { upsert: true, new: false }
);

if (isDuplicate) {
  // Event already processed in prior attempt; return 200 to acknowledge gateway
  return res.status(200).json({ status: 'already_processed' });
}

// Proceed with atomic financial balance mutation...`,
      },
    },
    {
      title: 'ADR 02 // DRM Media Protection & Single-Device Concurrency',
      category: 'Content Protection',
      context:
        'Proprietary courses and study PDFs are prone to account sharing and direct URL extraction from browser developer tools.',
      solution:
        'Generate HMAC-SHA256 presigned streaming tokens strictly capped at <= 2 hours. Enforce single-device session binding: active device logins atomically invalidate previous tokens, and an interactive dynamic watermark displays user details.',
      flow: {
        title: 'Content Security Pipeline',
        nodes: ['Device Token Auth', 'Verify Active Session', 'Generate HMAC Stream URL', 'HTTP Range Video Stream', 'Dynamic Watermark Overlay'],
        verified: true,
      },
      code: {
        title: 'generateSignedStreamToken.js',
        lang: 'javascript',
        content: `export function generateSignedStreamToken(userId, courseId, ttlSeconds = 3600) {
  const expiresAt = Math.floor(Date.now() / 1000) + Math.min(ttlSeconds, 7200);
  const payload = \`\${userId}:\${courseId}:\${expiresAt}\`;
  const signature = crypto.createHmac('sha256', process.env.STREAM_SECRET).update(payload).digest('hex');
  return \`token=\${signature}&exp=\${expiresAt}&u=\${userId}\`;
}`,
      },
    },
  ];

  return (
    <>
      <Helmet>
        <title>Architecture & System Design | {site.name}</title>
        <meta
          name="description"
          content="Architectural decision records (ADRs), data flows, and concurrency protections designed by Vazahat Qureshi."
        />
      </Helmet>

      <div className="shell pt-12 sm:pt-16 pb-24 space-y-12 max-w-5xl">
        <div className="relative sm:pr-56 space-y-3">
          <Model3D name="tower" className="h-40 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 sm:h-52 sm:w-52 !mt-0" />
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 text-xs font-mono text-accent-text">
            <span>SYSTEM DESIGN RECORDS</span>
          </div>
          <h1 className="t-h1 text-ink font-semibold tracking-tight">
            Architecture & Decisions
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Real architectural decisions, concurrency guards, and data pipelines engineered for fault tolerance.
          </p>
        </div>

        <div className="space-y-12">
          {decisions.map((dec, idx) => (
            <section key={idx} className="surface p-6 sm:p-8 rounded-2xl relative space-y-6">
              <CrosshairGroup />

              <div className="border-b border-line pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-accent-text">
                  {dec.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold text-ink mt-1">
                  {dec.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-muted">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-faint uppercase font-bold">Problem & Context</div>
                  <p className="leading-relaxed">{dec.context}</p>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono text-faint uppercase font-bold">Solution & Architecture</div>
                  <p className="leading-relaxed">{dec.solution}</p>
                </div>
              </div>

              {/* Flow diagram */}
              <FlowDiagram
                title={dec.flow.title}
                nodes={dec.flow.nodes}
                verified={dec.flow.verified}
              />

              {/* Code snippet */}
              <div className="pt-2">
                <CodeBlock
                  title={dec.code.title}
                  lang={dec.code.lang}
                  content={dec.code.content}
                />
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}


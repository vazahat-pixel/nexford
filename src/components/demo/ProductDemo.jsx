import React from 'react';
import { BROWSER_H, BROWSER_W, BrowserFrame, ClipBar, Fit, PHONE_H, PHONE_W, PhoneFrame, useClip, useNear } from './kit';
import { RideScreen, PartnerScreen, PorterScreen, TrackScreen } from './mobile/mobility';
import { QuickScreen, FoodScreen, ShopScreen, PosScreen } from './mobile/commerce';
import { BookingScreen, WalletScreen, LearnScreen, HealthScreen, FieldScreen, StayScreen, ChatScreen } from './mobile/services';
import { ErpWeb, DashboardWeb, CrmWeb, DispatchWeb, StoreWeb, LmsWeb, HrmsWeb, WebsiteWeb } from './web/screens';
import { cn } from '@/lib/utils';

const MOBILE = {
  ride: RideScreen, partner: PartnerScreen, porter: PorterScreen, track: TrackScreen,
  quick: QuickScreen, food: FoodScreen, shop: ShopScreen, pos: PosScreen,
  booking: BookingScreen, wallet: WalletScreen, learn: LearnScreen, health: HealthScreen,
  field: FieldScreen, stay: StayScreen, chat: ChatScreen,
};

const WEB = {
  erp: ErpWeb, dashboard: DashboardWeb, crm: CrmWeb, dispatch: DispatchWeb,
  store: StoreWeb, lms: LmsWeb, hrms: HrmsWeb, website: WebsiteWeb,
};

const DARK_STATUS = new Set(['partner', 'pos']);

/** Live caption under a demo: "02 / 04 · Compare fares" */
export function ClipCaption({ product, clip, tone = 'dark' }) {
  return (
    <div className="w-full space-y-2.5">
      <ClipBar count={product.steps.length} step={clip.step} running={clip.running} ms={clip.ms} onSelect={clip.setStep} labels={product.steps} tone={tone} />
      <div className={cn('flex items-center justify-between text-[11px] font-mono', tone === 'dark' ? 'text-white/60' : 'text-faint')}>
        <span className="tabular-nums whitespace-nowrap shrink-0">{String(clip.step + 1).padStart(2, '0')}/{String(product.steps.length).padStart(2, '0')}</span>
        <span className={cn('font-semibold truncate min-w-0 pl-2', tone === 'dark' ? 'text-white' : 'text-ink')}>{product.steps[clip.step]}</span>
      </div>
    </div>
  );
}

/** Same-size stand-in shown while a demo is far from the viewport. */
function DemoPlaceholder({ w, h, max, round }) {
  return (
    <div
      className={cn('mx-auto w-full border border-white/10 bg-white/[0.04]', round)}
      style={{ aspectRatio: `${w} / ${h}`, maxWidth: w * max }}
      aria-hidden="true"
    />
  );
}

/** One wrapper element feeds both the clip's visibility observer and the near-viewport observer. */
function mergeDemoRefs(own, external, nearRef) {
  return (el) => {
    nearRef.current = el;
    if (!external) own.ref.current = el;
  };
}

/**
 * Animated phone demo. Pass `clip` to control it from outside (detail page),
 * otherwise it runs its own clock and pauses when off-screen. The phone is only
 * mounted near the viewport unless `eager` is set (hero and detail pages).
 */
export function PhoneDemo({ app, ms = 3400, initial = 0, caption = true, tone = 'dark', max = 1, clip: external, className, frameClassName, eager = false, captionClassName }) {
  const own = useClip(app.steps.length, ms, { initial });
  const clip = external || own;
  const [nearRef, near] = useNear('300px 0px', eager);
  const Screen = MOBILE[app.template];
  return (
    <div ref={mergeDemoRefs(own, external, nearRef)} className={cn('w-full', className)} style={{ '--g1': app.g1, '--g2': app.g2 }}>
      {near ? (
        <Fit baseW={PHONE_W} baseH={PHONE_H} max={max}>
          <PhoneFrame darkStatus={DARK_STATUS.has(app.template) && clip.step === 0} os={app.os || 'ios'} className={frameClassName}>
            {Screen ? <Screen app={app} step={clip.step} /> : null}
          </PhoneFrame>
        </Fit>
      ) : (
        <DemoPlaceholder w={PHONE_W} h={PHONE_H} max={max} round="rounded-[18%/8.7%]" />
      )}
      {caption && <div className={cn('mt-4', captionClassName)}><ClipCaption product={app} clip={clip} tone={tone} /></div>}
    </div>
  );
}

export function WebDemo({ app, ms = 4200, initial = 0, caption = true, tone = 'dark', max = 1, clip: external, className, eager = false, captionClassName }) {
  const own = useClip(app.steps.length, ms, { initial });
  const clip = external || own;
  const [nearRef, near] = useNear('300px 0px', eager);
  const Screen = WEB[app.template];
  // Generic client address: the demo shows what the client's own product would look like.
  const url = `app.yourbusiness.in/${app.slug.replace('nexford-', '')}`;
  return (
    <div ref={mergeDemoRefs(own, external, nearRef)} className={cn('w-full', className)} style={{ '--g1': app.g1, '--g2': app.g2 }}>
      {near ? (
        <Fit baseW={BROWSER_W} baseH={BROWSER_H} max={max}>
          <BrowserFrame url={url}>{Screen ? <Screen app={app} step={clip.step} /> : null}</BrowserFrame>
        </Fit>
      ) : (
        <DemoPlaceholder w={BROWSER_W} h={BROWSER_H} max={max} round="rounded-[14px]" />
      )}
      {caption && <div className={cn('mt-4', captionClassName)}><ClipCaption product={app} clip={clip} tone={tone} /></div>}
    </div>
  );
}

export function ProductDemo({ product, ...props }) {
  return product.kind === 'web' ? <WebDemo app={product} {...props} /> : <PhoneDemo app={product} {...props} />;
}

export { useClip };

import React from 'react';
import { motion } from 'framer-motion';
import {
  Search, MapPin, ShoppingBag, Heart, Star, Clock, Check, ChevronDown, ScanLine, MessageCircle, Bike, Percent, Store, Truck,
} from 'lucide-react';
import { AppBar, Avatar, BottomBar, Card, Chip, MiniMap, OutlineBtn, PrimaryBtn, Scene, TabBar, Toast, TypeText, grad } from '../kit';

function Counter({ app, qty, delay = 0 }) {
  if (!qty) {
    return (
      <span className="h-[26px] px-3 rounded-[8px] border text-[11px] font-extrabold flex items-center bg-white" style={{ borderColor: app.g1, color: app.g1 }}>ADD</span>
    );
  }
  return (
    <motion.span
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 400, damping: 20 }}
      className="h-[26px] px-2 rounded-[8px] text-white text-[11px] font-extrabold flex items-center gap-2.5"
      style={{ background: app.g1 }}
    >
      <span>−</span><span>{qty}</span><span>+</span>
    </motion.span>
  );
}

function CartBar({ app, text, cta = 'View cart' }) {
  return (
    <motion.div
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 24 }}
      className="absolute bottom-4 left-3 right-3 z-20 h-[50px] rounded-[16px] text-white px-4 flex items-center justify-between shadow-2xl"
      style={{ background: grad(app, 100) }}
    >
      <span className="text-[11.5px] font-bold flex items-center gap-2"><ShoppingBag className="w-4 h-4" />{text}</span>
      <span className="text-[12px] font-extrabold">{cta} ›</span>
    </motion.div>
  );
}

function BillRows({ rows, total }) {
  return (
    <div className="space-y-1.5 text-[11px]">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between">
          <span className="text-black/60 font-medium">{k}</span>
          <span className="font-semibold tabular-nums" style={v.startsWith('-') ? { color: '#067647' } : undefined}>{v}</span>
        </div>
      ))}
      <div className="h-px bg-black/10 my-1" />
      <div className="flex justify-between text-[13px] font-extrabold"><span>To pay</span><span className="tabular-nums">{total}</span></div>
    </div>
  );
}

/* ============================== QUICK ============================== */
export function QuickScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F6F7F8]">
      {step === 0 && (
        <Scene k="q0">
          <div className="px-4 pt-2 pb-4 text-white" style={{ background: grad(app, 160) }}>
            <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">{d.etaLabel || 'Delivery in'}</div>
            <div className="text-[22px] font-extrabold leading-none mt-0.5">{d.eta}</div>
            <div className="text-[10.5px] font-semibold flex items-center gap-1 mt-1 text-white/90"><MapPin className="w-3 h-3" />{d.address}<ChevronDown className="w-3 h-3" /></div>
            <div className="mt-3 h-[38px] rounded-[12px] bg-white text-black/70 px-3 flex items-center gap-2 text-[11.5px]">
              <Search className="w-4 h-4 text-black/40" /><TypeText text={d.search} start={0.4} />
            </div>
          </div>
          <div className="p-3 space-y-3">
            <Card className="p-3.5 flex items-center gap-3 border-0 text-white overflow-hidden relative" style={{ background: grad(app, 110) }}>
              <div className="flex-1 leading-tight relative z-10">
                <div className="text-[14px] font-extrabold">{d.banner.title}</div>
                <div className="text-[10.5px] text-white/85">{d.banner.sub}</div>
                <span className="inline-block mt-2 px-2.5 py-1 rounded-full bg-white text-[10px] font-extrabold" style={{ color: app.g1 }}>Shop now</span>
              </div>
              <motion.span className="text-[46px] relative z-10" animate={{ rotate: [0, -8, 0], y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 2.4 }}>{d.banner.emoji}</motion.span>
            </Card>
            <div className="text-[12px] font-extrabold px-0.5">Shop by category</div>
            <div className="grid grid-cols-4 gap-2">
              {d.categories.map(([e, n], i) => (
                <motion.div key={n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }} className="flex flex-col items-center gap-1">
                  <span className="w-full aspect-square rounded-[14px] flex items-center justify-center text-[24px]" style={{ background: i % 2 ? '#EEF4FF' : `${app.g1}14` }}>{e}</span>
                  <span className="text-[9.5px] font-semibold text-center leading-tight">{n}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="q1">
          <AppBar app={app} title={d.listTitle} sub={`${d.products.length * 6} items`} right={<Search className="w-4 h-4" />} />
          <div className="flex gap-1.5 px-3 py-2 overflow-hidden">
            {d.filters.map((f, i) => <Chip key={f} app={app} active={i === 0}>{f}</Chip>)}
          </div>
          <div className="grid grid-cols-2 gap-2 px-3">
            {d.products.map((p, i) => (
              <Card key={p.name} className="p-2.5">
                <div className="relative h-[78px] rounded-[12px] bg-[#F5F6F8] flex items-center justify-center text-[38px]">
                  {p.emoji}
                  {p.off && <span className="absolute top-1.5 left-1.5 px-1.5 py-[1px] rounded-[6px] text-[9px] font-extrabold text-white" style={{ background: '#2E90FA' }}>{p.off}</span>}
                </div>
                <div className="text-[9.5px] font-semibold text-black/45 mt-1.5 flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{d.itemEta}</div>
                <div className="text-[11px] font-bold leading-tight mt-0.5 h-[28px]">{p.name}</div>
                <div className="text-[9.5px] text-black/45">{p.unit}</div>
                <div className="flex items-center justify-between mt-1.5">
                  <div className="leading-none">
                    <div className="text-[12px] font-extrabold">{p.price}</div>
                    {p.mrp && <div className="text-[9px] text-black/35 line-through">{p.mrp}</div>}
                  </div>
                  <Counter app={app} qty={p.qty} delay={0.3 + i * 0.15} />
                </div>
              </Card>
            ))}
          </div>
          <CartBar app={app} text={d.cartText} />
        </Scene>
      )}

      {step === 2 && (
        <Scene k="q2">
          <AppBar app={app} title="Checkout" sub={d.address} />
          <div className="p-3 space-y-2">
            <Card className="p-3 flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-[10px] flex items-center justify-center text-white" style={{ background: grad(app) }}><Clock className="w-4 h-4" /></span>
              <div className="leading-tight"><div className="text-[12px] font-extrabold">{d.etaLabel || 'Delivery in'} {d.eta}</div><div className="text-[10px] text-black/50">Shipment of {d.cartItems} items</div></div>
            </Card>
            <Card className="p-3 flex items-center gap-2 text-[11px] font-semibold" style={{ background: '#ECFDF3', borderColor: '#ABEFC6' }}>
              <Percent className="w-4 h-4 text-[#067647]" />
              <span className="text-[#067647]">{d.saving}</span>
            </Card>
            <Card className="p-3">
              <div className="text-[12px] font-extrabold mb-1.5">Bill details</div>
              <BillRows rows={d.bill} total={d.total} />
            </Card>
            <Card className="p-3">
              <div className="text-[12px] font-extrabold mb-1">Pay using</div>
              {['UPI', 'Debit / Credit card', 'Cash on delivery'].map((m, i) => (
                <div key={m} className="flex items-center justify-between py-1 text-[11.5px] font-semibold">
                  <span>{m}</span>
                  <span className="w-4 h-4 rounded-full border-2 flex items-center justify-center" style={{ borderColor: i === 0 ? app.g1 : '#D0D5DD' }}>
                    {i === 0 && <span className="w-2 h-2 rounded-full" style={{ background: app.g1 }} />}
                  </span>
                </div>
              ))}
            </Card>
            <PrimaryBtn app={app} pulse>Pay {d.total}</PrimaryBtn>
          </div>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="q3">
          <Toast show>Payment successful · Order #{d.orderId}</Toast>
          <div className="px-4 pt-14 pb-5 text-white text-center" style={{ background: grad(app, 160) }}>
            <div className="text-[11px] font-bold text-white/85">{d.arrivingLabel || 'Arriving in'}</div>
            <motion.div className="text-[40px] font-extrabold leading-none tabular-nums" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 }}>
              {d.arriving}
            </motion.div>
            <div className="text-[10.5px] text-white/85 mt-1">{d.packedText}</div>
          </div>
          <MiniMap app={app} height={200} vehicle="bike" route="b" duration={7} />
          <div className="p-3 space-y-2.5">
            <Card className="p-3 flex items-center gap-3">
              <Avatar name={d.rider} app={app} />
              <div className="flex-1 leading-tight">
                <div className="text-[12px] font-bold">{d.rider}</div>
                <div className="text-[10px] text-black/50 flex items-center gap-1"><Bike className="w-3 h-3" />Delivery partner</div>
              </div>
              <span className="text-[10.5px] font-extrabold px-2.5 py-1.5 rounded-[10px] text-white" style={{ background: app.g1 }}>Call</span>
            </Card>
            <div className="flex justify-between px-1">
              {['Order placed', 'Packed', 'On the way', 'Delivered'].map((s, i) => (
                <div key={s} className="flex flex-col items-center gap-1 w-1/4">
                  <motion.span className="w-5 h-5 rounded-full flex items-center justify-center" initial={{ background: '#E4E7EC' }} animate={{ background: i < 3 ? app.g1 : '#E4E7EC' }} transition={{ delay: 0.3 + i * 0.3 }}>
                    {i < 3 && <Check className="w-3 h-3 text-white" />}
                  </motion.span>
                  <span className="text-[9px] font-semibold text-center leading-tight">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </Scene>
      )}
    </div>
  );
}

/* =============================== FOOD ============================== */
export function FoodScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F6F7F8]">
      {step === 0 && (
        <Scene k="f0">
          <div className="px-4 pt-2 pb-3 bg-white">
            <div className="text-[10.5px] font-semibold flex items-center gap-1"><MapPin className="w-3.5 h-3.5" style={{ color: app.g1 }} />{d.address}<ChevronDown className="w-3 h-3" /></div>
            <div className="mt-2 h-[38px] rounded-[12px] bg-[#F2F4F7] px-3 flex items-center gap-2 text-[11.5px] text-black/60">
              <Search className="w-4 h-4" style={{ color: app.g1 }} /><TypeText text={d.search} start={0.3} />
            </div>
            <div className="flex gap-1.5 mt-2.5 overflow-hidden">
              {d.filters.map((f, i) => <Chip key={f} app={app} active={i === 1}>{f}</Chip>)}
            </div>
          </div>
          <div className="p-3 space-y-2.5">
            {d.restaurants.map((r, i) => (
              <motion.div key={r.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.12 }}>
                <Card className="overflow-hidden">
                  <div className="relative h-[92px] flex items-center justify-center text-[52px]" style={{ background: r.bg }}>
                    {r.emoji}
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-[6px] bg-white/95 text-[9.5px] font-extrabold" style={{ color: app.g1 }}>{r.offer}</span>
                    <Heart className="absolute top-2 right-2 w-4 h-4 text-white" />
                  </div>
                  <div className="px-3 py-2 flex items-center justify-between">
                    <div className="leading-tight">
                      <div className="text-[12px] font-extrabold">{r.name}</div>
                      <div className="text-[10px] text-black/50">{r.cuisine} · {r.time}</div>
                    </div>
                    <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-[6px] bg-[#12B76A] text-white text-[10px] font-extrabold">{r.rating}<Star className="w-2.5 h-2.5 fill-white" /></span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          <TabBar app={app} items={d.tabs || ['Delivery', 'Dining', 'Orders', 'Account']} />
        </Scene>
      )}

      {step === 1 && (
        <Scene k="f1">
          <AppBar app={app} title={d.restaurants[0].name} sub={`${d.restaurants[0].cuisine} · ${d.restaurants[0].time}`} right={<Search className="w-4 h-4" />} />
          <div className="px-3 pt-2.5 pb-1 flex gap-1.5">{d.menuTabs.map((t, i) => <Chip key={t} app={app} active={i === 0}>{t}</Chip>)}</div>
          <div className="px-3 space-y-2">
            {d.menu.map((m, i) => (
              <Card key={m.name} className="p-3 flex gap-3">
                <div className="flex-1 min-w-0 leading-tight">
                  <span className="inline-flex w-3 h-3 border items-center justify-center rounded-[3px]" style={{ borderColor: m.veg ? '#12B76A' : '#D92D20' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.veg ? '#12B76A' : '#D92D20' }} />
                  </span>
                  <div className="text-[12px] font-bold mt-1">{m.name}</div>
                  <div className="text-[11.5px] font-extrabold mt-0.5">{m.price}</div>
                  <div className="text-[9.5px] text-black/45 mt-1 line-clamp-2">{m.desc}</div>
                </div>
                <div className="flex flex-col items-center">
                  <span className="w-[74px] h-[64px] rounded-[12px] flex items-center justify-center text-[34px]" style={{ background: d.restaurants[0].bg }}>{m.emoji}</span>
                  <div className="-mt-3"><Counter app={app} qty={m.qty} delay={0.4 + i * 0.2} /></div>
                </div>
              </Card>
            ))}
          </div>
          <CartBar app={app} text={d.cartText} cta="Checkout" />
        </Scene>
      )}

      {step === 2 && (
        <Scene k="f2" className="bg-white">
          <div className="h-full flex flex-col items-center justify-center px-6 text-center">
            <div className="relative w-[130px] h-[130px]">
              <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
                <circle cx="60" cy="60" r="52" stroke="#F2F4F7" strokeWidth="10" fill="none" />
                <motion.circle cx="60" cy="60" r="52" stroke={app.g1} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray="327" initial={{ strokeDashoffset: 327 }} animate={{ strokeDashoffset: 120 }} transition={{ duration: 2.2 }} />
              </svg>
              <motion.span className="absolute inset-0 flex items-center justify-center text-[54px]" animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>{d.cookingEmoji}</motion.span>
            </div>
            <div className="text-[17px] font-extrabold mt-5">{d.prepTitle}</div>
            <div className="text-[11px] text-black/50 mt-1">{d.prepSub}</div>
            <div className="w-full mt-6 space-y-2 text-left">
              {d.prepSteps.map((s, i) => (
                <motion.div key={s} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.3 }} className="flex items-center gap-2.5 text-[11.5px] font-semibold">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: i < 2 ? app.g1 : '#E4E7EC' }}>{i < 2 && <Check className="w-3 h-3 text-white" />}</span>
                  {s}
                </motion.div>
              ))}
            </div>
          </div>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="f3">
          <MiniMap app={app} height={370} vehicle="bike" route="a" duration={7} />
          <div className="absolute inset-x-0 bottom-0 top-[340px] rounded-t-[24px] bg-white px-4 pt-4 shadow-[0_-12px_30px_-10px_rgba(0,0,0,0.25)]">
            <div className="flex items-center justify-between">
              <div className="leading-tight"><div className="text-[15px] font-extrabold">Arriving in {d.eta}</div><div className="text-[10.5px] text-black/50">{d.riderNote}</div></div>
              <span className="text-[22px]">🛵</span>
            </div>
            <Card className="p-3 mt-3 flex items-center gap-3">
              <Avatar name={d.rider} app={app} />
              <div className="flex-1 leading-tight"><div className="text-[12px] font-bold">{d.rider}</div><div className="text-[10px] text-black/50">Your delivery partner</div></div>
              <MessageCircle className="w-5 h-5" style={{ color: app.g1 }} />
            </Card>
            <div className="mt-3 rounded-[12px] px-3 py-2 text-[10.5px] font-semibold" style={{ background: `${app.g1}12`, color: app.g1 }}>{d.tipLine}</div>
          </div>
        </Scene>
      )}
    </div>
  );
}

/* =============================== SHOP ============================== */
export function ShopScreen({ app, step }) {
  const d = app.data;
  const p0 = d.products[0];
  return (
    <div className="absolute inset-0 bg-[#F6F7F8]">
      {step === 0 && (
        <Scene k="s0">
          <div className="px-4 pt-2 pb-3 bg-white">
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-extrabold grade-text" style={{ '--g1': app.g1, '--g2': app.g2 }}>{app.name}</span>
              <span className="flex gap-3"><Heart className="w-5 h-5" /><ShoppingBag className="w-5 h-5" /></span>
            </div>
            <div className="mt-2 h-[36px] rounded-[12px] bg-[#F2F4F7] px-3 flex items-center gap-2 text-[11.5px] text-black/60">
              <Search className="w-4 h-4" /><TypeText text={d.search} start={0.3} />
            </div>
          </div>
          <div className="p-3 space-y-2.5">
            <div className="rounded-[16px] p-3.5 text-white relative overflow-hidden" style={{ background: grad(app, 120) }}>
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/80">{d.banner.kicker}</div>
              <div className="text-[18px] font-extrabold leading-tight">{d.banner.title}</div>
              <div className="text-[10.5px] text-white/85">{d.banner.sub}</div>
              <motion.span className="absolute -right-2 -bottom-3 text-[64px]" animate={{ rotate: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 3 }}>{d.banner.emoji}</motion.span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {d.products.map((p, i) => (
                <motion.div key={p.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.08 }}>
                  <Card className="overflow-hidden">
                    <div className="relative h-[96px] flex items-center justify-center text-[44px]" style={{ background: p.bg }}>
                      {p.emoji}
                      <Heart className="absolute top-2 right-2 w-3.5 h-3.5 text-black/40" />
                    </div>
                    <div className="p-2 leading-tight">
                      <div className="text-[9.5px] text-black/45 font-semibold">{p.brand}</div>
                      <div className="text-[11px] font-bold truncate">{p.name}</div>
                      <div className="text-[11px] mt-0.5"><span className="font-extrabold">{p.price}</span> <span className="text-black/35 line-through text-[9.5px]">{p.mrp}</span> <span className="text-[9.5px] font-bold text-[#067647]">{p.off}</span></div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="s1" className="bg-white">
          <div className="relative h-[250px] flex items-center justify-center text-[110px]" style={{ background: p0.bg }}>
            <motion.span initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>{p0.emoji}</motion.span>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: i === 0 ? app.g1 : '#0002' }} />)}</div>
          </div>
          <div className="p-4">
            <div className="text-[10px] text-black/45 font-semibold">{p0.brand}</div>
            <div className="text-[14px] font-extrabold">{p0.name}</div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[17px] font-extrabold">{p0.price}</span>
              <span className="text-[11px] text-black/35 line-through">{p0.mrp}</span>
              <span className="text-[11px] font-bold text-[#067647]">{p0.off}</span>
              <span className="ml-auto flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#12B76A] text-white">4.4<Star className="w-2.5 h-2.5 fill-white" /></span>
            </div>
            <div className="text-[11px] font-bold mt-3">{d.variantLabel}</div>
            <div className="flex gap-2 mt-1.5">
              {d.variants.map((s, i) => (
                <motion.span key={s} className="min-w-[38px] h-[32px] px-2 rounded-[10px] border text-[11px] font-bold flex items-center justify-center" initial={{ borderColor: '#D0D5DD', color: '#111', background: '#fff' }} animate={i === 2 ? { borderColor: app.g1, color: '#fff', background: app.g1 } : {}} transition={{ delay: 0.8 }}>{s}</motion.span>
              ))}
            </div>
            <div className="mt-3 rounded-[12px] bg-[#F5F6F8] p-3 text-[10.5px] space-y-1.5">
              <div className="flex items-center gap-2 font-semibold"><Truck className="w-3.5 h-3.5" style={{ color: app.g1 }} />{d.delivery}</div>
              <div className="flex items-center gap-2 font-semibold"><Store className="w-3.5 h-3.5" style={{ color: app.g1 }} />Sold by {d.seller}</div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="h-[42px] rounded-[14px] border border-black/15 text-[12px] font-bold flex items-center justify-center gap-1.5"><Heart className="w-4 h-4" />Wishlist</div>
              <PrimaryBtn app={app} pulse>Add to bag</PrimaryBtn>
            </div>
          </div>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="s2">
          <AppBar app={app} title="Checkout" sub="Step 2 of 3 · Payment" />
          <div className="p-3 space-y-2.5">
            <Card className="p-3 text-[11px] leading-snug">
              <div className="font-extrabold flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" style={{ color: app.g1 }} />Deliver to: {d.customer}</div>
              <div className="text-black/55 mt-0.5">{d.address}</div>
            </Card>
            <Card className="p-3 flex items-center gap-3">
              <span className="w-12 h-12 rounded-[10px] flex items-center justify-center text-[26px]" style={{ background: p0.bg }}>{p0.emoji}</span>
              <div className="flex-1 leading-tight text-[11px]"><div className="font-bold">{p0.name}</div><div className="text-black/50">{d.variantLabel}: {d.variants[2]} · Qty 1</div></div>
              <span className="text-[12px] font-extrabold">{p0.price}</span>
            </Card>
            <Card className="p-3.5">
              {['UPI', 'Cards & net banking', 'Cash on delivery'].map((m, i) => (
                <motion.div key={m} className="flex items-center justify-between py-2 px-2 rounded-[10px] text-[11.5px] font-semibold" initial={{ background: '#fff' }} animate={{ background: i === 2 ? `${app.g1}12` : '#fff' }} transition={{ delay: 0.6 }}>
                  <span>{m}</span>
                  <span className="w-4 h-4 rounded-full border-2 flex items-center justify-center" style={{ borderColor: i === 2 ? app.g1 : '#D0D5DD' }}>{i === 2 && <span className="w-2 h-2 rounded-full" style={{ background: app.g1 }} />}</span>
                </motion.div>
              ))}
            </Card>
            <Card className="p-3.5"><BillRows rows={d.bill} total={d.total} /></Card>
            <PrimaryBtn app={app} pulse>Place order</PrimaryBtn>
          </div>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="s3">
          <Toast show>Order placed · #{d.orderId}</Toast>
          <AppBar app={app} title="Track order" sub={`#${d.orderId}`} />
          <div className="p-3 space-y-2.5">
            <Card className="p-3 flex items-center gap-3">
              <span className="w-12 h-12 rounded-[10px] flex items-center justify-center text-[26px]" style={{ background: p0.bg }}>{p0.emoji}</span>
              <div className="flex-1 leading-tight text-[11px]"><div className="font-bold">{p0.name}</div><div className="text-[#067647] font-bold">{d.eta}</div></div>
            </Card>
            <Card className="p-4">
              {['Order confirmed', 'Packed by seller', 'Shipped', 'Out for delivery', 'Delivered'].map((s, i) => {
                const done = i < 3;
                const cur = i === 3;
                return (
                  <div key={s} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <motion.span className="w-5 h-5 rounded-full flex items-center justify-center" initial={{ background: '#E4E7EC' }} animate={{ background: done || cur ? '#12B76A' : '#E4E7EC' }} transition={{ delay: 0.2 + i * 0.25 }}>
                        {done && <Check className="w-3 h-3 text-white" />}
                        {cur && <span className="w-2 h-2 rounded-full bg-white animate-pulse" />}
                      </motion.span>
                      {i < 4 && <span className="w-[2px] h-6" style={{ background: done ? '#12B76A' : '#E4E7EC' }} />}
                    </div>
                    <div className="text-[11.5px] leading-tight pt-0.5">
                      <div className={cur ? 'font-extrabold' : 'font-semibold text-black/75'}>{s}</div>
                      {cur && <div className="text-[10px] text-black/50">Agent: {d.agent} · OTP {d.otp}</div>}
                    </div>
                  </div>
                );
              })}
            </Card>
            <Card className="p-3 flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: app.g1 }} />
              <div className="leading-tight text-[11px]"><div className="font-bold">Delivering to {d.customer}</div><div className="text-black/50">{d.address}</div></div>
            </Card>
          </div>
          <BottomBar className="grid grid-cols-2 gap-2 space-y-0">
            <OutlineBtn>Need help?</OutlineBtn>
            <OutlineBtn>View invoice</OutlineBtn>
          </BottomBar>
        </Scene>
      )}
    </div>
  );
}

/* ================================ POS ============================== */
function QrGlyph({ size = 150, seed = 7 }) {
  const n = 21;
  const cells = [];
  let s = seed;
  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      s = (s * 9301 + 49297) % 233280;
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      if (!finder && s / 233280 > 0.52) cells.push([x, y]);
    }
  }
  const F = ({ x, y }) => (
    <g>
      <rect x={x} y={y} width="7" height="7" fill="#111" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#111" />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" aria-hidden="true">
      <rect width={n} height={n} fill="#fff" />
      {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#111" />)}
      <F x={0} y={0} /><F x={14} y={0} /><F x={0} y={14} />
    </svg>
  );
}

export function PosScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F4F5F7]">
      {step === 0 && (
        <Scene k="pos0">
          <AppBar app={app} tone="brand" title={d.shop} sub="New bill · Counter 1" back={false} right={<ScanLine className="w-5 h-5" />} />
          <div className="relative h-[230px] bg-[#16181D] flex items-center justify-center overflow-hidden">
            <div className="relative w-[190px] h-[120px] rounded-[14px] border-2 border-white/70">
              <div className="absolute inset-3 flex items-end justify-center gap-[3px]">
                {Array.from({ length: 26 }).map((_, i) => <span key={i} className="bg-white/80" style={{ width: i % 3 ? 2 : 4, height: '70%' }} />)}
              </div>
              <motion.span className="absolute left-2 right-2 h-[2px] rounded-full" style={{ background: app.g1, boxShadow: `0 0 14px 3px ${app.g1}` }} animate={{ top: ['10%', '88%', '10%'] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }} />
            </div>
            <span className="absolute bottom-3 text-[10.5px] text-white/70 font-semibold">Point camera at barcode</span>
          </div>
          <div className="p-3 space-y-2">
            {d.items.slice(0, 3).map((it, i) => (
              <motion.div key={it.name} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.55 }}>
                <Card className="px-3 py-2.5 flex items-center justify-between text-[11.5px]">
                  <span className="font-semibold">{it.name}</span>
                  <span className="font-extrabold tabular-nums">{it.qty} × {it.price}</span>
                </Card>
              </motion.div>
            ))}
          </div>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="pos1">
          <AppBar app={app} title={`Bill #${d.billNo}`} sub={`${d.items.length} items · ${d.customer}`} />
          <div className="p-3 space-y-2.5">
            <Card className="p-3">
              <div className="grid grid-cols-[1fr_auto_auto] gap-x-3 text-[9.5px] font-bold text-black/40 uppercase pb-1.5 border-b border-black/5">
                <span>Item</span><span>Qty</span><span className="text-right">Amount</span>
              </div>
              {d.items.map((it, i) => (
                <motion.div key={it.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 + i * 0.08 }} className="grid grid-cols-[1fr_auto_auto] gap-x-3 text-[11px] py-1.5 border-b border-black/5 last:border-0">
                  <span className="font-semibold truncate">{it.name}</span><span className="tabular-nums">{it.qty}</span><span className="text-right font-bold tabular-nums">{it.amount}</span>
                </motion.div>
              ))}
            </Card>
            <Card className="p-3.5"><BillRows rows={d.bill} total={d.total} /></Card>
            <div className="grid grid-cols-3 gap-2">
              {['Cash', 'UPI', 'Credit'].map((m, i) => (
                <span key={m} className="h-[38px] rounded-[12px] text-[11.5px] font-bold flex items-center justify-center" style={i === 1 ? { background: app.g1, color: '#fff' } : { background: '#fff', border: '1px solid #0001' }}>{m}</span>
              ))}
            </div>
          </div>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="pos2" className="bg-white">
          <div className="h-full flex flex-col items-center justify-center px-6 text-center">
            <div className="text-[11px] font-bold text-black/50">{d.shop}</div>
            <div className="text-[30px] font-extrabold tracking-tight tabular-nums">{d.total}</div>
            <div className="relative mt-4 p-3 rounded-[20px] border-2" style={{ borderColor: app.g1 }}>
              <QrGlyph size={160} />
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 text-[9.5px] font-extrabold bg-white" style={{ color: app.g1 }}>SCAN & PAY WITH ANY UPI APP</span>
            </div>
            <div className="mt-5 flex items-center gap-2 text-[11.5px] font-semibold text-black/60">
              <motion.span className="w-4 h-4 rounded-full border-2 border-t-transparent" style={{ borderColor: app.g1, borderTopColor: 'transparent' }} animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }} />
              Waiting for payment…
            </div>
            <div className="mt-2 text-[10px] text-black/40">Auto-confirms when payment lands</div>
          </div>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="pos3">
          <div className="px-4 pt-10 pb-6 text-white text-center" style={{ background: 'linear-gradient(160deg,#12B76A,#087443)' }}>
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.2 }} className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-[#12B76A]" />
            </motion.span>
            <div className="text-[18px] font-extrabold mt-3">{d.total} received</div>
            <div className="text-[10.5px] text-white/85">UPI · Bill #{d.billNo}</div>
          </div>
          <div className="p-3 space-y-2.5">
            <Card className="p-3 flex items-center gap-2.5 text-[11px] font-semibold">
              <MessageCircle className="w-4 h-4 text-[#12B76A]" />GST invoice sent to customer on WhatsApp
            </Card>
            <Card className="p-3.5">
              <div className="text-[11.5px] font-extrabold">Today at this counter</div>
              <div className="grid grid-cols-3 gap-2 mt-2 text-center">
                {d.daySales.map(([k, v]) => (
                  <div key={k} className="rounded-[10px] bg-[#F5F6F8] py-2">
                    <div className="text-[12.5px] font-extrabold tabular-nums">{v}</div>
                    <div className="text-[9px] text-black/50">{k}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <BottomBar className="grid grid-cols-2 gap-2 space-y-0">
            <OutlineBtn>Print summary</OutlineBtn>
            <PrimaryBtn app={app}>Start next bill</PrimaryBtn>
          </BottomBar>
        </Scene>
      )}
    </div>
  );
}

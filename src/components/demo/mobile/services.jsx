import React from 'react';
import { motion } from 'framer-motion';
import {
  Search, Star, Check, Calendar, Clock, MapPin, Bell, ScanLine, ArrowUpRight, ArrowDownLeft, Play, Award, Flame,
  Heart, Pill, Camera, Store, Wifi, Car, Waves, Coffee, Snowflake, Send, Users, BarChart3, Plus, Minus, ShieldCheck,
  Pause, SkipBack, SkipForward,
} from 'lucide-react';
import { AppBar, Avatar, BottomBar, Card, Chip, MiniMap, OutlineBtn, PrimaryBtn, Scene, TabBar, Toast, TypeText, grad } from '../kit';

function SuccessHero({ app, title, sub }) {
  return (
    <div className="px-4 pt-10 pb-6 text-white text-center" style={{ background: grad(app, 160) }}>
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.2 }} className="w-14 h-14 rounded-full bg-white flex items-center justify-center mx-auto">
        <Check className="w-8 h-8" style={{ color: app.g1 }} />
      </motion.span>
      <div className="text-[17px] font-extrabold mt-3">{title}</div>
      <div className="text-[10.5px] text-white/85">{sub}</div>
    </div>
  );
}

/* ============================= BOOKING ============================= */
export function BookingScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F6F7F8]">
      {step === 0 && (
        <Scene k="b0">
          <div className="px-4 pt-2 pb-4 text-white" style={{ background: grad(app, 160) }}>
            <div className="text-[10.5px] text-white/80 font-semibold flex items-center gap-1"><MapPin className="w-3 h-3" />{d.address}</div>
            <div className="text-[17px] font-extrabold mt-0.5">{d.greeting}</div>
            <div className="mt-2.5 h-[38px] rounded-[12px] bg-white px-3 flex items-center gap-2 text-[11.5px] text-black/60">
              <Search className="w-4 h-4 text-black/40" /><TypeText text={d.search} start={0.3} />
            </div>
          </div>
          <div className="p-3 space-y-2">
            <div className="text-[12px] font-extrabold px-0.5">{d.listTitle}</div>
            {d.services.map((s, i) => (
              <motion.div key={s.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.1 }}>
                <Card className="p-3 flex items-center gap-3">
                  <span className="w-12 h-12 rounded-[14px] flex items-center justify-center text-[26px]" style={{ background: `${app.g1}14` }}>{s.emoji}</span>
                  <div className="flex-1 leading-tight min-w-0">
                    <div className="text-[12px] font-bold truncate">{s.name}</div>
                    <div className="text-[10px] text-black/50 flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{s.rating} · {s.meta}</div>
                    <div className="text-[12px] font-extrabold mt-0.5">{s.price}</div>
                  </div>
                  <span className="h-[28px] px-3 rounded-[9px] text-[11px] font-extrabold flex items-center" style={i === 0 ? { background: app.g1, color: '#fff' } : { border: `1px solid ${app.g1}`, color: app.g1 }}>{i === 0 ? 'Added' : 'Add'}</span>
                </Card>
              </motion.div>
            ))}
          </div>
          <TabBar app={app} items={d.tabs || ['Home', 'Bookings', 'Offers', 'Account']} />
        </Scene>
      )}

      {step === 1 && (
        <Scene k="b1">
          <AppBar app={app} title={d.slotTitle} sub={d.services[0].name} />
          <div className="p-3 space-y-3">
            <div className="text-[11.5px] font-extrabold px-0.5">{d.month}</div>
            <div className="grid grid-cols-6 gap-1.5">
              {d.days.map(([w, n], i) => (
                <motion.div key={n} className="rounded-[12px] py-2 text-center border" initial={{ background: '#fff', color: '#111', borderColor: 'rgba(0,0,0,0.06)' }} animate={i === 1 ? { background: app.g1, color: '#fff', borderColor: app.g1 } : {}} transition={{ delay: 0.4 }}>
                  <div className="text-[9px] font-semibold opacity-70">{w}</div>
                  <div className="text-[14px] font-extrabold">{n}</div>
                </motion.div>
              ))}
            </div>
            <div className="text-[11.5px] font-extrabold px-0.5">Available slots</div>
            <div className="grid grid-cols-3 gap-1.5">
              {d.slots.map((t, i) => {
                const off = i === 1 || i === 4;
                return (
                  <motion.span
                    key={t}
                    className="h-[34px] rounded-[10px] border text-[11px] font-bold flex items-center justify-center"
                    initial={{ background: '#fff', color: off ? '#B0B5BD' : '#111', borderColor: 'rgba(0,0,0,0.08)' }}
                    animate={i === 3 ? { background: `${app.g1}14`, color: app.g1, borderColor: app.g1 } : {}}
                    transition={{ delay: 1.1 }}
                    style={off ? { textDecoration: 'line-through' } : undefined}
                  >
                    {t}
                  </motion.span>
                );
              })}
            </div>
            <Card className="p-3 flex items-center gap-3">
              <Avatar name={d.pro.name} app={app} />
              <div className="flex-1 leading-tight"><div className="text-[12px] font-bold">{d.pro.name}</div><div className="text-[10px] text-black/50">{d.pro.role} · {d.pro.exp}</div></div>
              <span className="flex items-center gap-0.5 text-[10.5px] font-extrabold"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{d.pro.rating}</span>
            </Card>
          </div>
          <BottomBar>
            <div className="flex items-center justify-between text-[10.5px]">
              <span className="text-black/50">Selected <b className="text-black">{d.days[1].join(' ')} · {d.slots[3]}</b></span>
              {d.total && <span className="font-extrabold">{d.total}</span>}
            </div>
            <PrimaryBtn app={app} pulse>{d.confirmCta}</PrimaryBtn>
          </BottomBar>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="b2">
          <SuccessHero app={app} title={d.confirmedTitle} sub={`Booking ID ${d.bookingId}`} />
          <div className="p-3 space-y-2.5">
            <Card className="p-3.5 space-y-2 text-[11px]">
              {[[Calendar, `${d.days[1][0]}, ${d.days[1][1]} ${d.month.split(' ')[0]}`], [Clock, d.slots[3]], [MapPin, d.address]].map(([I, v]) => (
                <div key={v} className="flex items-center gap-2 font-semibold"><I className="w-3.5 h-3.5" style={{ color: app.g1 }} />{v}</div>
              ))}
            </Card>
            <Card className="p-3 flex items-center gap-3">
              <Avatar name={d.pro.name} app={app} />
              <div className="flex-1 leading-tight"><div className="text-[12px] font-bold">{d.pro.name}</div><div className="text-[10px] text-black/50">{d.pro.jobs}</div></div>
              <ShieldCheck className="w-5 h-5 text-[#12B76A]" />
            </Card>
            <Card className="p-3 flex items-center justify-between text-[11.5px]">
              <span className="font-semibold">Amount</span><span className="font-extrabold">{d.total}</span>
            </Card>
            <div className="text-[10px] text-black/45 text-center px-4">Reminder will be sent on SMS and WhatsApp 1 hour before.</div>
          </div>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="b3">
          {d.finalMap ? (
            <>
              <MiniMap app={app} height={330} vehicle="bike" route="b" duration={7} />
              <div className="absolute inset-x-0 bottom-0 top-[300px] rounded-t-[24px] bg-white px-4 pt-4 shadow-[0_-12px_30px_-10px_rgba(0,0,0,0.25)]">
                <div className="text-[15px] font-extrabold">{d.finalTitle}</div>
                <div className="text-[10.5px] text-black/50">{d.finalSub}</div>
                <Card className="p-3 mt-3 flex items-center gap-3">
                  <Avatar name={d.pro.name} app={app} />
                  <div className="flex-1 leading-tight"><div className="text-[12px] font-bold">{d.pro.name}</div><div className="text-[10px] text-black/50">OTP to start: {d.otp}</div></div>
                  <span className="text-[10.5px] font-extrabold px-2.5 py-1.5 rounded-[10px] text-white" style={{ background: app.g1 }}>Call</span>
                </Card>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center px-6 text-center bg-white">
              <Avatar name={d.pro.name} app={app} size={64} />
              <div className="text-[16px] font-extrabold mt-3">{d.finalTitle}</div>
              <div className="text-[11px] text-black/50">{d.finalSub}</div>
              <div className="flex gap-1.5 mt-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.span key={i} initial={{ scale: 0.4, opacity: 0.3 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 + i * 0.18, type: 'spring' }}>
                    <Star className="w-8 h-8 fill-amber-400 text-amber-400" />
                  </motion.span>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-1.5 mt-4">
                {d.tags.map((t) => <Chip key={t} app={app} active>{t}</Chip>)}
              </div>
              <PrimaryBtn app={app} className="w-full mt-6">Submit review</PrimaryBtn>
            </div>
          )}
        </Scene>
      )}
    </div>
  );
}

/* ============================== WALLET ============================= */
export function WalletScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F6F7F8]">
      {step === 0 && (
        <Scene k="w0">
          <div className="px-4 pt-3 pb-16 text-white" style={{ background: '#0F1115' }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><Avatar name={d.user} app={app} size={30} /><div className="leading-tight"><div className="text-[10px] text-white/55">Welcome back</div><div className="text-[12.5px] font-bold">{d.user}</div></div></div>
              <Bell className="w-4 h-4 text-white/80" />
            </div>
          </div>
          <div className="px-3 -mt-12 space-y-2.5">
            <Card className="p-4 text-white border-0 relative overflow-hidden" style={{ background: grad(app, 130) }}>
              <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-white/10" />
              <div className="text-[10px] text-white/80 font-semibold">{d.balanceLabel}</div>
              <motion.div className="text-[26px] font-extrabold tracking-tight tabular-nums" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>{d.balance}</motion.div>
              <div className="text-[10px] text-white/80 mt-1">{d.balanceSub}</div>
            </Card>
            <Card className="p-3 grid grid-cols-4 gap-1">
              {d.actions.map((a, i) => (
                <motion.div key={a} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + i * 0.07 }} className="flex flex-col items-center gap-1">
                  <span className="w-11 h-11 rounded-[14px] flex items-center justify-center" style={{ background: i === 0 ? app.g1 : `${app.g1}14` }}>
                    {i === 0 ? <ScanLine className="w-5 h-5 text-white" /> : <span className="w-4 h-4 rounded-[5px]" style={{ background: app.g1, opacity: 0.8 }} />}
                  </span>
                  <span className="text-[9.5px] font-semibold text-center leading-tight">{a}</span>
                </motion.div>
              ))}
            </Card>
            <Card className="p-3">
              <div className="text-[11.5px] font-extrabold mb-2">{d.peopleTitle}</div>
              <div className="flex justify-between">
                {d.people.map((p) => (
                  <div key={p} className="flex flex-col items-center gap-1"><Avatar name={p} app={app} size={36} /><span className="text-[9.5px] font-semibold">{p.split(' ')[0]}</span></div>
                ))}
              </div>
            </Card>
            <Card className="p-3 flex items-center gap-2 text-[11px] font-semibold"><ShieldCheck className="w-4 h-4 text-[#12B76A]" />{d.trustLine}</Card>
          </div>
        </Scene>
      )}

      {step === 1 && (d.variant === 'ledger' ? (
        <Scene k="w1l">
          <AppBar app={app} title={d.ledgerTitle} sub={d.ledgerSub} />
          <div className="p-3 space-y-2">
            <Card className="p-3 grid grid-cols-2 gap-2 text-center">
              <div><div className="text-[9.5px] text-black/50">{d.getLabel}</div><div className="text-[15px] font-extrabold text-[#D92D20]">{d.willGet}</div></div>
              <div><div className="text-[9.5px] text-black/50">{d.giveLabel}</div><div className="text-[15px] font-extrabold text-[#067647]">{d.willGive}</div></div>
            </Card>
            {d.parties.map(([n, v, t], i) => (
              <motion.div key={n} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
                <Card className="px-3 py-2.5 flex items-center gap-3">
                  <Avatar name={n} app={app} size={32} />
                  <div className="flex-1 leading-tight"><div className="text-[11.5px] font-bold">{n}</div><div className="text-[9.5px] text-black/45">{t}</div></div>
                  <span className="text-[12px] font-extrabold tabular-nums" style={{ color: v.startsWith('+') ? '#067647' : '#D92D20' }}>{v.replace('+', '')}</span>
                </Card>
              </motion.div>
            ))}
          </div>
        </Scene>
      ) : (
        <Scene k="w1" className="bg-[#0F1115]">
          <div className="h-full flex flex-col items-center justify-center text-white">
            <div className="relative w-[200px] h-[200px]">
              {[['top-0 left-0', 'border-t-4 border-l-4 rounded-tl-[18px]'], ['top-0 right-0', 'border-t-4 border-r-4 rounded-tr-[18px]'], ['bottom-0 left-0', 'border-b-4 border-l-4 rounded-bl-[18px]'], ['bottom-0 right-0', 'border-b-4 border-r-4 rounded-br-[18px]']].map(([pos, b]) => (
                <span key={pos} className={`absolute w-10 h-10 ${pos} ${b}`} style={{ borderColor: app.g1 }} />
              ))}
              <div className="absolute inset-6 rounded-[10px] bg-white/90 p-3 grid grid-cols-7 gap-[2px]">
                {Array.from({ length: 49 }).map((_, i) => <span key={i} className="rounded-[1px]" style={{ background: (i * 7 + (i % 5)) % 3 ? '#111' : 'transparent' }} />)}
              </div>
              <motion.span className="absolute left-3 right-3 h-[3px] rounded-full" style={{ background: app.g1, boxShadow: `0 0 18px 4px ${app.g1}` }} animate={{ top: ['8%', '90%', '8%'] }} transition={{ repeat: Infinity, duration: 1.8 }} />
            </div>
            <div className="text-[13px] font-bold mt-6">Scan any UPI QR</div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="mt-5 mx-6 rounded-[16px] bg-white text-black px-3 py-2.5 flex items-center gap-3 w-[250px]">
              <Avatar name={d.payee} app={app} size={34} />
              <div className="leading-tight flex-1"><div className="text-[11.5px] font-bold">{d.payee}</div><div className="text-[9.5px] text-black/50">{d.payeeId}</div></div>
              <Check className="w-4 h-4 text-[#12B76A]" />
            </motion.div>
          </div>
        </Scene>
      ))}

      {step === 2 && (
        <Scene k="w2" className="bg-white">
          <AppBar app={app} title={d.payTitle} sub={d.payee} />
          <div className="flex flex-col items-center pt-5">
            <Avatar name={d.payee} app={app} size={52} />
            <div className="text-[12px] font-bold mt-2">{d.payee}</div>
            <div className="text-[36px] font-extrabold tracking-tight mt-2 tabular-nums">
              <TypeText text={d.amount} start={0.2} speed={0.12} />
            </div>
            <span className="mt-1 px-3 py-1 rounded-full bg-[#F2F4F7] text-[10.5px] font-semibold">{d.note}</span>
          </div>
          <div className="absolute bottom-4 inset-x-3">
            <div className="grid grid-cols-3 gap-1.5 mb-3">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((k) => (
                <span key={k} className="h-[38px] rounded-[10px] bg-[#F5F6F8] text-[15px] font-bold flex items-center justify-center">{k}</span>
              ))}
            </div>
            <PrimaryBtn app={app} pulse>{d.payCta}</PrimaryBtn>
          </div>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="w3">
          <SuccessHero app={app} title={d.doneTitle} sub={d.doneSub} />
          <div className="p-3 space-y-2">
            <div className="text-[11.5px] font-extrabold px-0.5">Recent activity</div>
            {d.txns.map(([n, v, t], i) => (
              <motion.div key={n + t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }}>
                <Card className="px-3 py-2.5 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: v.startsWith('+') ? '#ECFDF3' : '#FEF3F2' }}>
                    {v.startsWith('+') ? <ArrowDownLeft className="w-4 h-4 text-[#067647]" /> : <ArrowUpRight className="w-4 h-4 text-[#D92D20]" />}
                  </span>
                  <div className="flex-1 leading-tight"><div className="text-[11.5px] font-bold">{n}</div><div className="text-[9.5px] text-black/45">{t}</div></div>
                  <span className="text-[12px] font-extrabold tabular-nums">{v}</span>
                </Card>
              </motion.div>
            ))}
          </div>
          <BottomBar className="grid grid-cols-2 gap-2 space-y-0">
            <OutlineBtn>Share receipt</OutlineBtn>
            <PrimaryBtn app={app}>Done</PrimaryBtn>
          </BottomBar>
        </Scene>
      )}
    </div>
  );
}

/* ============================== LEARN ============================== */
export function LearnScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F6F7F8]">
      {step === 0 && (
        <Scene k="l0">
          <div className="px-4 pt-3 pb-4 bg-white">
            <div className="flex items-center justify-between">
              <div className="leading-tight"><div className="text-[10.5px] text-black/50">{d.hello}</div><div className="text-[16px] font-extrabold">{d.learner} 👋</div></div>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF4ED] text-[#C4320A] text-[10.5px] font-extrabold"><Flame className="w-3.5 h-3.5" />{d.streak}</span>
            </div>
          </div>
          <div className="p-3 space-y-2.5">
            <Card className="p-3.5 text-white border-0" style={{ background: grad(app, 130) }}>
              <div className="text-[10px] text-white/80 font-semibold">{d.continueLabel}</div>
              <div className="text-[13.5px] font-extrabold leading-tight mt-0.5">{d.current.title}</div>
              <div className="text-[10px] text-white/80 mt-0.5">{d.current.meta}</div>
              <div className="h-1.5 rounded-full bg-white/25 mt-2.5 overflow-hidden"><motion.div className="h-full bg-white rounded-full" initial={{ width: 0 }} animate={{ width: d.current.progress }} transition={{ delay: 0.3, duration: 1 }} /></div>
            </Card>
            <div className="text-[12px] font-extrabold px-0.5">{d.listTitle}</div>
            {d.items.map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }}>
                <Card className="p-3 flex items-center gap-3">
                  <span className="w-11 h-11 rounded-[12px] flex items-center justify-center text-[22px]" style={{ background: `${app.g1}14` }}>{c.emoji}</span>
                  <div className="flex-1 leading-tight min-w-0"><div className="text-[11.5px] font-bold truncate">{c.title}</div><div className="text-[9.5px] text-black/50">{c.meta}</div></div>
                  <span className="text-[10px] font-extrabold" style={{ color: app.g1 }}>{c.badge}</span>
                </Card>
              </motion.div>
            ))}
          </div>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="l1">
          <div className="relative h-[180px] bg-[#0F1115] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-60" style={{ background: `radial-gradient(60% 70% at 30% 40%, ${app.g1}77, transparent), radial-gradient(50% 60% at 80% 70%, ${app.g2}66, transparent)` }} />
            <div className="relative text-white text-center px-6">
              <div className="text-[10px] uppercase tracking-wider text-white/60 font-bold">{d.playerKicker}</div>
              <div className="text-[14px] font-extrabold leading-tight">{d.lesson}</div>
            </div>
            <motion.span className="absolute text-[9px] font-mono text-white/35" animate={{ x: [-60, 60, -20], y: [-40, 30, 50] }} transition={{ repeat: Infinity, duration: 6 }}>{d.watermark}</motion.span>
            <div className="absolute bottom-2 left-3 right-3 flex items-center gap-2">
              <Play className="w-3.5 h-3.5 text-white fill-white" />
              <div className="flex-1 h-1 rounded-full bg-white/25 overflow-hidden"><motion.div className="h-full rounded-full" style={{ background: app.g1 }} initial={{ width: '12%' }} animate={{ width: '58%' }} transition={{ duration: 2.6, ease: 'linear' }} /></div>
              <span className="text-[9px] text-white/80 font-semibold tabular-nums">{d.duration}</span>
            </div>
          </div>
          <div className="p-3 space-y-2">
            <div className="flex gap-1.5">{d.playerTabs.map((t, i) => <Chip key={t} app={app} active={i === 0}>{t}</Chip>)}</div>
            {d.lessons.map((l, i) => (
              <Card key={l} className="px-3 py-2.5 flex items-center gap-2.5" style={i === 2 ? { borderColor: app.g1, background: `${app.g1}0d` } : undefined}>
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-extrabold" style={i < 2 ? { background: '#12B76A', color: '#fff' } : i === 2 ? { background: app.g1, color: '#fff' } : { background: '#F2F4F7', color: '#666' }}>
                  {i < 2 ? <Check className="w-3.5 h-3.5" /> : i === 2 ? <Play className="w-3 h-3 fill-white" /> : i + 1}
                </span>
                <span className={`text-[11px] flex-1 ${i === 2 ? 'font-extrabold' : 'font-semibold'}`}>{l}</span>
              </Card>
            ))}
          </div>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="l2" className="bg-white">
          <AppBar app={app} title={d.quizTitle} sub="Question 4 of 10" right={<span className="text-[11px] font-extrabold tabular-nums" style={{ color: app.g1 }}>00:42</span>} />
          <div className="h-1 bg-black/5"><div className="h-full w-[40%]" style={{ background: app.g1 }} /></div>
          <div className="p-4">
            <div className="text-[14px] font-extrabold leading-snug">{d.quiz.q}</div>
            <div className="space-y-2 mt-4">
              {d.quiz.options.map((o, i) => {
                const correct = i === d.quiz.correct;
                return (
                  <motion.div key={o} className="px-3 py-3 rounded-[14px] border-2 text-[12px] font-semibold flex items-center gap-2.5" initial={{ borderColor: '#EAECF0', background: '#fff' }} animate={correct ? { borderColor: '#12B76A', background: '#ECFDF3' } : {}} transition={{ delay: 1.0 }}>
                    <span className="w-6 h-6 rounded-full bg-[#F2F4F7] flex items-center justify-center text-[10.5px] font-extrabold">{'ABCD'[i]}</span>
                    <span className="flex-1">{o}</span>
                    {correct && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.1 }}><Check className="w-4 h-4 text-[#12B76A]" /></motion.span>}
                  </motion.div>
                );
              })}
            </div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }} className="mt-4 rounded-[12px] bg-[#ECFDF3] text-[#067647] px-3 py-2.5 text-[11px] font-semibold">
              Correct! +10 XP · {d.quiz.explain}
            </motion.div>
          </div>
          <BottomBar>
            <div className="flex items-center justify-between text-[10.5px]"><span className="text-black/50">Score so far</span><span className="font-extrabold" style={{ color: app.g1 }}>3 / 4 correct</span></div>
            <PrimaryBtn app={app}>Next question</PrimaryBtn>
          </BottomBar>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="l3">
          <AppBar app={app} title={d.resultTitle} sub={d.resultSub} />
          <div className="p-3 space-y-2.5">
            <Card className="p-4 flex items-center gap-4">
              <div className="relative w-[84px] h-[84px]">
                <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90">
                  <circle cx="40" cy="40" r="34" stroke="#F2F4F7" strokeWidth="8" fill="none" />
                  <motion.circle cx="40" cy="40" r="34" stroke={app.g1} strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray="214" initial={{ strokeDashoffset: 214 }} animate={{ strokeDashoffset: 214 * (1 - d.scorePct) }} transition={{ duration: 1.4 }} />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-[17px] font-extrabold">{d.score}</span>
              </div>
              <div className="leading-tight space-y-1">
                {d.resultRows.map(([k, v]) => <div key={k} className="text-[11px]"><span className="text-black/50">{k}: </span><span className="font-extrabold">{v}</span></div>)}
              </div>
            </Card>
            <motion.div initial={{ rotateX: 70, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>
              <Card className="p-4 text-center border-2" style={{ borderColor: `${app.g1}55`, background: `linear-gradient(160deg, #fff, ${app.g1}0f)` }}>
                <Award className="w-8 h-8 mx-auto" style={{ color: app.g1 }} />
                <div className="text-[10px] uppercase tracking-wider font-bold text-black/45 mt-1">{d.certKicker}</div>
                <div className="text-[14px] font-extrabold leading-tight mt-0.5">{d.certTitle}</div>
                <div className="text-[10px] text-black/50 mt-1">{d.learner} · Verified ID {d.certId}</div>
              </Card>
            </motion.div>
          </div>
          <BottomBar className="grid grid-cols-[1fr_1.4fr] gap-2 space-y-0">
            <OutlineBtn>Next module</OutlineBtn>
            <PrimaryBtn app={app}>{d.resultCta}</PrimaryBtn>
          </BottomBar>
        </Scene>
      )}
    </div>
  );
}

/* ============================== HEALTH ============================= */
export function HealthScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F6F7F8]">
      {step === 0 && (
        <Scene k="h0">
          <div className="px-4 pt-3 pb-2"><div className="text-[10.5px] text-black/50">{d.dateLine}</div><div className="text-[17px] font-extrabold">{d.hello}</div></div>
          <div className="px-3 space-y-2.5">
            <Card className="p-4 flex items-center gap-4">
              <div className="relative w-[120px] h-[120px]">
                <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
                  {d.rings.map(([, , pct, color], i) => {
                    const r = 52 - i * 14;
                    const c = 2 * Math.PI * r;
                    return (
                      <g key={i}>
                        <circle cx="60" cy="60" r={r} stroke={`${color}22`} strokeWidth="10" fill="none" />
                        <motion.circle cx="60" cy="60" r={r} stroke={color} strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - pct) }} transition={{ duration: 1.4, delay: 0.2 + i * 0.2 }} />
                      </g>
                    );
                  })}
                </svg>
              </div>
              <div className="space-y-2">
                {d.rings.map(([label, value, , color]) => (
                  <div key={label} className="leading-tight"><div className="text-[9.5px] font-bold uppercase tracking-wide" style={{ color }}>{label}</div><div className="text-[13px] font-extrabold tabular-nums">{value}</div></div>
                ))}
              </div>
            </Card>
            <div className="grid grid-cols-2 gap-2">
              {d.tiles.map(([k, v, e]) => (
                <Card key={k} className="p-3"><div className="text-[18px]">{e}</div><div className="text-[14px] font-extrabold mt-1 tabular-nums">{v}</div><div className="text-[9.5px] text-black/50">{k}</div></Card>
              ))}
            </div>
          </div>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="h1" className="bg-[#0F1115]">
          <div className="h-full flex flex-col items-center pt-8 text-white px-5">
            <div className="text-[10.5px] uppercase tracking-wider text-white/55 font-bold">{d.workout.kicker}</div>
            <div className="text-[17px] font-extrabold mt-0.5">{d.workout.name}</div>
            <div className="relative w-[200px] h-[200px] mt-6">
              <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90">
                <circle cx="100" cy="100" r="88" stroke="#ffffff1a" strokeWidth="12" fill="none" />
                <motion.circle cx="100" cy="100" r="88" stroke={app.g1} strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray="553" initial={{ strokeDashoffset: 553 }} animate={{ strokeDashoffset: 180 }} transition={{ duration: 2.6, ease: 'linear' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-[40px] font-extrabold tabular-nums leading-none">{d.workout.time}</div>
                <div className="text-[10.5px] text-white/60 mt-1">{d.workout.reps}</div>
              </div>
            </div>
            <div className="w-full mt-8 rounded-[16px] bg-white/10 border border-white/10 px-4 py-3 flex items-center justify-between">
              <div className="leading-tight"><div className="text-[9.5px] text-white/50">Up next</div><div className="text-[12px] font-bold">{d.workout.next}</div></div>
              <Heart className="w-5 h-5 animate-pulse" style={{ color: '#F04438', fill: '#F04438' }} />
              <span className="text-[13px] font-extrabold tabular-nums">{d.workout.bpm}</span>
            </div>
          </div>
          <div className="absolute bottom-6 inset-x-0 flex items-center justify-center gap-6 text-white">
            <span className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center"><SkipBack className="w-4 h-4" /></span>
            <span className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg" style={{ background: grad(app), boxShadow: `0 10px 30px -8px ${app.g1}` }}><Pause className="w-6 h-6 fill-white" /></span>
            <span className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center"><SkipForward className="w-4 h-4" /></span>
          </div>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="h2">
          <AppBar app={app} title={d.trendTitle} sub="Last 7 days" />
          <div className="p-3 space-y-2.5">
            <Card className="p-3.5">
              <div className="flex items-end justify-between h-[120px] gap-2">
                {d.weekly.map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <motion.div className="w-full rounded-[6px]" style={{ background: grad(app, 180) }} initial={{ height: 0 }} animate={{ height: `${v}%` }} transition={{ delay: 0.15 + i * 0.07, duration: 0.6 }} />
                    <span className="text-[9px] text-black/45 font-semibold">{'MTWTFSS'[i]}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-3.5">
              <div className="flex items-center justify-between text-[11px] font-bold"><span>{d.lineTitle}</span><span style={{ color: app.g1 }}>{d.lineValue}</span></div>
              <svg viewBox="0 0 260 80" className="w-full h-[80px] mt-2">
                <motion.path d="M0 50 C 20 40, 30 60, 50 45 S 80 20, 100 38 S 130 60, 150 35 S 190 15, 210 30 S 240 50, 260 25" stroke={app.g1} strokeWidth="3" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8 }} />
              </svg>
            </Card>
            <Card className="p-3 text-[11px] font-semibold flex items-center gap-2"><BarChart3 className="w-4 h-4" style={{ color: app.g1 }} />{d.insight}</Card>
          </div>
          <TabBar app={app} items={d.tabs || ['Today', 'Workouts', 'Trends', 'Profile']} active={2} />
        </Scene>
      )}

      {step === 3 && (
        <Scene k="h3">
          <AppBar app={app} title={d.planTitle} sub="Today" />
          <div className="p-3 space-y-2">
            {d.plan.map(([name, time, e], i) => (
              <Card key={name} className="px-3 py-2.5 flex items-center gap-3">
                <span className="w-9 h-9 rounded-[12px] flex items-center justify-center text-[18px]" style={{ background: `${app.g1}14` }}>{e || <Pill className="w-4 h-4" />}</span>
                <div className="flex-1 leading-tight"><div className="text-[11.5px] font-bold">{name}</div><div className="text-[9.5px] text-black/45">{time}</div></div>
                <motion.span className="w-6 h-6 rounded-full border-2 flex items-center justify-center" initial={{ background: '#fff', borderColor: '#D0D5DD' }} animate={i < 2 ? { background: '#12B76A', borderColor: '#12B76A' } : {}} transition={{ delay: 0.5 + i * 0.4 }}>
                  {i < 2 && <Check className="w-3.5 h-3.5 text-white" />}
                </motion.span>
              </Card>
            ))}
            <Card className="p-3.5 text-white border-0" style={{ background: grad(app, 130) }}>
              <div className="text-[10px] text-white/80 font-semibold">{d.appt.kicker}</div>
              <div className="text-[13px] font-extrabold">{d.appt.title}</div>
              <div className="text-[10px] text-white/85">{d.appt.when}</div>
            </Card>
          </div>
          <BottomBar className="grid grid-cols-2 gap-2 space-y-0">
            <OutlineBtn>Add habit</OutlineBtn>
            <PrimaryBtn app={app}>{d.planCta || 'Message coach'}</PrimaryBtn>
          </BottomBar>
        </Scene>
      )}
    </div>
  );
}

/* ============================== FIELD ============================== */
export function FieldScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F4F5F7]">
      {step === 0 && (
        <Scene k="fd0">
          <AppBar app={app} tone="brand" title={`Good morning, ${d.rep}`} sub={d.territory} back={false} />
          <div className="relative">
            <MiniMap app={app} height={250} showRoute={false} moving={false} />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="absolute -inset-10 rounded-full border-2 border-dashed" style={{ borderColor: app.g1, background: `${app.g1}1a` }} />
              <span className="relative block w-4 h-4 rounded-full border-[3px] border-white" style={{ background: app.g1 }} />
            </div>
          </div>
          <div className="p-3 space-y-2.5">
            <Card className="p-3 flex items-center gap-3">
              <span className="w-12 h-12 rounded-[14px] bg-[#F2F4F7] flex items-center justify-center"><Camera className="w-5 h-5 text-black/50" /></span>
              <div className="flex-1 leading-tight text-[11px]"><div className="font-bold">Selfie + GPS check-in</div><div className="text-black/50">Inside {d.geofence} geofence</div></div>
              <Check className="w-5 h-5 text-[#12B76A]" />
            </Card>
            <PrimaryBtn app={app} pulse>Punch in · {d.punch}</PrimaryBtn>
          </div>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="fd1">
          <AppBar app={app} title={d.planTitle} sub={`${d.outlets.length} ${d.outletWord} · ${d.planSub}`} />
          <div className="p-3 space-y-2">
            {d.outlets.map((o, i) => {
              const colors = { Done: ['#ECFDF3', '#067647'], Next: [`${app.g1}18`, app.g1], Pending: ['#F2F4F7', '#475467'] };
              const [bg, fg] = colors[o.status] || colors.Pending;
              return (
                <motion.div key={o.name} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
                  <Card className="px-3 py-2.5 flex items-center gap-3" style={o.status === 'Next' ? { borderColor: app.g1 } : undefined}>
                    <span className="w-9 h-9 rounded-[12px] flex items-center justify-center" style={{ background: `${app.g1}14` }}><Store className="w-4 h-4" style={{ color: app.g1 }} /></span>
                    <div className="flex-1 leading-tight min-w-0"><div className="text-[11.5px] font-bold truncate">{o.name}</div><div className="text-[9.5px] text-black/45">{o.area} · {o.dist}</div></div>
                    <span className="text-[9.5px] font-extrabold px-2 py-1 rounded-full" style={{ background: bg, color: fg }}>{o.status}</span>
                  </Card>
                </motion.div>
              );
            })}
          </div>
          <BottomBar>
            <div className="flex items-center justify-between text-[10.5px]"><span className="text-black/50">GPS check-in required at each stop</span><span className="font-extrabold" style={{ color: app.g1 }}>{d.outlets.length} stops</span></div>
            <PrimaryBtn app={app}>Start route</PrimaryBtn>
          </BottomBar>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="fd2">
          <AppBar app={app} title={d.order.title} sub={d.order.outlet} />
          <div className="p-3 space-y-2">
            {d.order.items.map((it, i) => (
              <Card key={it.name} className="px-3 py-2.5 flex items-center gap-3">
                <div className="flex-1 leading-tight"><div className="text-[11.5px] font-bold">{it.name}</div><div className="text-[9.5px] text-black/45">{it.price} · stock {it.stock}</div></div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-[8px] bg-[#F2F4F7] flex items-center justify-center"><Minus className="w-3 h-3" /></span>
                  <motion.span className="w-6 text-center text-[12px] font-extrabold tabular-nums" initial={{ scale: 1.6, color: app.g1 }} animate={{ scale: 1, color: '#111' }} transition={{ delay: 0.3 + i * 0.2 }}>{it.qty}</motion.span>
                  <span className="w-6 h-6 rounded-[8px] flex items-center justify-center text-white" style={{ background: app.g1 }}><Plus className="w-3 h-3" /></span>
                </div>
              </Card>
            ))}
            <Card className="p-3 text-[11px] font-semibold flex items-center gap-2" style={{ background: '#ECFDF3', borderColor: '#ABEFC6', color: '#067647' }}>
              <Check className="w-4 h-4" />{d.order.scheme}
            </Card>
            <Card className="p-3 flex items-center justify-between"><span className="text-[11.5px] font-semibold">Order value</span><span className="text-[15px] font-extrabold">{d.order.total}</span></Card>
            <PrimaryBtn app={app} pulse>{d.order.cta}</PrimaryBtn>
          </div>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="fd3">
          <Toast show>All data synced to head office</Toast>
          <AppBar app={app} title="Day summary" sub={d.summaryDate} />
          <div className="p-3 grid grid-cols-2 gap-2">
            {d.summary.map(([k, v], i) => (
              <motion.div key={k} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + i * 0.1 }}>
                <Card className="p-3.5"><div className="text-[18px] font-extrabold tabular-nums" style={{ color: i === 0 ? app.g1 : '#111' }}>{v}</div><div className="text-[10px] text-black/50 font-semibold">{k}</div></Card>
              </motion.div>
            ))}
          </div>
          <div className="px-3"><Card className="overflow-hidden"><MiniMap app={app} height={150} route="c" moving={false} /></Card></div>
          <BottomBar className="grid grid-cols-2 gap-2 space-y-0">
            <OutlineBtn>Add note</OutlineBtn>
            <PrimaryBtn app={app}>Submit day report</PrimaryBtn>
          </BottomBar>
        </Scene>
      )}
    </div>
  );
}

/* =============================== STAY ============================== */
const AMENITY = { Wifi, Parking: Car, Pool: Waves, Breakfast: Coffee, AC: Snowflake, Security: ShieldCheck };

export function StayScreen({ app, step }) {
  const d = app.data;
  const l0 = d.listings[0];
  return (
    <div className="absolute inset-0 bg-[#F6F7F8]">
      {step === 0 && (
        <Scene k="st0">
          <div className="px-3 pt-2 pb-2 bg-white">
            <div className="h-[44px] rounded-full border border-black/10 shadow-sm px-4 flex items-center gap-2.5">
              <Search className="w-4 h-4" style={{ color: app.g1 }} />
              <div className="leading-tight text-[11px]"><div className="font-bold"><TypeText text={d.query} start={0.2} /></div><div className="text-black/45 text-[9.5px]">{d.querySub}</div></div>
            </div>
            <div className="flex gap-1.5 mt-2">{d.filters.map((f, i) => <Chip key={f} app={app} active={i === 0}>{f}</Chip>)}</div>
          </div>
          <div className="p-3 space-y-2.5">
            {d.listings.map((l, i) => (
              <motion.div key={l.name} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.12 }}>
                <Card className="overflow-hidden">
                  <div className="relative h-[112px] flex items-center justify-center text-[50px]" style={{ background: l.bg }}>
                    {l.emoji}
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 text-[9.5px] font-extrabold">{l.tag}</span>
                    <Heart className="absolute top-2 right-2 w-4 h-4 text-white" />
                  </div>
                  <div className="px-3 py-2 flex items-start justify-between">
                    <div className="leading-tight"><div className="text-[12px] font-extrabold">{l.name}</div><div className="text-[10px] text-black/50">{l.place}</div></div>
                    <div className="text-right leading-tight"><div className="text-[12.5px] font-extrabold">{l.price}</div><div className="text-[9.5px] text-black/45">{d.unit}</div></div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="st1" className="bg-white">
          <div className="relative h-[220px] flex items-center justify-center text-[90px]" style={{ background: l0.bg }}>
            <motion.span initial={{ scale: 0.85 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>{l0.emoji}</motion.span>
            <span className="absolute bottom-3 right-3 px-2 py-1 rounded-full bg-black/60 text-white text-[9.5px] font-bold">1 / 18 photos</span>
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between">
              <div className="leading-tight"><div className="text-[15px] font-extrabold">{l0.name}</div><div className="text-[10.5px] text-black/50">{l0.place}</div></div>
              <span className="flex items-center gap-0.5 text-[11px] font-extrabold"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />{l0.rating}</span>
            </div>
            <div className="text-[11.5px] font-extrabold mt-3">{d.featuresTitle}</div>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {d.amenities.map((a, i) => {
                const I = AMENITY[a] || Check;
                return (
                  <motion.div key={a} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06 }} className="rounded-[12px] bg-[#F5F6F8] py-2 flex flex-col items-center gap-1">
                    <I className="w-4 h-4" style={{ color: app.g1 }} /><span className="text-[9.5px] font-semibold">{a}</span>
                  </motion.div>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-3 rounded-[14px] border border-black/5 p-3">
              <Avatar name={d.host} app={app} />
              <div className="leading-tight text-[11px]"><div className="font-bold">{d.hostLabel}: {d.host}</div><div className="text-black/50">{d.hostMeta}</div></div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="leading-tight"><span className="text-[16px] font-extrabold">{l0.price}</span><span className="text-[10px] text-black/50"> {d.unit}</span></div>
              <PrimaryBtn app={app} className="px-5" pulse>{d.detailCta}</PrimaryBtn>
            </div>
          </div>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="st2" className="bg-white">
          <AppBar app={app} title={d.dateTitle} sub={d.month} />
          <div className="p-4">
            <div className="grid grid-cols-7 gap-y-1.5 text-center text-[9.5px] font-bold text-black/40">{'MTWTFSS'.split('').map((c, i) => <span key={i}>{c}</span>)}</div>
            <div className="grid grid-cols-7 gap-y-1.5 mt-1.5 text-center">
              {Array.from({ length: 35 }).map((_, i) => {
                const day = i - (d.firstCol ?? 4) + 1;
                const valid = day >= 1 && day <= 31;
                const [a, b] = d.range;
                const inRange = day >= a && day <= b;
                const edge = day === a || day === b;
                return (
                  <motion.span
                    key={i}
                    className="h-[32px] flex items-center justify-center text-[11px] font-bold"
                    initial={{ background: 'rgba(0,0,0,0)', color: valid ? (day < 8 ? '#B0B5BD' : '#111') : 'transparent' }}
                    animate={valid && inRange ? { background: edge ? app.g1 : `${app.g1}22`, color: edge ? '#fff' : '#111' } : {}}
                    transition={{ delay: 0.5 + (day - a) * 0.15 }}
                    style={{ borderRadius: edge ? 10 : 0 }}
                  >
                    {valid ? day : ''}
                  </motion.span>
                );
              })}
            </div>
            <Card className="p-3 mt-4 flex items-center justify-between">
              <div className="leading-tight text-[11px]"><div className="font-bold flex items-center gap-1.5"><Users className="w-3.5 h-3.5" style={{ color: app.g1 }} />{d.guestsLabel}</div><div className="text-black/50">{d.guests}</div></div>
              <div className="flex items-center gap-2"><span className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center"><Minus className="w-3 h-3" /></span><span className="text-[12px] font-extrabold">2</span><span className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center"><Plus className="w-3 h-3" /></span></div>
            </Card>
          </div>
          <BottomBar>
            <PrimaryBtn app={app} pulse>{d.dateCta}</PrimaryBtn>
          </BottomBar>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="st3">
          <SuccessHero app={app} title={d.doneTitle} sub={`Booking ${d.bookingId}`} />
          <div className="p-3 space-y-2.5">
            <Card className="p-3 flex items-center gap-3">
              <span className="w-14 h-14 rounded-[12px] flex items-center justify-center text-[28px]" style={{ background: l0.bg }}>{l0.emoji}</span>
              <div className="flex-1 leading-tight text-[11px]"><div className="font-extrabold">{l0.name}</div><div className="text-black/50">{d.doneWhen}</div></div>
            </Card>
            <Card className="p-3.5 space-y-1.5 text-[11px]">
              {d.doneRows.map(([k, v]) => <div key={k} className="flex justify-between"><span className="text-black/55">{k}</span><span className="font-bold">{v}</span></div>)}
            </Card>
            <Card className="p-3 flex items-center gap-2 text-[11px] font-semibold"><Send className="w-4 h-4" style={{ color: app.g1 }} />{d.doneNote}</Card>
          </div>
        </Scene>
      )}
    </div>
  );
}

/* =============================== CHAT ============================== */
export function ChatScreen({ app, step }) {
  const d = app.data;
  const shown = step === 1 ? 3 : step === 2 ? 5 : d.messages.length;
  return (
    <div className="absolute inset-0 bg-[#F4F5F7]">
      {step === 0 ? (
        <Scene k="c0" className="bg-white">
          <div className="px-4 pt-2 pb-2 flex items-center justify-between">
            <span className="text-[17px] font-extrabold grade-text" style={{ '--g1': app.g1, '--g2': app.g2 }}>{app.name}</span>
            <Search className="w-4 h-4" />
          </div>
          <div className="flex gap-3 px-4 pb-3 overflow-hidden">
            {d.stories.map((s, i) => (
              <div key={s} className="flex flex-col items-center gap-1">
                <span className="p-[2px] rounded-full" style={{ background: i < 3 ? grad(app) : '#E4E7EC' }}><span className="block p-[2px] rounded-full bg-white"><Avatar name={s} app={app} size={40} /></span></span>
                <span className="text-[9.5px] font-semibold">{s.split(' ')[0]}</span>
              </div>
            ))}
          </div>
          <div className="px-2">
            {d.chats.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.07 }} className="flex items-center gap-3 px-2 py-2.5 rounded-[12px]" style={i === 0 ? { background: `${app.g1}0f` } : undefined}>
                <Avatar name={c.name} app={app} size={40} />
                <div className="flex-1 min-w-0 leading-tight"><div className="text-[12px] font-bold truncate">{c.name}</div><div className="text-[10.5px] text-black/50 truncate">{c.last}</div></div>
                <div className="flex flex-col items-end gap-1"><span className="text-[9px] text-black/40">{c.time}</span>{c.unread > 0 && <span className="min-w-[18px] h-[18px] px-1 rounded-full text-white text-[9.5px] font-extrabold flex items-center justify-center" style={{ background: app.g1 }}>{c.unread}</span>}</div>
              </motion.div>
            ))}
          </div>
          <TabBar app={app} items={d.tabs || ['Chats', 'Notices', 'Payments', 'Profile']} />
        </Scene>
      ) : (
        <div className="absolute inset-0">
          <AppBar app={app} title={d.room} sub={d.members} right={<Users className="w-4 h-4" />} />
          {d.pinned && (
            <div className="absolute top-[54px] left-3 right-3 z-10 rounded-[12px] bg-white border border-black/5 shadow-sm px-3 py-2 flex items-center gap-2 text-[10.5px]">
              <span className="w-1 self-stretch rounded-full" style={{ background: app.g1 }} />
              <span className="min-w-0"><span className="block font-extrabold" style={{ color: app.g1 }}>Pinned</span><span className="block truncate text-black/60">{d.pinned}</span></span>
            </div>
          )}
          <div className={`absolute inset-x-0 bottom-[70px] px-3 flex flex-col justify-end gap-2 overflow-hidden ${d.pinned ? 'top-[108px]' : 'top-[56px]'}`}>
            <div className="self-center px-2.5 py-0.5 rounded-full bg-black/[0.06] text-[9px] font-semibold text-black/45">Today</div>
            {d.messages.slice(0, shown).map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: i >= shown - 2 ? 0.25 * (i - (shown - 2)) + 0.2 : 0 }} className={`flex ${m.me ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[78%] rounded-[16px] px-3 py-2 text-[11.5px] leading-snug ${m.me ? 'text-white rounded-br-[4px]' : 'bg-white rounded-bl-[4px] border border-black/5'}`} style={m.me ? { background: grad(app, 120) } : undefined}>
                  {!m.me && <div className="text-[9.5px] font-extrabold mb-0.5" style={{ color: app.g1 }}>{m.from}</div>}
                  {m.text}
                  <div className={`text-[8.5px] mt-0.5 text-right ${m.me ? 'text-white/70' : 'text-black/35'}`}>{m.time}</div>
                </div>
              </motion.div>
            ))}
            {step === 3 && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
                <Card className="p-3">
                  <div className="text-[11.5px] font-extrabold">{d.card.title}</div>
                  <div className="text-[9.5px] text-black/45 mb-2">{d.card.sub}</div>
                  {d.card.options.map(([o, pct], i) => (
                    <div key={o} className="relative h-[28px] rounded-[9px] bg-[#F2F4F7] overflow-hidden mb-1.5 text-[10.5px] font-semibold">
                      <motion.div className="absolute inset-y-0 left-0" style={{ background: i === 0 ? `${app.g1}40` : '#E4E7EC' }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.9 + i * 0.1, duration: 0.6 }} />
                      <span className="relative px-2.5 h-full flex items-center justify-between"><span>{o}</span><span>{pct}%</span></span>
                    </div>
                  ))}
                </Card>
              </motion.div>
            )}
            {step < 3 && (
              <div className="flex justify-start">
                <div className="bg-white border border-black/5 rounded-[16px] rounded-bl-[4px] px-3 py-2.5 flex gap-1">
                  {[0, 1, 2].map((i) => <motion.span key={i} className="w-1.5 h-1.5 rounded-full bg-black/40" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }} />)}
                </div>
              </div>
            )}
          </div>
          <div className="absolute bottom-4 left-3 right-3 h-[44px] rounded-full bg-white border border-black/10 px-4 flex items-center justify-between text-[11px] text-black/40">
            <span>Type a message</span>
            <span className="w-8 h-8 -mr-2 rounded-full flex items-center justify-center text-white" style={{ background: grad(app) }}><Send className="w-3.5 h-3.5" /></span>
          </div>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import {
  Bike, Car, Truck, Bus, Phone, MessageCircle, ShieldAlert, Share2, Star, Navigation, MapPin, Clock,
  Wallet, Package, Check, Power, BellRing, Camera, Home, Briefcase, Plane, ChevronRight,
} from 'lucide-react';
import { AppBar, Avatar, Card, Chip, MiniMap, PrimaryBtn, Scene, Toast, TypeText, grad } from '../kit';

const VEHICLE_ICON = { bike: Bike, auto: Car, car: Car, suv: Car, truck: Truck, bus: Bus, parcel: Package };

function Sheet({ children, className = '', style }) {
  return (
    <div className={`absolute inset-x-0 bottom-0 z-10 rounded-t-[24px] bg-white shadow-[0_-12px_30px_-10px_rgba(0,0,0,0.25)] px-4 pt-2.5 pb-6 ${className}`} style={style}>
      <div className="w-10 h-1 rounded-full bg-black/10 mx-auto mb-3" />
      {children}
    </div>
  );
}

function PlaceRow({ color, label, value, typed }) {
  return (
    <div className="flex items-center gap-2.5 py-2">
      <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color, boxShadow: `0 0 0 4px ${color}22` }} />
      <div className="min-w-0 flex-1">
        <div className="text-[9px] uppercase tracking-wide text-black/40 font-bold">{label}</div>
        <div className="text-[12px] font-semibold truncate">{typed ? <TypeText text={value} /> : value}</div>
      </div>
    </div>
  );
}

/* ============================== RIDE ============================== */
export function RideScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0">
      {step === 0 && (
        <Scene k="r0">
          <MiniMap app={app} height={608} moving={false} showRoute={false} />
          <div className="absolute top-3 left-3 right-3 z-10">
            <Card className="px-3 py-1">
              <PlaceRow color="#12B76A" label="Pickup" value={d.pickup} />
              <div className="h-px bg-black/5 ml-5" />
              <PlaceRow color={app.g1} label="Drop" value={d.drop} typed />
            </Card>
          </div>
          <motion.div className="absolute left-1/2 top-[45%] -translate-x-1/2 z-10" animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>
            <MapPin className="w-9 h-9 drop-shadow" style={{ color: app.g1, fill: '#fff' }} />
          </motion.div>
          <Sheet>
            <div className="text-[15px] font-extrabold">{d.greeting || 'Where are you going?'}</div>
            <div className="flex gap-2 mt-3">
              <Chip app={app}><Home className="w-3 h-3" />Home</Chip>
              <Chip app={app}><Briefcase className="w-3 h-3" />Office</Chip>
              <Chip app={app}><Plane className="w-3 h-3" />Airport</Chip>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3">
              {d.options.map((o) => {
                const I = VEHICLE_ICON[o.icon] || Car;
                return (
                  <div key={o.name} className="rounded-[14px] bg-[#F5F6F8] py-2.5 flex flex-col items-center gap-1">
                    <I className="w-5 h-5" style={{ color: app.g1 }} />
                    <span className="text-[10.5px] font-bold">{o.name}</span>
                  </div>
                );
              })}
            </div>
          </Sheet>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="r1">
          <MiniMap app={app} height={300} moving={false} />
          <Sheet className="top-[270px]">
            <div className="flex items-center justify-between">
              <div className="text-[14px] font-extrabold">Choose a ride</div>
              <span className="text-[10px] font-semibold text-black/50">{d.distance}</span>
            </div>
            <div className="mt-2.5 space-y-2">
              {d.options.map((o, i) => {
                const I = VEHICLE_ICON[o.icon] || Car;
                const sel = i === 1;
                return (
                  <motion.div
                    key={o.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    className="flex items-center gap-3 rounded-[14px] px-3 py-2.5 border"
                    style={sel ? { borderColor: app.g1, background: `${app.g1}10` } : { borderColor: 'rgba(0,0,0,0.06)' }}
                  >
                    <span className="w-9 h-9 rounded-[12px] flex items-center justify-center" style={{ background: sel ? app.g1 : '#F2F3F5' }}>
                      <I className="w-5 h-5" style={{ color: sel ? '#fff' : '#444' }} />
                    </span>
                    <div className="flex-1 leading-tight">
                      <div className="text-[12px] font-bold">{o.name} <span className="text-black/40 font-semibold">· {o.seats}</span></div>
                      <div className="text-[10px] text-black/50">{o.eta}</div>
                    </div>
                    <div className="text-right leading-tight">
                      <div className="text-[13px] font-extrabold">{o.fare}</div>
                      {o.strike && <div className="text-[9.5px] text-black/35 line-through">{o.strike}</div>}
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-3 text-[10.5px] font-semibold">
              <span className="flex items-center gap-1.5"><Wallet className="w-3.5 h-3.5" style={{ color: app.g1 }} />{d.payment}</span>
              <span style={{ color: app.g1 }}>Apply coupon</span>
            </div>
            <PrimaryBtn app={app} className="mt-3" pulse>Book {d.options[1].name}</PrimaryBtn>
          </Sheet>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="r2">
          <Toast show>{d.assignedToast}</Toast>
          <MiniMap app={app} height={330} route="b" vehicle={d.options[1].icon === 'bike' ? 'bike' : 'car'} duration={6} />
          <Sheet className="top-[300px]">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[14px] font-extrabold">Arriving in {d.arrive}</div>
                <div className="text-[10px] text-black/50">Share OTP to start the trip</div>
              </div>
              <div className="flex gap-1">
                {d.otp.split('').map((c, i) => (
                  <span key={i} className="w-6 h-7 rounded-[7px] text-white text-[13px] font-extrabold flex items-center justify-center" style={{ background: grad(app) }}>{c}</span>
                ))}
              </div>
            </div>
            <Card className="mt-3 p-3 flex items-center gap-3">
              <Avatar name={d.driver.name} app={app} size={40} />
              <div className="flex-1 leading-tight">
                <div className="text-[12.5px] font-bold">{d.driver.name}</div>
                <div className="text-[10px] text-black/50 flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{d.driver.rating} · {d.driver.vehicle}</div>
                <div className="mt-1 inline-block px-1.5 py-[1px] rounded border border-black/20 bg-[#FFF8D6] text-[10px] font-extrabold tracking-wide">{d.driver.plate}</div>
              </div>
            </Card>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="h-[38px] rounded-[12px] bg-[#F2F4F7] flex items-center justify-center gap-1.5 text-[11.5px] font-bold"><Phone className="w-4 h-4" />Call</div>
              <div className="h-[38px] rounded-[12px] bg-[#F2F4F7] flex items-center justify-center gap-1.5 text-[11.5px] font-bold"><MessageCircle className="w-4 h-4" />Chat</div>
            </div>
          </Sheet>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="r3">
          <MiniMap app={app} height={608} vehicle={d.options[1].icon === 'bike' ? 'bike' : 'car'} duration={8} />
          <div className="absolute top-3 left-3 right-3 z-10 rounded-[14px] text-white px-3 py-2.5 flex items-center gap-2 shadow-lg" style={{ background: grad(app) }}>
            <Navigation className="w-4 h-4" />
            <div className="flex-1 text-[11.5px] font-bold">On trip · reaching in {d.tripEta}</div>
            <Share2 className="w-4 h-4" />
          </div>
          <Sheet>
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span>{d.pickupShort}</span>
              <span className="text-black/40">{d.distance}</span>
              <span>{d.dropShort}</span>
            </div>
            <div className="h-1.5 rounded-full bg-black/5 mt-2 overflow-hidden">
              <motion.div className="h-full rounded-full" style={{ background: grad(app, 90) }} initial={{ width: '15%' }} animate={{ width: '68%' }} transition={{ duration: 2.4 }} />
            </div>
            <div className="flex items-center justify-between mt-3">
              <div className="leading-tight">
                <div className="text-[10px] text-black/50">Fare · {d.payment}</div>
                <div className="text-[17px] font-extrabold">{d.options[1].fare}</div>
              </div>
              <div className="flex items-center gap-1.5 px-3 h-[34px] rounded-[12px] bg-[#D92D20] text-white text-[12px] font-extrabold">
                <ShieldAlert className="w-4 h-4" />SOS
              </div>
            </div>
            <div className="mt-3 rounded-[12px] bg-[#F2F4F7] px-3 py-2 text-[10.5px] font-semibold flex items-center gap-2">
              <Share2 className="w-3.5 h-3.5" style={{ color: app.g1 }} />Live trip shared with 2 contacts
            </div>
          </Sheet>
        </Scene>
      )}
    </div>
  );
}

/* ============================ PARTNER ============================= */
export function PartnerScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F4F5F7]">
      {step === 0 && (
        <Scene k="p0">
          <div className="px-4 pt-3 pb-16 text-white" style={{ background: '#101218' }}>
            <div className="flex items-center justify-between">
              <div className="leading-tight">
                <div className="text-[10px] text-white/60">{d.role} app</div>
                <div className="text-[14px] font-extrabold">Hi, {d.partnerName}</div>
              </div>
              <motion.div
                className="flex items-center gap-2 h-[30px] pl-1 pr-3 rounded-full text-[11px] font-bold"
                initial={{ background: '#3A3D46' }}
                animate={{ background: '#12B76A' }}
                transition={{ delay: 0.9, duration: 0.3 }}
              >
                <motion.span className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center" initial={{ x: 0 }} animate={{ x: 0 }}>
                  <Power className="w-3 h-3 text-black" />
                </motion.span>
                <motion.span initial={{ opacity: 0.6 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>Online</motion.span>
              </motion.div>
            </div>
          </div>
          <div className="px-3 -mt-12 space-y-2.5">
            <Card className="p-3.5">
              <div className="text-[10px] text-black/50 font-semibold">Today's earnings</div>
              <div className="text-[24px] font-extrabold tracking-tight">{d.earnings}</div>
              <div className="grid grid-cols-3 gap-2 mt-2 text-center">
                {(d.statLabels ?? ['Trips', 'Online', 'Rating']).map((k, i) => [k, [d.trips, d.hours, d.rating][i]]).map(([k, v]) => (
                  <div key={k} className="rounded-[10px] bg-[#F5F6F8] py-1.5">
                    <div className="text-[12.5px] font-extrabold">{v}</div>
                    <div className="text-[9px] text-black/50">{k}</div>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="overflow-hidden">
              <div className="px-3.5 pt-3 text-[11.5px] font-bold">High demand near you</div>
              <div className="relative">
                <MiniMap app={app} height={170} showRoute={false} moving={false} />
                {[[30, 40], [62, 58], [45, 25]].map(([x, y], i) => (
                  <span key={i} className="absolute w-14 h-14 rounded-full" style={{ left: `${x}%`, top: `${y}%`, background: `radial-gradient(circle, ${app.g1}88, transparent 70%)` }} />
                ))}
              </div>
            </Card>
            <Card className="p-3 flex items-center gap-2 text-[11px] font-semibold">
              <BellRing className="w-4 h-4" style={{ color: app.g1 }} />
              <span className="flex-1">{d.tip}</span>
              <ChevronRight className="w-4 h-4 text-black/30" />
            </Card>
          </div>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="p1" className="bg-[#0F1115]">
          <MiniMap app={app} height={608} moving={false} dim />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-x-3 bottom-4 z-10">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wide px-2 py-1 rounded-full text-white" style={{ background: app.g1 }}>{d.requestType}</span>
                <div className="relative w-11 h-11">
                  <svg viewBox="0 0 40 40" className="w-11 h-11 -rotate-90">
                    <circle cx="20" cy="20" r="17" stroke="#EEE" strokeWidth="4" fill="none" />
                    <motion.circle cx="20" cy="20" r="17" stroke={app.g1} strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="107" initial={{ strokeDashoffset: 0 }} animate={{ strokeDashoffset: 107 }} transition={{ duration: 2.8, ease: 'linear' }} />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold">15s</span>
                </div>
              </div>
              <div className="flex items-end justify-between mt-2">
                <div className="text-[26px] font-extrabold tracking-tight">{d.fare}</div>
                <div className="text-[10.5px] font-semibold text-black/50">{d.dist} · {d.pay}</div>
              </div>
              <div className="mt-2 rounded-[12px] bg-[#F5F6F8] px-3 py-1">
                <PlaceRow color="#12B76A" label="Pickup" value={d.from} />
                <PlaceRow color={app.g1} label="Drop" value={d.to} />
              </div>
              <div className="grid grid-cols-[1fr_2fr] gap-2 mt-3">
                <div className="h-[42px] rounded-[14px] bg-[#F2F4F7] text-[12px] font-bold flex items-center justify-center">Decline</div>
                <div className="relative h-[42px] rounded-[14px] bg-[#12B76A] text-white text-[13px] font-extrabold flex items-center justify-center">
                  <span className="absolute inset-0 rounded-[14px] demo-ping border-2 border-[#12B76A]" />
                  Accept
                </div>
              </div>
            </Card>
          </div>
          <motion.div className="absolute top-[150px] left-1/2 -translate-x-1/2 z-10" animate={{ scale: [1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 0.9 }}>
            <span className="flex items-center justify-center w-16 h-16 rounded-full text-white shadow-2xl" style={{ background: grad(app) }}>
              <BellRing className="w-7 h-7" />
            </span>
          </motion.div>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="p2">
          <AppBar app={app} tone="brand" title={`Going to pickup · ${d.pickupEta}`} sub={d.from} back={false} right={<Navigation className="w-4 h-4" />} />
          <MiniMap app={app} height={330} route="c" vehicle={d.vehicle} duration={6} />
          <Sheet className="top-[350px]">
            <div className="flex items-center gap-3">
              <Avatar name={d.customer} app={app} size={38} />
              <div className="flex-1 leading-tight">
                <div className="text-[12.5px] font-bold">{d.customer}</div>
                <div className="text-[10px] text-black/50">{d.customerNote}</div>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#F2F4F7] flex items-center justify-center"><Phone className="w-4 h-4" /></span>
            </div>
            <div className="mt-4 relative h-[46px] rounded-[16px] overflow-hidden" style={{ background: `${app.g1}18` }}>
              <motion.div
                className="absolute top-1 left-1 bottom-1 w-[60px] rounded-[12px] text-white flex items-center justify-center"
                style={{ background: grad(app) }}
                animate={{ x: [0, 200, 200] }}
                transition={{ duration: 2.2, times: [0, 0.7, 1], repeat: Infinity, repeatDelay: 0.4 }}
              >
                <ChevronRight className="w-5 h-5" />
              </motion.div>
              <span className="absolute inset-0 flex items-center justify-center text-[12px] font-extrabold" style={{ color: app.g1 }}>Swipe: {d.swipe}</span>
            </div>
          </Sheet>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="p3">
          <Toast show>{d.payoutToast}</Toast>
          <AppBar app={app} title="Earnings" sub="This week" />
          <div className="p-3 space-y-2.5">
            <Card className="p-4 text-white border-0" style={{ background: grad(app) }}>
              <div className="text-[10px] text-white/80 font-semibold">Week total</div>
              <div className="text-[26px] font-extrabold tracking-tight">{d.weekTotal}</div>
              <div className="text-[10px] text-white/85">Incentive unlocked · {d.incentive}</div>
            </Card>
            <Card className="p-3.5">
              <div className="flex items-end justify-between h-[110px] gap-2">
                {d.weekly.map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div className="w-full rounded-t-[6px]" style={{ background: i === 5 ? app.g1 : `${app.g1}40` }} initial={{ height: 0 }} animate={{ height: `${v}%` }} transition={{ delay: 0.2 + i * 0.06, duration: 0.6 }} />
                    <span className="text-[9px] text-black/45 font-semibold">{'MTWTFSS'[i]}</span>
                  </div>
                ))}
              </div>
            </Card>
            {d.ledger.map(([t, v]) => (
              <Card key={t} className="px-3.5 py-2.5 flex items-center justify-between text-[11.5px]">
                <span className="font-semibold">{t}</span>
                <span className="font-extrabold" style={{ color: v.startsWith('-') ? '#D92D20' : '#067647' }}>{v}</span>
              </Card>
            ))}
          </div>
        </Scene>
      )}
    </div>
  );
}

/* ============================= PORTER ============================= */
function TruckGlyph({ app, size = 1 }) {
  return (
    <svg width={44 * size} height={26 * size} viewBox="0 0 44 26" aria-hidden="true">
      <rect x="1" y="3" width="26" height="15" rx="2.5" fill={app.g1} />
      <path d="M28 7h8l6 6v5H28z" fill="#1E2128" />
      <rect x="31" y="9" width="5" height="4" rx="1" fill="#9CC9FF" />
      <circle cx="9" cy="20" r="4" fill="#1E2128" /><circle cx="9" cy="20" r="1.6" fill="#ddd" />
      <circle cx="35" cy="20" r="4" fill="#1E2128" /><circle cx="35" cy="20" r="1.6" fill="#ddd" />
    </svg>
  );
}

export function PorterScreen({ app, step }) {
  const d = app.data;
  return (
    <div className="absolute inset-0 bg-[#F4F5F7]">
      {step === 0 && (
        <Scene k="t0">
          <AppBar app={app} tone="brand" title={app.name} sub={d.city} back={false} right={<Package className="w-5 h-5" />} />
          <div className="p-3 space-y-2.5">
            <Card className="px-3 py-1">
              <PlaceRow color="#12B76A" label="Pickup" value={d.pickup} />
              <div className="h-px bg-black/5 ml-5" />
              <PlaceRow color={app.g1} label="Drop" value={d.drop} typed />
            </Card>
            <Card className="overflow-hidden"><MiniMap app={app} height={170} moving={false} /></Card>
            <div className="text-[11.5px] font-bold px-1">What are you sending?</div>
            <div className="flex flex-wrap gap-1.5">
              {d.goods.map((g, i) => <Chip key={g} app={app} active={i === 1}>{g}</Chip>)}
            </div>
            <Card className="p-3 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-[10px] flex items-center justify-center text-white" style={{ background: grad(app) }}><Clock className="w-4 h-4" /></span>
              <div className="flex-1 leading-tight text-[11px]"><div className="font-bold">Pickup now</div><div className="text-black/50">or schedule for later</div></div>
              <ChevronRight className="w-4 h-4 text-black/30" />
            </Card>
          </div>
        </Scene>
      )}

      {step === 1 && (
        <Scene k="t1">
          <AppBar app={app} title="Choose a vehicle" sub={`${d.distance} · ${d.goods[1]}`} />
          <div className="p-3 space-y-2">
            {d.vehicles.map((v, i) => {
              const sel = i === (d.selected ?? 2);
              return (
                <motion.div key={v.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
                  <Card className="px-3 py-2.5 flex items-center gap-3" style={sel ? { borderColor: app.g1, boxShadow: `0 0 0 2px ${app.g1}` } : undefined}>
                    <div className="w-[52px] flex justify-center"><TruckGlyph app={app} size={0.9 + i * 0.08} /></div>
                    <div className="flex-1 leading-tight">
                      <div className="text-[12px] font-bold">{v.name}</div>
                      <div className="text-[10px] text-black/50">{v.cap} · {v.size}</div>
                    </div>
                    <div className="text-right leading-tight">
                      <div className="text-[13px] font-extrabold">{v.fare}</div>
                      <div className="text-[9.5px] text-black/45">{v.eta}</div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
            <Card className="p-3 flex items-center justify-between text-[11px] font-semibold">
              <span>Add labour for loading</span>
              <span className="w-9 h-5 rounded-full p-0.5" style={{ background: app.g1 }}><span className="block w-4 h-4 rounded-full bg-white ml-auto" /></span>
            </Card>
            <PrimaryBtn app={app} pulse>Book {d.vehicles[d.selected ?? 2].name} · {d.vehicles[d.selected ?? 2].fare}</PrimaryBtn>
          </div>
        </Scene>
      )}

      {step === 2 && (
        <Scene k="t2">
          <Toast show>Driver assigned · {d.driver.name}</Toast>
          <AppBar app={app} title={`Booking ${d.bookingId}`} sub="Live status" />
          <div className="p-3 space-y-2.5">
            <Card className="p-3 flex items-center gap-3">
              <Avatar name={d.driver.name} app={app} />
              <div className="flex-1 leading-tight">
                <div className="text-[12px] font-bold">{d.driver.name}</div>
                <div className="text-[10px] text-black/50">{d.vehicles[d.selected ?? 2].name} · {d.driver.plate}</div>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#ECFDF3] flex items-center justify-center"><Phone className="w-4 h-4 text-[#067647]" /></span>
            </Card>
            <Card className="p-4">
              {d.timeline.map((t, i) => {
                const done = i < 3;
                const cur = i === 3;
                return (
                  <div key={t} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <motion.span
                        className="w-5 h-5 rounded-full flex items-center justify-center"
                        initial={{ scale: 0.6, background: '#E4E7EC' }}
                        animate={{ scale: 1, background: done || cur ? app.g1 : '#E4E7EC' }}
                        transition={{ delay: 0.2 + i * 0.25 }}
                      >
                        {done && <Check className="w-3 h-3 text-white" />}
                        {cur && <span className="w-2 h-2 rounded-full bg-white animate-pulse" />}
                      </motion.span>
                      {i < d.timeline.length - 1 && <span className="w-[2px] h-7" style={{ background: done ? app.g1 : '#E4E7EC' }} />}
                    </div>
                    <div className="text-[11.5px] leading-tight pt-0.5">
                      <div className={cur ? 'font-extrabold' : 'font-semibold'}>{t}</div>
                      {cur && <div className="text-[10px] text-black/50">{d.loadingNote}</div>}
                    </div>
                  </div>
                );
              })}
            </Card>
            <Card className="p-3 flex items-center justify-between">
              <div className="text-[10.5px] leading-tight"><div className="text-black/50">Trip fare</div><div className="text-[15px] font-extrabold">{d.vehicles[d.selected ?? 2].fare}</div></div>
              <span className="text-[10.5px] font-bold px-2.5 py-1 rounded-full grade-chip" style={{ '--g1': app.g1 }}>{d.pay}</span>
            </Card>
          </div>
        </Scene>
      )}

      {step === 3 && (
        <Scene k="t3">
          <MiniMap app={app} height={608} vehicle="truck" route="c" duration={8} />
          <div className="absolute top-3 left-3 right-3 z-10 rounded-[14px] text-white px-3 py-2.5 flex items-center gap-2 shadow-lg" style={{ background: grad(app) }}>
            <Truck className="w-4 h-4" />
            <div className="flex-1 text-[11.5px] font-bold">In transit · drop in {d.dropEta}</div>
          </div>
          <Sheet>
            <div className="text-[13px] font-extrabold">Proof of delivery</div>
            <div className="grid grid-cols-3 gap-2 mt-2.5">
              {[['OTP', 'Verified'], ['Photo', '2 images'], ['E-sign', 'Captured']].map(([k, v], i) => (
                <motion.div key={k} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.2 }} className="rounded-[12px] bg-[#ECFDF3] px-2 py-2 text-center">
                  {k === 'Photo' ? <Camera className="w-4 h-4 mx-auto text-[#067647]" /> : <Check className="w-4 h-4 mx-auto text-[#067647]" />}
                  <div className="text-[10.5px] font-bold mt-1">{k}</div>
                  <div className="text-[9px] text-black/50">{v}</div>
                </motion.div>
              ))}
            </div>
            <div className="mt-3 text-[10.5px] text-black/55 font-medium">Invoice and trip summary shared on WhatsApp and email after drop.</div>
          </Sheet>
        </Scene>
      )}
    </div>
  );
}

/* ============================= TRACK ============================== */
export function TrackScreen({ app, step }) {
  const d = app.data;
  const current = step === 0 ? 0 : step === 1 ? 2 : step === 2 ? 3 : d.stops.length - 1;
  return (
    <div className="absolute inset-0 bg-[#F4F5F7]">
      <AppBar app={app} tone="brand" title={d.title} sub={d.sub} back={false} right={<BellRing className="w-4 h-4" />} />
      <MiniMap app={app} height={step === 3 ? 180 : 250} vehicle={d.vehicle} moving={step !== 0} route="a" duration={9} />
      {step === 2 && (
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24, delay: 0.3 }}
          className="absolute top-[56px] left-3 right-3 z-20 rounded-[16px] bg-[#111318] text-white p-3 flex gap-2.5 shadow-2xl"
        >
          <span className="w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0" style={{ background: grad(app) }}><BellRing className="w-4 h-4" /></span>
          <div className="text-[11px] leading-snug">
            <div className="font-bold">{d.alertTitle}</div>
            <div className="text-white/70">{d.alertBody}</div>
          </div>
        </motion.div>
      )}
      <div className="p-3 space-y-2.5">
        {step === 3 ? (
          <>
            <Card className="p-4 text-center">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="w-12 h-12 rounded-full bg-[#12B76A] text-white flex items-center justify-center mx-auto"><Check className="w-6 h-6" /></motion.span>
              <div className="text-[14px] font-extrabold mt-2">{d.doneTitle}</div>
              <div className="text-[10.5px] text-black/50">{d.doneBody}</div>
            </Card>
            {d.log.map(([t, v]) => (
              <Card key={t} className="px-3.5 py-2.5 flex items-center justify-between text-[11px]">
                <span className="font-semibold">{t}</span>
                <span className="font-bold text-black/60 tabular-nums">{v}</span>
              </Card>
            ))}
          </>
        ) : (
          <>
            <Card className="p-3 flex items-center gap-3">
              <Avatar name={d.driver} app={app} />
              <div className="flex-1 leading-tight">
                <div className="text-[12px] font-bold">{d.unit}</div>
                <div className="text-[10px] text-black/50">{d.driver} · {d.speed}</div>
              </div>
              <div className="text-right leading-tight"><div className="text-[13px] font-extrabold" style={{ color: app.g1 }}>{d.eta}</div><div className="text-[9px] text-black/45">ETA</div></div>
            </Card>
            <Card className="p-3.5">
              {d.stops.map((s, i) => (
                <div key={s} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="w-3.5 h-3.5 rounded-full border-[3px] bg-white" style={{ borderColor: i <= current ? app.g1 : '#D0D5DD' }} />
                    {i < d.stops.length - 1 && <span className="w-[2px] h-6" style={{ background: i < current ? app.g1 : '#E4E7EC' }} />}
                  </div>
                  <div className="flex-1 flex justify-between text-[11px] leading-tight">
                    <span className={i === current ? 'font-extrabold' : 'font-semibold text-black/70'}>{s}</span>
                    <span className="text-black/40 font-semibold tabular-nums">{d.times[i]}</span>
                  </div>
                </div>
              ))}
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

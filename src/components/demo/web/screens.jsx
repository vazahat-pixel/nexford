import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, FileText, Package, Users, BarChart3, Settings, Search, Bell, Check, Plus, Printer, Send,
  Truck, Bike, Car, UtensilsCrossed, ShoppingBasket, Wallet, MessageCircle, Phone, Zap, GitBranch, Play,
  ShoppingCart, Star, Heart, Calendar, Clock, CircleDollarSign, Mail, ArrowRight, Menu, Globe2,
} from 'lucide-react';
import { MiniMap, Scene, Toast, TypeText, grad } from '../kit';

const NAV_ICONS = [LayoutDashboard, FileText, Package, Users, BarChart3, Wallet, Settings];

function Shell({ app, nav, active = 0, title, sub, actions, children, dark = true }) {
  return (
    <div className="absolute inset-0 flex bg-[#F5F6F8]">
      <aside className={`w-[208px] shrink-0 flex flex-col ${dark ? 'bg-[#0F1117] text-white' : 'bg-white border-r border-black/5'}`}>
        <div className="h-[58px] flex items-center gap-2.5 px-4">
          <span className="w-8 h-8 rounded-[10px] flex items-center justify-center text-white font-extrabold text-[14px]" style={{ background: grad(app) }}>N</span>
          <div className="leading-tight"><div className="text-[13px] font-extrabold">{app.short || app.name}</div><div className={`text-[10px] ${dark ? 'text-white/45' : 'text-black/45'}`}>by Nexford</div></div>
        </div>
        <nav className="px-2.5 mt-2 space-y-0.5">
          {nav.map((n, i) => {
            const I = NAV_ICONS[i % NAV_ICONS.length];
            const on = i === active;
            return (
              <div key={n} className={`h-[36px] rounded-[10px] px-3 flex items-center gap-2.5 text-[12.5px] font-semibold ${on ? '' : dark ? 'text-white/60' : 'text-black/55'}`} style={on ? { background: dark ? 'rgba(255,255,255,0.08)' : `${app.g1}12`, color: dark ? '#fff' : app.g1 } : undefined}>
                <I className="w-4 h-4" style={on ? { color: app.g1 } : undefined} />
                {n}
              </div>
            );
          })}
        </nav>
        <div className={`mt-auto m-3 rounded-[12px] p-3 text-[11px] ${dark ? 'bg-white/5 text-white/70' : 'bg-[#F5F6F8] text-black/60'}`}>
          <div className="font-bold" style={{ color: app.g1 }}>{app.data.plan || 'Business plan'}</div>
          <div>{app.data.planSub || 'Cloud · daily backup'}</div>
        </div>
      </aside>
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-[58px] shrink-0 bg-white border-b border-black/5 flex items-center gap-4 px-6">
          <div className="leading-tight"><div className="text-[15px] font-extrabold">{title}</div>{sub && <div className="text-[11px] text-black/45">{sub}</div>}</div>
          <div className="ml-auto w-[260px] h-[34px] rounded-[10px] bg-[#F2F4F7] px-3 flex items-center gap-2 text-[12px] text-black/40"><Search className="w-4 h-4" />Search…<span className="ml-auto text-[10px] border border-black/10 rounded px-1">Ctrl K</span></div>
          {actions}
          <Bell className="w-4 h-4 text-black/50" />
          <span className="w-8 h-8 rounded-full text-white text-[11px] font-extrabold flex items-center justify-center" style={{ background: grad(app) }}>{app.data.userInitials || 'AK'}</span>
        </header>
        <div className="flex-1 min-h-0 relative overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

function Kpi({ label, value, delta, app, i = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="rounded-[14px] bg-white border border-black/5 p-4 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.15)]">
      <div className="text-[11px] text-black/50 font-semibold">{label}</div>
      <div className="text-[22px] font-extrabold tracking-tight tabular-nums mt-1">{value}</div>
      {delta && <div className="text-[11px] font-bold mt-0.5" style={{ color: delta.startsWith('-') ? '#D92D20' : '#067647' }}>{delta}</div>}
    </motion.div>
  );
}

function Panel({ title, right, children, className = '' }) {
  return (
    <div className={`rounded-[14px] bg-white border border-black/5 shadow-[0_2px_10px_-6px_rgba(0,0,0,0.15)] ${className}`}>
      {title && (
        <div className="h-[46px] px-4 flex items-center justify-between border-b border-black/5">
          <span className="text-[13px] font-extrabold">{title}</span>
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

function Status({ s }) {
  const map = {
    Paid: ['#ECFDF3', '#067647'], Delivered: ['#ECFDF3', '#067647'], Active: ['#ECFDF3', '#067647'], Approved: ['#ECFDF3', '#067647'], Won: ['#ECFDF3', '#067647'], Present: ['#ECFDF3', '#067647'], Completed: ['#ECFDF3', '#067647'],
    Pending: ['#FFFAEB', '#B54708'], 'In transit': ['#EFF8FF', '#175CD3'], Due: ['#FEF3F2', '#B42318'], Overdue: ['#FEF3F2', '#B42318'], Review: ['#F4F3FF', '#5925DC'], Late: ['#FFFAEB', '#B54708'], Leave: ['#F2F4F7', '#344054'], New: ['#EFF8FF', '#175CD3'],
  };
  const [bg, fg] = map[s] || ['#F2F4F7', '#344054'];
  return <span className="px-2 py-0.5 rounded-full text-[10.5px] font-bold whitespace-nowrap" style={{ background: bg, color: fg }}>{s}</span>;
}

function Table({ cols, rows, statusCol, delay = 0.2, highlight }) {
  return (
    <table className="w-full text-[12px]">
      <thead>
        <tr className="text-left text-[10.5px] uppercase tracking-wide text-black/40">
          {cols.map((c, i) => <th key={c} className={`px-4 py-2.5 font-bold ${i === cols.length - 1 ? 'text-right' : ''}`}>{c}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, ri) => (
          <motion.tr key={ri} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: delay + ri * 0.07 }} className="border-t border-black/5" style={ri === highlight ? { background: '#FFF8F1' } : undefined}>
            {r.map((c, ci) => (
              <td key={ci} className={`px-4 py-2.5 ${ci === 0 ? 'font-bold' : 'text-black/70'} ${ci === r.length - 1 ? 'text-right font-bold tabular-nums text-black' : ''}`}>
                {ci === statusCol ? <Status s={c} /> : c}
              </td>
            ))}
          </motion.tr>
        ))}
      </tbody>
    </table>
  );
}

function Pager({ shown, app }) {
  return (
    <div className="h-[40px] px-4 border-t border-black/5 flex items-center justify-between text-[11px] font-semibold text-black/45">
      <span>Showing 1–{shown} · sorted by latest</span>
      <span className="flex items-center gap-1">
        {['‹', '1', '2', '3', '›'].map((x) => <span key={x} className="w-6 h-6 rounded-[7px] flex items-center justify-center" style={x === '1' ? { background: app.g1, color: '#fff' } : { background: '#F2F4F7' }}>{x}</span>)}
      </span>
    </div>
  );
}

function Bars({ values, app, h = 150, labels }) {
  return (
    <div className="flex items-end gap-2.5 px-4 pb-3 pt-4" style={{ height: h }}>
      {values.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
          <motion.div className="w-full rounded-t-[6px]" style={{ background: i === values.length - 2 ? grad(app, 180) : `${app.g1}33` }} initial={{ height: 0 }} animate={{ height: `${v}%` }} transition={{ delay: 0.2 + i * 0.05, duration: 0.6 }} />
          {labels && <span className="text-[10px] text-black/40 font-semibold">{labels[i]}</span>}
        </div>
      ))}
    </div>
  );
}

function Line({ app, h = 150 }) {
  const d = 'M0 110 C 40 100, 60 70, 100 80 S 160 40, 200 55 S 260 90, 300 60 S 360 20, 400 35 S 470 30, 520 15';
  return (
    <svg viewBox="0 0 520 130" className="w-full" style={{ height: h }} preserveAspectRatio="none">
      <defs><linearGradient id={`lg-${app.slug}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={app.g1} stopOpacity=".3" /><stop offset="1" stopColor={app.g1} stopOpacity="0" /></linearGradient></defs>
      <motion.path d={`${d} L 520 130 L 0 130 Z`} fill={`url(#lg-${app.slug})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} />
      <motion.path d={d} stroke={app.g1} strokeWidth="3" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6 }} />
    </svg>
  );
}

function Donut({ parts }) {
  let acc = 0;
  return (
    <div className="flex items-center gap-5 p-4">
      <svg viewBox="0 0 42 42" className="w-[120px] h-[120px] -rotate-90">
        <circle cx="21" cy="21" r="15.9" fill="none" stroke="#F2F4F7" strokeWidth="6" />
        {parts.map(([, pct, color], i) => {
          const el = <motion.circle key={i} cx="21" cy="21" r="15.9" fill="none" stroke={color} strokeWidth="6" strokeDasharray={`${pct} ${100 - pct}`} strokeDashoffset={-acc} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.2 }} />;
          acc += pct;
          return el;
        })}
      </svg>
      <div className="space-y-2">
        {parts.map(([l, pct, color]) => <div key={l} className="flex items-center gap-2 text-[11.5px] font-semibold"><span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />{l}<span className="text-black/40">{pct}%</span></div>)}
      </div>
    </div>
  );
}

/* ================================ ERP ================================ */
export function ErpWeb({ app, step }) {
  const d = app.data;
  const titles = ['Dashboard', `New ${d.docName} · ${d.invoiceNo}`, `${d.docName} ${d.invoiceNo}`, d.report.title];
  return (
    <Shell app={app} nav={d.nav} active={[0, 1, 1, 4][step]} title={titles[step]} sub={d.company}>
      {step === 0 && (
        <Scene k="e0" className="p-6 space-y-4">
          <div className="grid grid-cols-4 gap-4">{d.kpis.map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
          <div className="grid grid-cols-[1.5fr_1fr] gap-4">
            <Panel title={d.chartTitle} right={<span className="text-[11px] font-bold text-black/40">This year</span>}><Bars app={app} values={[42, 55, 48, 62, 58, 70, 66, 78, 74, 88, 82, 94]} labels={'AMJJASONDJFM'.split('')} h={210} /></Panel>
            <Panel title={d.recentTitle}>
              {d.recent.map(([n, a, s], i) => (
                <motion.div key={n} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.08 }} className="px-4 py-2.5 flex items-center justify-between border-t border-black/5 first:border-0 text-[12px]">
                  <span className="font-bold">{n}</span><span className="flex items-center gap-3"><span className="tabular-nums font-semibold">{a}</span><Status s={s} /></span>
                </motion.div>
              ))}
            </Panel>
          </div>
        </Scene>
      )}
      {step === 1 && (
        <Scene k="e1" className="p-6 space-y-4">
          <div className="grid grid-cols-4 gap-4">
            {[[d.partyLabel, d.party], ['Date', d.date], ['Place of supply', d.pos], ['Series', d.series]].map(([k, v], i) => (
              <div key={k} className="rounded-[12px] bg-white border border-black/10 px-3 py-2">
                <div className="text-[10px] font-bold uppercase text-black/40">{k}</div>
                <div className="text-[12.5px] font-bold truncate">{i === 0 ? <TypeText text={v} /> : v}</div>
              </div>
            ))}
          </div>
          <Panel>
            <Table cols={d.itemCols} rows={d.items} delay={0.6} />
            <div className="px-4 py-2.5 border-t border-black/5 text-[12px] font-bold flex items-center gap-1.5" style={{ color: app.g1 }}><Plus className="w-4 h-4" />Add line (F2)</div>
          </Panel>
          <div className="flex justify-end">
            <Panel className="w-[340px] p-4 space-y-1.5 text-[12px]">
              {d.totals.map(([k, v]) => <div key={k} className="flex justify-between"><span className="text-black/55">{k}</span><span className="font-semibold tabular-nums">{v}</span></div>)}
              <div className="flex justify-between text-[15px] font-extrabold pt-1.5 border-t border-black/5"><span>Grand total</span><span className="tabular-nums">{d.total}</span></div>
            </Panel>
          </div>
        </Scene>
      )}
      {step === 2 && (
        <Scene k="e2" className="p-6 flex gap-5">
          <Toast show>{d.savedToast}</Toast>
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="w-[470px] h-[454px] overflow-hidden bg-white shadow-2xl border border-black/10 p-6 text-[11px]">
            <div className="flex justify-between">
              <div className="leading-tight"><div className="text-[15px] font-extrabold">{d.company}</div><div className="text-black/50">{d.companyAddr}</div><div className="text-black/50">GSTIN: {d.gstin}</div></div>
              <div className="text-right"><div className="text-[13px] font-extrabold" style={{ color: app.g1 }}>{d.docTitle}</div><div className="text-black/50">{d.invoiceNo} · {d.date}</div></div>
            </div>
            <div className="mt-4 p-2.5 rounded bg-[#F7F8FA]"><span className="text-black/45">Bill to: </span><span className="font-bold">{d.party}</span></div>
            <table className="w-full mt-4">
              <thead><tr className="text-[9.5px] uppercase text-black/40 border-b border-black/10">{d.itemCols.map((c) => <th key={c} className="py-1.5 text-left font-bold">{c}</th>)}</tr></thead>
              <tbody>{d.items.map((r, i) => <tr key={i} className="border-b border-black/5">{r.map((c, j) => <td key={j} className="py-1.5">{c}</td>)}</tr>)}</tbody>
            </table>
            <div className="mt-4 ml-auto w-[220px] space-y-1">{d.totals.map(([k, v]) => <div key={k} className="flex justify-between"><span className="text-black/55">{k}</span><span>{v}</span></div>)}<div className="flex justify-between font-extrabold text-[13px] border-t border-black/10 pt-1"><span>Total</span><span>{d.total}</span></div></div>
            <div className="mt-6 text-[9.5px] text-black/40">{d.footerNote}</div>
          </motion.div>
          <div className="flex-1 space-y-3">
            {d.postEffects.map((e, i) => (
              <motion.div key={e} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.25 }} className="rounded-[14px] bg-white border border-black/5 p-4 flex items-center gap-3 text-[12.5px] font-semibold">
                <span className="w-8 h-8 rounded-full bg-[#ECFDF3] flex items-center justify-center"><Check className="w-4 h-4 text-[#067647]" /></span>{e}
              </motion.div>
            ))}
            <div className="flex gap-2 pt-2">
              {[[Printer, 'Print'], [Send, 'WhatsApp'], [Mail, 'Email']].map(([I, l]) => <span key={l} className="h-[38px] px-4 rounded-[10px] bg-white border border-black/10 text-[12px] font-bold flex items-center gap-2"><I className="w-4 h-4" />{l}</span>)}
            </div>
          </div>
        </Scene>
      )}
      {step === 3 && (
        <Scene k="e3" className="p-6 space-y-4">
          <div className="flex gap-2">{d.report.filters.map((f, i) => <span key={f} className="h-[32px] px-3 rounded-[10px] text-[12px] font-bold flex items-center" style={i === 0 ? { background: app.g1, color: '#fff' } : { background: '#fff', border: '1px solid #0001' }}>{f}</span>)}</div>
          <div className="grid grid-cols-4 gap-4">{d.kpis.map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
          <Panel title={d.report.title} right={<span className="text-[11px] font-bold" style={{ color: app.g1 }}>Export Excel · PDF</span>}>
            <Table cols={d.report.cols} rows={d.report.rows} />
          </Panel>
        </Scene>
      )}
    </Shell>
  );
}

/* ============================= DASHBOARD ============================= */
export function DashboardWeb({ app, step }) {
  const d = app.data;
  return (
    <Shell app={app} nav={d.nav} active={[0, 1, 1, 2][step]} title={[d.title, d.table.title, d.table.title, d.action.page][step]} sub={d.sub}>
      {step === 0 && (
        <Scene k="d0" className="p-6 space-y-4">
          <div className="grid grid-cols-4 gap-4">{d.kpis.map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
          <div className="grid grid-cols-[1.6fr_1fr] gap-4">
            <Panel title={d.chartTitle}><div className="px-2 pt-3"><Line app={app} h={220} /></div></Panel>
            <Panel title={d.donutTitle}><Donut parts={d.donut} /></Panel>
          </div>
        </Scene>
      )}
      {(step === 1 || step === 2) && (
        <Scene k={`d${step === 1 ? 1 : 1}`} className="p-6">
          <div className="flex gap-2 mb-4">{d.table.filters.map((f, i) => <span key={f} className="h-[32px] px-3 rounded-[10px] text-[12px] font-bold flex items-center" style={i === 0 ? { background: app.g1, color: '#fff' } : { background: '#fff', border: '1px solid #0001' }}>{f}</span>)}</div>
          <div className="grid grid-cols-4 gap-4 mb-4">{d.kpis.map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
          <Panel><Table cols={d.table.cols} rows={d.table.rows} statusCol={d.table.statusCol} highlight={step === 2 ? 1 : undefined} /><Pager shown={d.table.rows.length} app={app} /></Panel>
          {step === 2 && (
            <motion.div initial={{ x: 380 }} animate={{ x: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 28, delay: 0.2 }} className="absolute top-0 right-0 bottom-0 w-[360px] bg-white border-l border-black/10 shadow-2xl p-5 space-y-4">
              <div className="leading-tight"><div className="text-[11px] text-black/45 font-semibold">{d.drawer.kicker}</div><div className="text-[17px] font-extrabold">{d.drawer.title}</div></div>
              <div className="grid grid-cols-2 gap-2">{d.drawer.rows.map(([k, v]) => <div key={k} className="rounded-[10px] bg-[#F5F6F8] p-2.5"><div className="text-[10px] text-black/45 font-semibold">{k}</div><div className="text-[12.5px] font-bold">{v}</div></div>)}</div>
              <div>
                {d.drawer.timeline.map((t, i) => (
                  <div key={t} className="flex gap-3">
                    <div className="flex flex-col items-center"><span className="w-3 h-3 rounded-full" style={{ background: i < 3 ? app.g1 : '#D0D5DD' }} />{i < d.drawer.timeline.length - 1 && <span className="w-[2px] h-6" style={{ background: i < 2 ? app.g1 : '#E4E7EC' }} />}</div>
                    <span className="text-[12px] font-semibold -mt-0.5">{t}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </Scene>
      )}
      {step === 3 && (
        <Scene k="d3" className="p-6">
          <Toast show>{d.action.toast}</Toast>
          <div className="grid grid-cols-3 gap-4">{d.kpis.slice(0, 3).map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
          <motion.div initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }} className="mx-auto mt-6 w-[440px] rounded-[18px] bg-white shadow-2xl border border-black/10 p-6">
            <div className="w-11 h-11 rounded-[12px] flex items-center justify-center text-white" style={{ background: grad(app) }}><Check className="w-5 h-5" /></div>
            <div className="text-[16px] font-extrabold mt-3">{d.action.title}</div>
            <div className="text-[12.5px] text-black/55 mt-1">{d.action.body}</div>
            <div className="flex justify-end gap-2 mt-5"><span className="h-[36px] px-4 rounded-[10px] border border-black/10 text-[12px] font-bold flex items-center">Cancel</span><span className="h-[36px] px-4 rounded-[10px] text-white text-[12px] font-bold flex items-center" style={{ background: grad(app, 100) }}>{d.action.cta}</span></div>
          </motion.div>
        </Scene>
      )}
    </Shell>
  );
}

/* ================================ CRM ================================ */
export function CrmWeb({ app, step }) {
  const d = app.data;
  return (
    <Shell app={app} nav={d.nav} active={[1, 1, 2, 3][step]} title={[d.pipelineTitle, d.lead.name, 'Automation', 'Reports'][step]} sub={d.sub} dark={false}>
      {step === 0 && (
        <Scene k="c0" className="p-5 flex gap-3">
          {d.columns.map((c, ci) => (
            <div key={c} className="flex-1 min-w-0 rounded-[14px] bg-[#EDEFF3] p-2.5 space-y-2">
              <div className="flex items-center justify-between px-1 text-[12px] font-extrabold"><span>{c}</span><span className="text-black/40">{d.cards[ci].length}</span></div>
              {d.cards[ci].map(([n, v, tag], i) => (
                <motion.div key={n} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + (ci + i) * 0.06 }} className="rounded-[12px] bg-white p-3 shadow-sm border border-black/5" style={ci === 2 && i === 0 ? { boxShadow: `0 0 0 2px ${app.g1}` } : undefined}>
                  <div className="text-[12px] font-bold truncate">{n}</div>
                  <div className="flex items-center justify-between mt-1.5"><span className="text-[11px] font-extrabold tabular-nums">{v}</span><span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: `${app.g1}14`, color: app.g1 }}>{tag}</span></div>
                </motion.div>
              ))}
            </div>
          ))}
        </Scene>
      )}
      {step === 1 && (
        <Scene k="c1" className="p-6 grid grid-cols-[320px_1fr] gap-5">
          <Panel className="p-5 space-y-3">
            <div className="w-14 h-14 rounded-full text-white text-[18px] font-extrabold flex items-center justify-center" style={{ background: grad(app) }}>{d.lead.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</div>
            <div><div className="text-[16px] font-extrabold">{d.lead.name}</div><div className="text-[12px] text-black/50">{d.lead.company}</div></div>
            {d.lead.fields.map(([k, v]) => <div key={k} className="flex justify-between text-[12px] border-t border-black/5 pt-2"><span className="text-black/50">{k}</span><span className="font-bold">{v}</span></div>)}
            <div className="flex gap-2 pt-1">{[[Phone, 'Call'], [MessageCircle, 'WhatsApp'], [Mail, 'Email']].map(([I, l]) => <span key={l} className="flex-1 h-[34px] rounded-[10px] bg-[#F2F4F7] text-[11px] font-bold flex items-center justify-center gap-1"><I className="w-3.5 h-3.5" />{l}</span>)}</div>
          </Panel>
          <Panel title="Activity">
            <div className="p-4 space-y-3">
              {d.lead.activity.map(([t, when], i) => (
                <motion.div key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.15 }} className="flex gap-3">
                  <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: `${app.g1}14` }}><Zap className="w-4 h-4" style={{ color: app.g1 }} /></span>
                  <div className="text-[12.5px] leading-snug"><div className="font-semibold">{t}</div><div className="text-[11px] text-black/45">{when}</div></div>
                </motion.div>
              ))}
              <div className="rounded-[12px] border-2 border-dashed p-3 text-[12px]" style={{ borderColor: `${app.g1}55` }}>
                <div className="text-[10.5px] font-bold uppercase text-black/40 mb-1">WhatsApp follow-up template</div>
                <TypeText text={d.lead.template} start={0.6} speed={0.02} />
              </div>
            </div>
          </Panel>
        </Scene>
      )}
      {step === 2 && (
        <Scene k="c2" className="p-8">
          <div className="text-[13px] font-extrabold mb-6">{d.flowTitle}</div>
          <div className="flex items-center gap-0">
            {d.flow.map(([kind, label], i) => (
              <React.Fragment key={label}>
                <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + i * 0.35 }} className="w-[180px] rounded-[14px] bg-white border border-black/10 shadow-lg p-4">
                  <div className="text-[10px] font-extrabold uppercase tracking-wide" style={{ color: app.g1 }}>{kind}</div>
                  <div className="text-[13px] font-bold mt-1 leading-snug">{label}</div>
                </motion.div>
                {i < d.flow.length - 1 && (
                  <svg width="60" height="20" viewBox="0 0 60 20"><motion.path d="M2 10 H 52" stroke={app.g1} strokeWidth="2.5" strokeDasharray="5 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4 + i * 0.35 }} /><path d="M50 5 L 58 10 L 50 15" fill={app.g1} /></svg>
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4">{d.flowStats.map(([l, v], i) => <Kpi key={l} label={l} value={v} app={app} i={i} />)}</div>
          <Panel title="Recent runs" right={<span className="text-[11px] font-bold text-[#067647] flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#12B76A] animate-pulse" />Live</span>} className="mt-4">
            {d.cards.flat().slice(0, 3).map(([n], i) => (
              <motion.div key={n} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 + i * 0.15 }} className="px-4 py-2 border-t border-black/5 first:border-0 flex items-center gap-3 text-[12px]">
                <Zap className="w-3.5 h-3.5 shrink-0" style={{ color: app.g1 }} />
                <span className="font-bold w-[200px] truncate">{n}</span>
                <span className="flex-1 text-black/55 truncate">{(d.flow[2] || d.flow[1])[1]}</span>
                <span className="text-[11px] text-black/40 w-[70px]">{['just now', '6 min ago', '18 min ago'][i]}</span>
                <Status s="Completed" />
              </motion.div>
            ))}
          </Panel>
        </Scene>
      )}
      {step === 3 && (
        <Scene k="c3" className="p-6 grid grid-cols-[1.2fr_1fr] gap-5">
          <Panel title="Conversion funnel">
            <div className="p-5 space-y-3">
              {d.funnel.map(([s, v, pct], i) => (
                <div key={s}>
                  <div className="flex justify-between text-[12px] font-semibold mb-1"><span>{s}</span><span className="tabular-nums">{v}</span></div>
                  <div className="h-[22px] rounded-[8px] bg-[#F2F4F7] overflow-hidden"><motion.div className="h-full rounded-[8px]" style={{ background: grad(app, 90), opacity: 1 - i * 0.12 }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.2 + i * 0.12, duration: 0.7 }} /></div>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Leads by source"><Donut parts={d.sources} /></Panel>
        </Scene>
      )}
    </Shell>
  );
}

/* ============================== DISPATCH ============================== */
const MOD_ICON = { Food: UtensilsCrossed, Quick: ShoppingBasket, Porter: Truck, Taxi: Car, Bike: Bike };

export function DispatchWeb({ app, step }) {
  const d = app.data;
  const mod = d.modules[step % d.modules.length];
  return (
    <Shell app={app} nav={d.nav} active={step === 3 ? 5 : 0} title={step === 3 ? 'Settlements' : d.title} sub={d.sub}
      actions={(
        <div className="flex p-1 rounded-[10px] bg-[#F2F4F7]">
          {d.modules.map((m, i) => {
            const I = MOD_ICON[m] || Package;
            const on = i === step % d.modules.length;
            return (
              <span key={m} className="h-[28px] px-3 rounded-[8px] text-[11.5px] font-bold flex items-center gap-1.5 transition-colors" style={on ? { background: '#fff', color: app.g1, boxShadow: '0 1px 3px #0002' } : { color: '#667085' }}>
                <I className="w-3.5 h-3.5" />{m}
              </span>
            );
          })}
        </div>
      )}
    >
      {step < 3 ? (
        <Scene k={`ds${step}`} className="flex">
          <div className="relative flex-1">
            <MiniMap app={app} height={502} route="a" vehicle={mod === 'Taxi' ? 'car' : mod === 'Porter' ? 'truck' : 'bike'} duration={8} />
            <div className="absolute inset-0 pointer-events-none">
              <MiniMap app={{ ...app, g1: app.g2 }} height={502} route="b" vehicle="bike" duration={10} bare />
            </div>
            <div className="absolute inset-0 opacity-80 pointer-events-none">
              <MiniMap app={{ ...app, g1: '#7A5AF8', g2: '#7A5AF8' }} height={502} route="c" vehicle="car" duration={12} bare />
            </div>
            <div className="absolute top-4 left-4 flex gap-3">
              {d.kpis[mod].map(([l, v], i) => (
                <motion.div key={l + mod} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="rounded-[12px] bg-white/95 backdrop-blur border border-black/10 px-3.5 py-2 shadow-lg">
                  <div className="text-[10px] text-black/50 font-semibold">{l}</div><div className="text-[16px] font-extrabold tabular-nums">{v}</div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="w-[330px] bg-white border-l border-black/5 flex flex-col">
            <div className="h-[46px] px-4 flex items-center justify-between border-b border-black/5"><span className="text-[13px] font-extrabold">Live {mod.toLowerCase()} orders</span><span className="flex items-center gap-1.5 text-[11px] font-bold text-[#067647]"><span className="w-2 h-2 rounded-full bg-[#12B76A] animate-pulse" />Live</span></div>
            {d.orders[mod].map(([id, who, s], i) => (
              <motion.div key={id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="px-4 py-3 border-b border-black/5 flex items-center gap-3" style={i === 0 && step === 1 ? { background: `${app.g1}0d` } : undefined}>
                <div className="flex-1 leading-tight"><div className="text-[12px] font-bold">#{id}</div><div className="text-[11px] text-black/50">{who}</div></div>
                <Status s={s} />
              </motion.div>
            ))}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="m-3 rounded-[14px] border border-black/10 p-3">
                <div className="text-[11px] font-extrabold mb-2">Auto-assign · nearest partners</div>
                {d.riders.map(([n, dist], i) => (
                  <div key={n} className="flex items-center justify-between text-[11.5px] py-1"><span className="font-semibold">{n}</span><span className="text-black/50">{dist}</span>{i === 0 ? <span className="font-bold text-[#067647]">Assigned</span> : <span className="text-black/35">Standby</span>}</div>
                ))}
              </motion.div>
            )}
          </div>
        </Scene>
      ) : (
        <Scene k="ds3" className="p-6 space-y-4">
          <div className="grid grid-cols-4 gap-4">{d.settleKpis.map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
          <Panel title="Partner payouts · this week" right={<span className="h-[30px] px-3 rounded-[9px] text-white text-[11.5px] font-bold flex items-center" style={{ background: grad(app, 100) }}>Release payouts</span>}>
            <Table cols={['Partner', 'Module', 'Trips', 'Earnings', 'Commission', 'Status', 'Payout']} rows={d.settlements} statusCol={5} />
          </Panel>
        </Scene>
      )}
    </Shell>
  );
}

/* =============================== STORE =============================== */
function StoreNav({ app, d }) {
  return (
    <div className="h-[60px] bg-white border-b border-black/5 flex items-center px-8 gap-8">
      <span className="text-[18px] font-extrabold grade-text" style={{ '--g1': app.g1, '--g2': app.g2 }}>{d.storeName}</span>
      <nav className="flex gap-6 text-[13px] font-semibold text-black/65">{d.menu.map((m) => <span key={m}>{m}</span>)}</nav>
      <div className="ml-auto flex items-center gap-4"><Search className="w-4 h-4" /><Heart className="w-4 h-4" /><span className="relative"><ShoppingCart className="w-4 h-4" /><span className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-[9px] text-white font-bold flex items-center justify-center" style={{ background: app.g1 }}>2</span></span></div>
    </div>
  );
}

export function StoreWeb({ app, step }) {
  const d = app.data;
  const p = d.products[0];
  return (
    <div className="absolute inset-0 bg-[#FAFAF9] flex flex-col">
      <StoreNav app={app} d={d} />
      <div className="flex-1 relative overflow-hidden">
        {step === 0 && (
          <Scene k="sw0" className="p-8 space-y-6">
            <div className="rounded-[22px] h-[220px] px-12 flex items-center justify-between text-white overflow-hidden relative" style={{ background: grad(app, 120) }}>
              <div className="relative z-10 max-w-[420px]">
                <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/75">{d.hero.kicker}</div>
                <div className="text-[38px] font-extrabold leading-[1.05] mt-2">{d.hero.title}</div>
                <span className="inline-flex mt-4 h-[40px] px-5 rounded-full bg-white text-[13px] font-extrabold items-center gap-2" style={{ color: app.g1 }}>{d.hero.cta}<ArrowRight className="w-4 h-4" /></span>
              </div>
              <motion.span className="text-[150px] relative z-10" animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 4 }}>{d.hero.emoji}</motion.span>
            </div>
            <div className="grid grid-cols-4 gap-5">
              {d.products.map((pr, i) => (
                <motion.div key={pr.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.08 }} className="rounded-[16px] bg-white border border-black/5 overflow-hidden">
                  <div className="h-[138px] flex items-center justify-center text-[60px]" style={{ background: pr.bg }}>{pr.emoji}</div>
                  <div className="p-3"><div className="text-[13px] font-bold">{pr.name}</div><div className="text-[13px]"><span className="font-extrabold">{pr.price}</span> <span className="text-black/35 line-through text-[11px]">{pr.mrp}</span></div></div>
                </motion.div>
              ))}
            </div>
          </Scene>
        )}
        {step === 1 && (
          <Scene k="sw1" className="p-8 grid grid-cols-2 gap-10">
            <div className="rounded-[22px] h-[430px] flex items-center justify-center text-[180px]" style={{ background: p.bg }}><motion.span initial={{ scale: 0.85 }} animate={{ scale: 1 }}>{p.emoji}</motion.span></div>
            <div className="pt-4">
              <div className="text-[12px] font-bold uppercase tracking-wider text-black/45">{d.collection}</div>
              <div className="text-[30px] font-extrabold leading-tight mt-1">{p.name}</div>
              <div className="flex items-center gap-1 mt-2 text-[13px]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}<span className="text-black/50 ml-1">{d.reviewsLine}</span></div>
              <div className="text-[26px] font-extrabold mt-4">{p.price} <span className="text-[15px] text-black/35 line-through font-semibold">{p.mrp}</span></div>
              <div className="text-[13px] font-bold mt-6">{d.variantLabel}</div>
              <div className="flex gap-2 mt-2">{d.variants.map((v, i) => <motion.span key={v} className="h-[40px] min-w-[52px] px-3 rounded-[12px] border-2 text-[13px] font-bold flex items-center justify-center" initial={{ borderColor: '#E4E7EC' }} animate={i === 1 ? { borderColor: app.g1, color: app.g1 } : {}} transition={{ delay: 0.6 }}>{v}</motion.span>)}</div>
              <div className="flex gap-3 mt-8">
                <span className="relative flex-1 h-[50px] rounded-[14px] text-white text-[14px] font-extrabold flex items-center justify-center" style={{ background: grad(app, 100) }}><span className="absolute inset-0 rounded-[14px] demo-ping" style={{ border: `2px solid ${app.g1}` }} />{d.addCta}</span>
                <span className="w-[50px] h-[50px] rounded-[14px] border border-black/10 flex items-center justify-center"><Heart className="w-5 h-5" /></span>
              </div>
              <div className="mt-6 space-y-2 text-[12.5px] text-black/60">{d.perks.map((x) => <div key={x} className="flex items-center gap-2"><Check className="w-4 h-4 text-[#12B76A]" />{x}</div>)}</div>
            </div>
          </Scene>
        )}
        {step === 2 && (
          <Scene k="sw2" className="p-8 grid grid-cols-[1.3fr_1fr] gap-8">
            <div className="space-y-4">
              <div className="text-[20px] font-extrabold">Checkout</div>
              {d.checkoutFields.map(([k, v], i) => (
                <div key={k} className="rounded-[12px] bg-white border border-black/10 px-4 py-2.5">
                  <div className="text-[10.5px] font-bold uppercase text-black/40">{k}</div>
                  <div className="text-[13.5px] font-semibold"><TypeText text={v} start={0.2 + i * 0.5} speed={0.025} /></div>
                </div>
              ))}
              <div className="grid grid-cols-3 gap-3">{['UPI', 'Card', 'Pay later'].map((m, i) => <span key={m} className="h-[44px] rounded-[12px] border-2 text-[13px] font-bold flex items-center justify-center" style={i === 0 ? { borderColor: app.g1, color: app.g1 } : { borderColor: '#E4E7EC' }}>{m}</span>)}</div>
            </div>
            <div className="rounded-[18px] bg-white border border-black/5 p-5 h-fit space-y-3">
              <div className="text-[14px] font-extrabold">Order summary</div>
              {d.products.slice(0, 2).map((pr) => <div key={pr.name} className="flex items-center gap-3"><span className="w-12 h-12 rounded-[10px] flex items-center justify-center text-[24px]" style={{ background: pr.bg }}>{pr.emoji}</span><span className="flex-1 text-[12.5px] font-semibold">{pr.name}</span><span className="text-[12.5px] font-bold">{pr.price}</span></div>)}
              <div className="border-t border-black/5 pt-3 space-y-1.5 text-[12.5px]">{d.summary.map(([k, v]) => <div key={k} className="flex justify-between"><span className="text-black/55">{k}</span><span className="font-semibold">{v}</span></div>)}</div>
              <span className="h-[46px] rounded-[12px] text-white text-[13.5px] font-extrabold flex items-center justify-center" style={{ background: grad(app, 100) }}>Pay {d.summary[d.summary.length - 1][1]}</span>
            </div>
          </Scene>
        )}
        {step === 3 && (
          <Scene k="sw3" className="flex items-center justify-center">
            <div className="text-center">
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.2 }} className="w-20 h-20 rounded-full flex items-center justify-center mx-auto text-white" style={{ background: grad(app) }}><Check className="w-10 h-10" /></motion.span>
              <div className="text-[26px] font-extrabold mt-5">{d.successTitle}</div>
              <div className="text-[14px] text-black/55 mt-1">{d.successSub}</div>
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-6 mx-auto w-[440px] rounded-[16px] bg-white border border-black/5 shadow-[0_8px_30px_-16px_rgba(0,0,0,0.25)] p-4 text-left space-y-2.5">
                {d.products.slice(0, 2).map((pr) => <div key={pr.name} className="flex items-center gap-3"><span className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[20px]" style={{ background: pr.bg }}>{pr.emoji}</span><span className="flex-1 text-[12.5px] font-semibold">{pr.name}</span><span className="text-[12.5px] font-bold">{pr.price}</span></div>)}
                <div className="flex justify-between border-t border-black/5 pt-2.5 text-[13px] font-extrabold"><span>Paid by UPI</span><span>{d.summary[d.summary.length - 1][1]}</span></div>
              </motion.div>
              <div className="mt-5 inline-flex gap-3">{d.successActions.map((a) => <span key={a} className="h-[42px] px-5 rounded-[12px] border border-black/10 bg-white text-[13px] font-bold flex items-center">{a}</span>)}</div>
            </div>
          </Scene>
        )}
      </div>
    </div>
  );
}

/* ================================ LMS ================================ */
export function LmsWeb({ app, step }) {
  const d = app.data;
  return (
    <Shell app={app} nav={d.nav} active={[0, 1, 2, 4][step]} title={[d.catalogTitle, d.lesson, d.testTitle, 'Academy analytics'][step]} sub={d.sub} dark={false}>
      {step === 0 && (
        <Scene k="lm0" className="p-6 grid grid-cols-3 gap-5">
          {d.courses.map((c, i) => (
            <motion.div key={c.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.07 }} className="rounded-[16px] bg-white border border-black/5 overflow-hidden">
              <div className="h-[110px] flex items-center justify-center text-[52px]" style={{ background: `linear-gradient(135deg, ${app.g1}22, ${app.g2}22)` }}>{c.emoji}</div>
              <div className="p-3.5"><div className="text-[13px] font-extrabold leading-snug">{c.title}</div><div className="text-[11px] text-black/50 mt-0.5">{c.meta}</div><div className="flex justify-between items-center mt-2"><span className="text-[13px] font-extrabold">{c.price}</span><span className="text-[11px] font-bold" style={{ color: app.g1 }}>{c.students}</span></div></div>
            </motion.div>
          ))}
        </Scene>
      )}
      {step === 1 && (
        <Scene k="lm1" className="p-6 grid grid-cols-[1fr_300px] gap-5">
          <div>
            <div className="relative h-[340px] rounded-[16px] bg-[#0F1117] overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0" style={{ background: `radial-gradient(50% 60% at 30% 40%, ${app.g1}55, transparent), radial-gradient(40% 50% at 80% 70%, ${app.g2}55, transparent)` }} />
              <span className="relative w-16 h-16 rounded-full bg-white/15 backdrop-blur flex items-center justify-center"><Play className="w-7 h-7 text-white fill-white" /></span>
              <motion.span className="absolute text-[11px] font-mono text-white/30" animate={{ x: [-200, 150, -80], y: [-120, 60, 140] }} transition={{ repeat: Infinity, duration: 8 }}>{d.watermark}</motion.span>
              <div className="absolute bottom-4 left-5 right-5 h-1.5 rounded-full bg-white/20 overflow-hidden"><motion.div className="h-full rounded-full" style={{ background: app.g1 }} initial={{ width: '20%' }} animate={{ width: '64%' }} transition={{ duration: 2.6, ease: 'linear' }} /></div>
            </div>
            <div className="mt-4 text-[17px] font-extrabold">{d.lesson}</div>
            <div className="text-[12.5px] text-black/50">{d.lessonMeta}</div>
          </div>
          <Panel title="Course content">
            {d.curriculum.map((l, i) => (
              <div key={l} className="px-4 py-2.5 border-t border-black/5 first:border-0 flex items-center gap-2.5 text-[12px]" style={i === 2 ? { background: `${app.g1}0f` } : undefined}>
                <span className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: i < 2 ? '#12B76A' : i === 2 ? app.g1 : '#E4E7EC' }}>{i < 2 ? <Check className="w-3 h-3 text-white" /> : i === 2 ? <Play className="w-2.5 h-2.5 text-white fill-white" /> : null}</span>
                <span className={i === 2 ? 'font-extrabold' : 'font-semibold text-black/70'}>{l}</span>
              </div>
            ))}
          </Panel>
        </Scene>
      )}
      {step === 2 && (
        <Scene k="lm2" className="p-6 grid grid-cols-[1fr_260px] gap-5">
          <Panel className="p-6">
            <div className="text-[11px] font-bold text-black/45">Question 7 of 25 · +4 / −1</div>
            <div className="text-[18px] font-extrabold mt-2 leading-snug">{d.quiz.q}</div>
            <div className="mt-5 space-y-2.5">
              {d.quiz.options.map((o, i) => (
                <motion.div key={o} className="rounded-[12px] border-2 px-4 py-3 text-[13px] font-semibold flex items-center gap-3" initial={{ borderColor: '#EAECF0' }} animate={i === d.quiz.correct ? { borderColor: app.g1, background: `${app.g1}0d` } : {}} transition={{ delay: 0.9 }}>
                  <span className="w-7 h-7 rounded-full bg-[#F2F4F7] flex items-center justify-center text-[12px] font-extrabold">{'ABCD'[i]}</span>{o}
                </motion.div>
              ))}
            </div>
          </Panel>
          <Panel title="Question palette">
            <div className="p-4 grid grid-cols-5 gap-2">
              {Array.from({ length: 25 }).map((_, i) => {
                const st = i < 6 ? 'a' : i === 6 ? 'c' : [9, 13].includes(i) ? 'r' : 'n';
                const bg = { a: '#12B76A', c: app.g1, r: '#7A5AF8', n: '#F2F4F7' }[st];
                return <span key={i} className="h-[34px] rounded-[9px] text-[12px] font-bold flex items-center justify-center" style={{ background: bg, color: st === 'n' ? '#344054' : '#fff' }}>{i + 1}</span>;
              })}
            </div>
            <div className="px-4 pb-4 text-[12px] font-bold flex items-center gap-2"><Clock className="w-4 h-4" style={{ color: app.g1 }} />Time left 42:18</div>
          </Panel>
        </Scene>
      )}
      {step === 3 && (
        <Scene k="lm3" className="p-6 space-y-4">
          <div className="grid grid-cols-4 gap-4">{d.kpis.map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
          <div className="grid grid-cols-[1.5fr_1fr] gap-4">
            <Panel title="Enrolments"><Bars app={app} values={[30, 42, 38, 55, 61, 58, 72, 80, 76, 88]} h={220} /></Panel>
            <Panel title="Top courses">{d.courses.slice(0, 4).map((c) => <div key={c.title} className="px-4 py-2.5 border-t border-black/5 first:border-0 flex justify-between text-[12px]"><span className="font-semibold truncate pr-2">{c.emoji} {c.title}</span><span className="font-bold">{c.students}</span></div>)}</Panel>
          </div>
        </Scene>
      )}
    </Shell>
  );
}

/* ================================ HRMS ================================ */
export function HrmsWeb({ app, step }) {
  const d = app.data;
  return (
    <Shell app={app} nav={d.nav} active={[0, 1, 2, 3][step]} title={(d.stepTitles || [d.title, 'People', 'Payroll run', 'Approvals'])[step]} sub={d.sub}>
      {step === 0 && (
        <Scene k="hr0" className="p-6 space-y-4">
          <div className="grid grid-cols-4 gap-4">{d.kpis.map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
          <Panel title="Attendance heatmap · this month">
            <div className="p-5 grid grid-cols-[repeat(26,1fr)] gap-1.5">
              {Array.from({ length: 26 * 6 }).map((_, i) => {
                const v = (i * 37 + (i % 7) * 11) % 100;
                return <motion.span key={i} className="aspect-square rounded-[4px]" style={{ background: v > 85 ? '#F04438' : v > 70 ? '#FDB022' : app.g1, opacity: v > 70 ? 1 : 0.35 + (v / 100) * 0.65 }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: (i % 26) * 0.02 }} />;
              })}
            </div>
          </Panel>
        </Scene>
      )}
      {step === 1 && (
        <Scene k="hr1" className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            {['All', ...[...new Set(d.people.map((r) => r[1]))].slice(0, 3)].map((f, i) => <span key={f} className="h-[32px] px-3 rounded-[10px] text-[12px] font-bold flex items-center" style={i === 0 ? { background: app.g1, color: '#fff' } : { background: '#fff', border: '1px solid #0001' }}>{f}</span>)}
            <span className="ml-auto h-[32px] px-3 rounded-[10px] bg-white border border-black/10 text-[12px] font-bold flex items-center gap-1.5"><FileText className="w-3.5 h-3.5" />Export</span>
            <span className="h-[32px] px-3 rounded-[10px] text-white text-[12px] font-bold flex items-center gap-1.5" style={{ background: grad(app, 100) }}><Plus className="w-3.5 h-3.5" />Add new</span>
          </div>
          <Panel><Table cols={d.peopleCols || ['Employee', 'Department', 'Shift', 'Check-in', 'Status', 'CTC']} rows={d.people} statusCol={4} /><Pager shown={d.people.length} app={app} /></Panel>
          <div className="grid grid-cols-4 gap-4">{d.kpis.map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
        </Scene>
      )}
      {step === 2 && (
        <Scene k="hr2" className="p-6 grid grid-cols-[1fr_380px] gap-5">
          <Panel title={d.runTitle || `Payroll · ${d.month}`}>
            <div className="p-5 space-y-4">
              {d.payrollSteps.map((s, i) => (
                <div key={s} className="flex items-center gap-3">
                  <motion.span className="w-8 h-8 rounded-full flex items-center justify-center" initial={{ background: '#E4E7EC' }} animate={{ background: app.g1 }} transition={{ delay: 0.3 + i * 0.4 }}><Check className="w-4 h-4 text-white" /></motion.span>
                  <span className="text-[13px] font-semibold flex-1">{s}</span>
                  <motion.span className="text-[11px] font-bold text-[#067647]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.4 }}>Done</motion.span>
                </div>
              ))}
            </div>
          </Panel>
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.2 }}>
            <Panel title={d.slipTitle || 'Salary slip preview'} className="text-[12px]">
              <div className="p-4 space-y-1.5">
                <div className="font-extrabold">{d.slip.name}</div><div className="text-black/50 text-[11px] mb-2">{d.slip.role}</div>
                {d.slip.rows.map(([k, v]) => <div key={k} className="flex justify-between"><span className="text-black/55">{k}</span><span className="font-semibold tabular-nums">{v}</span></div>)}
                <div className="flex justify-between border-t border-black/5 pt-1.5 text-[14px] font-extrabold"><span>{d.netLabel || 'Net pay'}</span><span>{d.slip.net}</span></div>
              </div>
            </Panel>
          </motion.div>
        </Scene>
      )}
      {step === 3 && (
        <Scene k="hr3" className="p-6 space-y-3">
          <Toast show>{d.approveToast || 'Leave approved · employee notified on app'}</Toast>
          <div className="flex gap-2">{[`Pending · ${d.approvals.length - 1}`, 'Approved', 'Rejected', 'All'].map((f, i) => <span key={f} className="h-[32px] px-3 rounded-[10px] text-[12px] font-bold flex items-center" style={i === 0 ? { background: app.g1, color: '#fff' } : { background: '#fff', border: '1px solid #0001' }}>{f}</span>)}</div>
          {d.approvals.map(([n, t, dates], i) => (
            <motion.div key={n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }} className="rounded-[14px] bg-white border border-black/5 p-4 flex items-center gap-4">
              <span className="w-10 h-10 rounded-full text-white font-extrabold text-[13px] flex items-center justify-center" style={{ background: grad(app) }}>{n.split(' ').map((w) => w[0]).join('')}</span>
              <div className="flex-1 leading-tight"><div className="text-[13px] font-bold">{n}</div><div className="text-[11.5px] text-black/50">{t} · {dates}</div></div>
              {i === 0 ? <Status s="Approved" /> : <><span className="h-[32px] px-3 rounded-[9px] border border-black/10 text-[12px] font-bold flex items-center">Reject</span><span className="h-[32px] px-3 rounded-[9px] text-white text-[12px] font-bold flex items-center" style={{ background: app.g1 }}>Approve</span></>}
            </motion.div>
          ))}
          <Panel title="Requests this week" right={<span className="text-[11px] font-bold text-black/40">Synced with calendar</span>}>
            <div className="p-4 grid grid-cols-6 gap-3">
              {[['Mon', 1], ['Tue', 3], ['Wed', 2], ['Thu', 0], ['Fri', 4], ['Sat', 1]].map(([day, n], i) => (
                <div key={day} className="rounded-[10px] bg-[#F5F6F8] px-3 py-2">
                  <div className="text-[10.5px] font-bold text-black/45">{day}</div>
                  <div className="flex items-end justify-between mt-1"><span className="text-[16px] font-extrabold tabular-nums">{n}</span><motion.span className="w-1.5 rounded-full" style={{ background: app.g1 }} initial={{ height: 0 }} animate={{ height: 4 + n * 5 }} transition={{ delay: 0.4 + i * 0.06 }} /></div>
                </div>
              ))}
            </div>
          </Panel>
        </Scene>
      )}
    </Shell>
  );
}

/* ============================== WEBSITE ============================== */
export function WebsiteWeb({ app, step }) {
  const d = app.data;
  if (step === 3) {
    return (
      <Shell app={app} nav={['Pages', 'Leads', 'Blog', 'Media', 'SEO', 'Analytics', 'Settings']} active={1} title="Leads inbox" sub={d.domain} dark={false}>
        <Scene k="wb3" className="p-6 space-y-4">
          <Toast show>New enquiry received · auto-reply sent on WhatsApp</Toast>
          <div className="grid grid-cols-4 gap-4">{d.kpis.map(([l, v, dl], i) => <Kpi key={l} label={l} value={v} delta={dl} app={app} i={i} />)}</div>
          <Panel><Table cols={['Name', 'Interested in', 'Source', 'Received', 'Status']} rows={d.leads} statusCol={4} /></Panel>
        </Scene>
      </Shell>
    );
  }
  return (
    <div className="absolute inset-0 bg-white flex flex-col">
      <div className="h-[64px] border-b border-black/5 flex items-center px-10 gap-8">
        <span className="flex items-center gap-2 text-[17px] font-extrabold"><span className="w-8 h-8 rounded-[10px] text-white flex items-center justify-center text-[13px]" style={{ background: grad(app) }}>N</span>{d.brand}</span>
        <nav className="flex gap-6 text-[13px] font-semibold text-black/60 ml-6">{d.menu.map((m) => <span key={m}>{m}</span>)}</nav>
        <span className="ml-auto h-[38px] px-4 rounded-full text-white text-[12.5px] font-bold flex items-center" style={{ background: grad(app, 100) }}>{d.navCta}</span>
        <Menu className="w-5 h-5 text-black/40" />
      </div>
      <div className="flex-1 relative overflow-hidden">
        {step === 0 && (
          <Scene k="wb0" className="px-14 pt-16 grid grid-cols-[1.1fr_1fr] gap-10">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-bold" style={{ background: `${app.g1}14`, color: app.g1 }}><Globe2 className="w-3.5 h-3.5" />{d.kicker}</span>
              <div className="text-[46px] font-extrabold leading-[1.05] tracking-tight mt-4"><TypeText text={d.headline} speed={0.03} /></div>
              <div className="text-[15px] text-black/55 mt-4 max-w-[440px]">{d.subline}</div>
              <div className="flex gap-3 mt-7">
                <span className="h-[48px] px-6 rounded-full text-white text-[14px] font-extrabold flex items-center gap-2" style={{ background: grad(app, 100) }}>{d.cta}<ArrowRight className="w-4 h-4" /></span>
                <span className="h-[48px] px-6 rounded-full border border-black/15 text-[14px] font-bold flex items-center">{d.cta2}</span>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="relative h-[420px] rounded-[28px] overflow-hidden" style={{ background: grad(app, 140) }}>
              <motion.span className="absolute inset-0 flex items-center justify-center text-[150px]" animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 4 }}>{d.heroEmoji}</motion.span>
              {d.floatStats.map(([k, v], i) => (
                <motion.div key={k} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 0.2 }} className="absolute rounded-[14px] bg-white px-4 py-2.5 shadow-xl" style={i === 0 ? { left: 20, bottom: 30 } : { right: 20, top: 30 }}>
                  <div className="text-[18px] font-extrabold">{v}</div><div className="text-[11px] text-black/50 font-semibold">{k}</div>
                </motion.div>
              ))}
            </motion.div>
          </Scene>
        )}
        {step === 1 && (
          <Scene k="wb1" className="px-14 pt-12">
            <div className="text-center"><div className="text-[12px] font-bold uppercase tracking-[0.2em]" style={{ color: app.g1 }}>{d.servicesKicker}</div><div className="text-[34px] font-extrabold mt-2">{d.servicesTitle}</div></div>
            <div className="grid grid-cols-3 gap-5 mt-10">
              {d.services.map(([e, t, s], i) => (
                <motion.div key={t} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.12 }} className="rounded-[20px] border border-black/5 bg-[#FAFAF9] p-6">
                  <span className="w-12 h-12 rounded-[14px] flex items-center justify-center text-[24px]" style={{ background: `${app.g1}18` }}>{e}</span>
                  <div className="text-[16px] font-extrabold mt-4">{t}</div>
                  <div className="text-[13px] text-black/55 mt-1 leading-relaxed">{s}</div>
                </motion.div>
              ))}
            </div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-6 rounded-[20px] px-7 py-5 flex items-center justify-between text-white" style={{ background: grad(app, 110) }}>
              <div><div className="text-[18px] font-extrabold">{d.formTitle}</div><div className="text-[12.5px] text-white/75 mt-0.5">{d.formPoints[0]}</div></div>
              <span className="h-[44px] px-5 rounded-full bg-white text-[13px] font-extrabold flex items-center gap-2 shrink-0" style={{ color: app.g1 }}>{d.cta}<ArrowRight className="w-4 h-4" /></span>
            </motion.div>
          </Scene>
        )}
        {step === 2 && (
          <Scene k="wb2" className="px-14 pt-10 grid grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-[34px] font-extrabold leading-tight">{d.formTitle}</div>
              <div className="text-[14px] text-black/55 mt-3">{d.formSub}</div>
              <div className="mt-6 space-y-2 text-[13px] font-semibold">{d.formPoints.map((x) => <div key={x} className="flex items-center gap-2"><Check className="w-4 h-4 text-[#12B76A]" />{x}</div>)}</div>
            </div>
            <div className="rounded-[22px] bg-white border border-black/10 shadow-2xl p-6 space-y-3">
              {d.form.map(([k, v], i) => (
                <div key={k} className="rounded-[12px] border border-black/10 px-4 py-2.5">
                  <div className="text-[10.5px] font-bold uppercase text-black/40">{k}</div>
                  <div className="text-[14px] font-semibold h-[20px]"><TypeText text={v} start={0.2 + i * 0.6} speed={0.03} /></div>
                </div>
              ))}
              <span className="relative h-[48px] rounded-[12px] text-white text-[14px] font-extrabold flex items-center justify-center" style={{ background: grad(app, 100) }}><span className="absolute inset-0 rounded-[12px] demo-ping" style={{ border: `2px solid ${app.g1}` }} />{d.formCta}</span>
            </div>
          </Scene>
        )}
      </div>
    </div>
  );
}

export const webIcons = { CircleDollarSign, Calendar, GitBranch };

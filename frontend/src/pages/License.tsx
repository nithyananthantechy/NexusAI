import { useState } from 'react';
import { CalendarDays, CheckCircle, Clock, Plus, X, Zap } from 'lucide-react';

type PlanType = 'starter' | 'professional' | 'enterprise';

interface LicenseDay {
  date: string;
  plan: PlanType;
  seats: number;
  used: number;
  status: 'active' | 'expired' | 'future';
}

const PLAN_CONFIG: Record<PlanType, { label: string; color: string; bg: string; seats: number; price: number }> = {
  starter:      { label: 'Starter',      color: 'text-accent',    bg: 'bg-accent/20 border-accent/30',      seats: 5,   price: 99   },
  professional: { label: 'Professional', color: 'text-primary',   bg: 'bg-primary/20 border-primary/30',    seats: 25,  price: 299  },
  enterprise:   { label: 'Enterprise',   color: 'text-purple-400',bg: 'bg-purple-500/20 border-purple-500/30', seats: 999, price: 999 },
};

// Generate calendar for current month
const generateCalendar = (): LicenseDay[] => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  return Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const date = new Date(year, month, day);
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const isPast = date < today && date.toDateString() !== today.toDateString();
    const isFuture = date > today;
    const plan: PlanType = day <= 10 ? 'starter' : day <= 20 ? 'professional' : 'enterprise';

    return {
      date: dateStr,
      plan,
      seats: PLAN_CONFIG[plan].seats,
      used: isPast ? Math.floor(Math.random() * PLAN_CONFIG[plan].seats * 0.8) : 0,
      status: isPast ? 'active' : isFuture ? 'future' : 'active',
    };
  });
};

const CALENDAR = generateCalendar();
const today = new Date().toISOString().split('T')[0];

const License = () => {
  const [days] = useState<LicenseDay[]>(CALENDAR);
  const [selected, setSelected] = useState<LicenseDay | null>(days.find(d => d.date === today) ?? null);
  const [showAssign, setShowAssign] = useState(false);
  const [assignOrg, setAssignOrg] = useState('');
  const [assignStartDate, setAssignStartDate] = useState(today);
  const [assignEndDate, setAssignEndDate] = useState(today);
  const [assignPlan, setAssignPlan] = useState<PlanType>('professional');

  const currentPlan = selected?.plan ?? 'professional';
  const cfg = PLAN_CONFIG[currentPlan];
  const totalActiveSeats = days.filter(d => d.status === 'active').reduce((s, d) => s + d.seats, 0);

  const monthName = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
  const firstDay = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getDay();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">License Management</h1>
          <p className="text-muted text-sm mt-1">Day-wise license plan assignment and seat utilization tracking.</p>
        </div>
        <button
          onClick={() => { setAssignStartDate(today); setAssignEndDate(today); setShowAssign(true); }}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={16} /> Create License
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center"><Zap size={18} className="text-primary" /></div>
          <div>
            <p className="text-xl font-bold text-white capitalize">{currentPlan.replace('_', ' ')}</p>
            <p className="text-xs text-muted">Active Plan Today</p>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center"><CheckCircle size={18} className="text-accent" /></div>
          <div>
            <p className="text-xl font-bold text-white">{cfg.seats === 999 ? 'Unlimited' : cfg.seats}</p>
            <p className="text-xs text-muted">Seats Today</p>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-warning/15 flex items-center justify-center"><Clock size={18} className="text-warning" /></div>
          <div>
            <p className="text-xl font-bold text-white">{totalActiveSeats > 900 ? 'Unlimited' : totalActiveSeats}</p>
            <p className="text-xs text-muted">Total Seats (Month)</p>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-purple-500/15 flex items-center justify-center"><CalendarDays size={18} className="text-purple-400" /></div>
          <div>
            <p className="text-xl font-bold text-white">{days.length}</p>
            <p className="text-xs text-muted">Days This Month</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-6">
          <h3 className="font-semibold mb-4 text-white">{monthName} — License Calendar</h3>

          {/* Legend */}
          <div className="flex gap-3 mb-4 flex-wrap">
            {(Object.entries(PLAN_CONFIG) as [PlanType, typeof PLAN_CONFIG[PlanType]][]).map(([plan, c]) => (
              <div key={plan} className={`flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full border ${c.bg} ${c.color}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {c.label}
              </div>
            ))}
            <div className="flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full border border-border text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-muted/30" />
              Future
            </div>
          </div>

          {/* Day grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
              <div key={d} className="text-[10px] text-muted py-1">{d}</div>
            ))}
            {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
            {days.map((day) => {
              const d = parseInt(day.date.split('-')[2]);
              const isToday = day.date === today;
              const isSel = selected?.date === day.date;
              const cfg = PLAN_CONFIG[day.plan];
              return (
                <button
                  key={day.date}
                  onClick={() => setSelected(day)}
                  className={`aspect-square rounded-lg text-xs font-medium flex flex-col items-center justify-center transition-all border ${
                    isSel ? 'ring-2 ring-primary scale-105' : ''
                  } ${isToday ? 'ring-2 ring-white/30' : ''} ${
                    day.status === 'future'
                      ? 'border-border/30 text-muted/30 bg-white/[0.01]'
                      : `${cfg.bg} ${cfg.color}`
                  }`}
                >
                  <span>{d}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected day detail */}
        <div className="bg-surface border border-border rounded-xl p-6">
          <h3 className="font-semibold mb-4 text-white">Day Details</h3>
          {selected ? (
            <div className="space-y-4">
              <div className="text-center py-4 bg-background/50 rounded-xl border border-border/50">
                <p className="text-3xl font-bold text-white">{parseInt(selected.date.split('-')[2])}</p>
                <p className="text-xs text-muted mt-1">{new Date(selected.date + 'T12:00:00').toLocaleDateString('en', { weekday: 'long', month: 'long' })}</p>
              </div>

              <div className={`p-3 rounded-xl border text-center ${PLAN_CONFIG[selected.plan].bg} ${PLAN_CONFIG[selected.plan].color}`}>
                <p className="text-xs uppercase tracking-wider opacity-70 mb-0.5">Plan</p>
                <p className="font-bold text-lg capitalize">{selected.plan.replace('_',' ')}</p>
                <p className="text-xs opacity-70 mt-0.5">${PLAN_CONFIG[selected.plan].price}/month</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Total Seats</span>
                  <span className="font-medium text-white">{selected.seats === 999 ? 'Unlimited' : selected.seats}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Status</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                    selected.status === 'active' ? 'bg-accent/15 text-accent' :
                    selected.status === 'future' ? 'bg-primary/15 text-primary' :
                    'bg-muted/15 text-muted'
                  }`}>{selected.status}</span>
                </div>
                {selected.status !== 'future' && selected.seats < 999 && (
                  <>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Seats Used</span>
                      <span className="font-medium text-white">{selected.used} / {selected.seats}</span>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-primary to-accent transition-all"
                        style={{ width: `${Math.min(100, (selected.used / selected.seats) * 100)}%` }}
                      />
                    </div>
                  </>
                )}
              </div>

              <button
                onClick={() => { setAssignStartDate(selected.date); setAssignEndDate(selected.date); setShowAssign(true); }}
                className="w-full px-4 py-2 bg-white/5 hover:bg-white/10 border border-border text-sm text-white rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <Pencil size={14} /> Edit License for this Day
              </button>
            </div>
          ) : (
            <p className="text-muted text-sm text-center py-8">Select a day from the calendar</p>
          )}
        </div>
      </div>

      {/* Create License Modal */}
      {showAssign && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-white">Create Client License</h3>
              <button onClick={() => setShowAssign(false)} className="text-muted hover:text-white"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">Client / Organization</label>
                <input type="text" value={assignOrg} onChange={e => setAssignOrg(e.target.value)} placeholder="e.g. Acme Corp"
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">Start Date</label>
                  <input type="date" value={assignStartDate} onChange={e => setAssignStartDate(e.target.value)}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">End Date</label>
                  <input type="date" value={assignEndDate} onChange={e => setAssignEndDate(e.target.value)}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">License Tier</label>
                <div className="space-y-2">
                  {(Object.entries(PLAN_CONFIG) as [PlanType, typeof PLAN_CONFIG[PlanType]][]).map(([plan, c]) => (
                    <button
                      key={plan}
                      onClick={() => setAssignPlan(plan)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm transition-all ${
                        assignPlan === plan ? `${c.bg} ${c.color} ring-1 ring-current` : 'border-border text-muted hover:border-muted/50 hover:text-white'
                      }`}
                    >
                      <span className="font-medium capitalize">{plan.replace('_',' ')}</span>
                      <span className="text-xs opacity-70">{c.seats === 999 ? 'Unlimited' : c.seats} seats · ${c.price}/mo</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button onClick={() => setShowAssign(false)} className="flex-1 px-4 py-2 text-sm text-muted border border-border rounded-lg hover:text-white transition-all">Cancel</button>
              <button onClick={() => setShowAssign(false)} className="flex-1 px-4 py-2 text-sm bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-all">Generate License</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Quick fix for missing Pencil import in JSX
const Pencil = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>
  </svg>
);

export default License;

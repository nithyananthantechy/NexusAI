import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { DollarSign, TrendingUp, Cpu, Bot, Server } from 'lucide-react';

interface AIAsset {
  id: number;
  name: string;
  type: string;
  owner: string;
  status: 'active' | 'idle' | 'offline';
  risk: 'Low' | 'Medium' | 'High';
  cost: string;
}

const fetchAssets = async (): Promise<AIAsset[]> => {
  const { data } = await axios.get('http://localhost:8000/api/v1/assets');
  return data;
};

const parseCost = (cost: string) => parseInt(cost.replace(/[^0-9.-]+/g, '')) || 0;

const COLORS = { Agent: '#3b82f6', Model: '#8b5cf6', 'MCP Server': '#22c55e' };
const TYPE_ICON: Record<string, React.ReactNode> = {
  Agent: <Bot size={14} className="text-primary" />,
  Model: <Cpu size={14} className="text-purple-400" />,
  'MCP Server': <Server size={14} className="text-accent" />,
};

const CostAnalytics = () => {
  const { data: assets = [], isLoading } = useQuery({ queryKey: ['assets'], queryFn: fetchAssets });

  const totalCost = assets.reduce((s, a) => s + parseCost(a.cost), 0);

  // By type
  const byType = ['Agent', 'Model', 'MCP Server'].map((type) => ({
    name: type,
    cost: assets.filter((a) => a.type === type).reduce((s, a) => s + parseCost(a.cost), 0),
    count: assets.filter((a) => a.type === type).length,
  }));

  // By team
  const teams = [...new Set(assets.map((a) => a.owner))];
  const byTeam = teams.map((team) => ({
    name: team,
    cost: assets.filter((a) => a.owner === team).reduce((s, a) => s + parseCost(a.cost), 0),
  }));

  const mostExpensive = [...assets].sort((a, b) => parseCost(b.cost) - parseCost(a.cost))[0];

  if (isLoading) return <div className="p-8 text-center text-muted">Loading cost data...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Cost Analytics</h1>
        <p className="text-muted text-sm mt-1">Real-time AI spend breakdown across your enterprise.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Total MTD Spend</p>
            <h2 className="text-3xl font-bold text-white">${totalCost.toLocaleString()}</h2>
            <p className="text-xs text-accent mt-1 flex items-center gap-1"><TrendingUp size={10} /> Live from {assets.length} assets</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-warning/15 flex items-center justify-center text-warning">
            <DollarSign size={22} />
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Avg. Cost / Asset</p>
            <h2 className="text-3xl font-bold text-white">
              ${assets.length ? Math.round(totalCost / assets.length).toLocaleString() : 0}
            </h2>
            <p className="text-xs text-muted mt-1">Across all types</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center text-primary">
            <TrendingUp size={22} />
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-muted text-xs uppercase tracking-wider mb-1">Highest Cost Asset</p>
            <h2 className="text-lg font-bold text-white truncate max-w-[140px]">{mostExpensive?.name ?? '—'}</h2>
            <p className="text-xs text-warning mt-1">{mostExpensive?.cost} / month</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center text-accent">
            <Cpu size={22} />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-border rounded-xl p-6">
          <h3 className="text-base font-semibold mb-5">Spend by Asset Type</h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byType} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3139" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip contentStyle={{ backgroundColor: '#16181d', border: '1px solid #2d3139', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} formatter={(v: any) => [`$${v}`, 'Cost']} />
                <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
                  {byType.map((entry) => (
                    <Cell key={entry.name} fill={COLORS[entry.name as keyof typeof COLORS] ?? '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6">
          <h3 className="text-base font-semibold mb-5">Spend by Team</h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byTeam} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3139" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip contentStyle={{ backgroundColor: '#16181d', border: '1px solid #2d3139', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} formatter={(v: any) => [`$${v}`, 'Cost']} />
                <Bar dataKey="cost" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detail table */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border bg-white/[0.02]">
          <h3 className="text-base font-semibold">Asset Cost Breakdown</h3>
        </div>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-border text-muted text-[10px] uppercase tracking-wider">
              <th className="px-6 py-3">Asset Name</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Owner</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Cost (MTD)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {assets.map((asset) => (
              <tr key={`${asset.type}-${asset.id}`} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-3 font-medium text-white flex items-center gap-2">
                  {TYPE_ICON[asset.type]}
                  {asset.name}
                </td>
                <td className="px-6 py-3 text-muted">{asset.type}</td>
                <td className="px-6 py-3 text-muted">{asset.owner}</td>
                <td className="px-6 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${
                    asset.status === 'active' ? 'bg-accent/15 text-accent' :
                    asset.status === 'idle' ? 'bg-warning/15 text-warning' :
                    'bg-muted/15 text-muted'
                  }`}>{asset.status}</span>
                </td>
                <td className="px-6 py-3 text-right font-mono font-medium text-white">{asset.cost}</td>
              </tr>
            ))}
            {assets.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-8 text-center text-muted">No assets found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CostAnalytics;

import { 
  Bot, 
  Cpu, 
  Server, 
  TrendingUp, 
  DollarSign, 
  Activity,
  ShieldAlert
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Jan', agents: 400, cost: 2400 },
  { name: 'Feb', agents: 300, cost: 1398 },
  { name: 'Mar', agents: 200, cost: 9800 },
  { name: 'Apr', agents: 278, cost: 3908 },
  { name: 'May', agents: 189, cost: 4800 },
  { name: 'Jun', agents: 239, cost: 3800 },
];

interface MetricCardProps {
  title: string;
  value: string;
  subValue: string;
  icon: LucideIcon;
  color: string;
}

const MetricCard = ({ title, value, subValue, icon: Icon, color }: MetricCardProps) => (
  <div className="bg-surface border border-border rounded-lg p-6 flex flex-col gap-4">
    <div className="flex items-center justify-between">
      <span className="text-muted text-sm font-medium">{title}</span>
      <div className={`p-2 rounded-md ${color} bg-opacity-10`}>
        <Icon size={20} className={color.replace('bg-', 'text-')} />
      </div>
    </div>
    <div>
      <h3 className="text-2xl font-bold">{value}</h3>
      <p className="text-xs text-muted mt-1 flex items-center gap-1">
        <TrendingUp size={12} className="text-accent" />
        <span className="text-accent">{subValue}</span> from last month
      </p>
    </div>
  </div>
);

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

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

const ExecutiveDashboard = () => {
  const { data: assets = [], isLoading } = useQuery({
    queryKey: ['assets'],
    queryFn: fetchAssets,
  });

  const totalAssets = assets.length;
  const totalAgents = assets.filter(a => a.type === 'Agent').length;
  const totalModels = assets.filter(a => a.type === 'Model').length;
  const totalMCPs = assets.filter(a => a.type === 'MCP Server').length;
  
  // Basic calculation for cost parsing strings like "$120"
  const totalCost = assets.reduce((sum, asset) => {
    const costValue = parseInt(asset.cost.replace(/[^0-9.-]+/g,"")) || 0;
    return sum + costValue;
  }, 0);

  const highRiskCount = assets.filter(a => a.risk === 'High').length;
  const riskScore = totalAssets > 0 ? Math.max(0, 100 - (highRiskCount * 20)) : 100;

  if (isLoading) {
    return <div className="p-8 text-center text-muted">Loading dashboard metrics...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Executive Dashboard</h1>
        <p className="text-muted text-sm mt-1">Overview of your enterprise AI footprint and risk posture.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <MetricCard title="Total AI Assets" value={totalAssets.toString()} subValue="Live" icon={Activity} color="bg-primary" />
        <MetricCard title="Total Agents" value={totalAgents.toString()} subValue="Live" icon={Bot} color="bg-accent" />
        <MetricCard title="Registered Models" value={totalModels.toString()} subValue="Live" icon={Cpu} color="bg-primary" />
        <MetricCard title="MCP Servers" value={totalMCPs.toString()} subValue="Live" icon={Server} color="bg-primary" />
        <MetricCard title="Security Risk Score" value={`${riskScore}/100`} subValue={riskScore < 80 ? "Warning" : "Good"} icon={ShieldAlert} color={riskScore < 80 ? "bg-danger" : "bg-accent"} />
        <MetricCard title="Estimated AI Cost" value={`$${totalCost.toLocaleString()}`} subValue="Live" icon={DollarSign} color="bg-warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold mb-6">Agent Activity Over Time</h3>
          <div style={{ width: '100%', minHeight: 300 }}>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorAgents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3139" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#16181d', border: '1px solid #2d3139', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="agents" stroke="#3b82f6" fillOpacity={1} fill="url(#colorAgents)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold mb-6">Cost by Business Unit</h3>
          <div style={{ width: '100%', minHeight: 300 }}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3139" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#16181d', border: '1px solid #2d3139', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="cost" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveDashboard;

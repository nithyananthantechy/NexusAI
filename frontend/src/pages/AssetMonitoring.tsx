import { useState, useEffect } from 'react';
import { Activity, Cpu, Network, Server, ArrowUpRight, ArrowDownRight, Database } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

interface AIAsset {
  id: number;
  name: string;
  type: string;
  status: string;
}

const fetchAssets = async (): Promise<AIAsset[]> => {
  const { data } = await axios.get('http://localhost:8000/api/v1/assets');
  return data;
};

// Generate random mock metrics for an asset
const generateMetrics = () => ({
  cpu: Math.floor(Math.random() * 60) + 10,
  memory: Math.floor(Math.random() * 50) + 20,
  disk: Math.floor(Math.random() * 40) + 30,
  netIn: Math.floor(Math.random() * 500) + 50,
  netOut: Math.floor(Math.random() * 800) + 100,
});

const AssetMonitoring = () => {
  const { data: assets = [], isLoading } = useQuery({ queryKey: ['assets'], queryFn: fetchAssets });
  
  // Store live metrics for each asset
  const [metrics, setMetrics] = useState<Record<number, ReturnType<typeof generateMetrics>>>({});

  // Simulate live metric updates
  useEffect(() => {
    if (assets.length === 0) return;
    
    // Initial generation
    const initial: Record<number, ReturnType<typeof generateMetrics>> = {};
    assets.forEach(a => { initial[a.id] = generateMetrics(); });
    setMetrics(initial);

    // Update interval
    const timer = setInterval(() => {
      setMetrics(prev => {
        const next = { ...prev };
        assets.forEach(a => {
          if (!next[a.id]) return;
          // Add some jitter
          next[a.id] = {
            cpu: Math.min(100, Math.max(0, next[a.id].cpu + (Math.random() * 10 - 5))),
            memory: Math.min(100, Math.max(0, next[a.id].memory + (Math.random() * 4 - 2))),
            disk: next[a.id].disk, // disk doesn't fluctuate wildly
            netIn: Math.max(0, next[a.id].netIn + (Math.random() * 100 - 50)),
            netOut: Math.max(0, next[a.id].netOut + (Math.random() * 100 - 50)),
          };
        });
        return next;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [assets]);

  const getMetricColor = (val: number) => {
    if (val > 85) return 'bg-danger';
    if (val > 70) return 'bg-warning';
    return 'bg-primary';
  };

  const getMetricTextColor = (val: number) => {
    if (val > 85) return 'text-danger';
    if (val > 70) return 'text-warning';
    return 'text-primary';
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-3">
            <Activity className="text-primary" /> Live Asset Monitoring
          </h1>
          <p className="text-muted text-sm mt-1">Real-time hardware utilization metrics for all discovered AI models, agents, and MCP servers.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center"><Cpu size={18} className="text-primary" /></div>
          <div>
            <p className="text-xl font-bold text-white">42%</p>
            <p className="text-xs text-muted">Avg CPU Load</p>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center"><Database size={18} className="text-accent" /></div>
          <div>
            <p className="text-xl font-bold text-white">68%</p>
            <p className="text-xs text-muted">Avg Memory Usage</p>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-warning/15 flex items-center justify-center"><Network size={18} className="text-warning" /></div>
          <div>
            <p className="text-xl font-bold text-white">1.2 TB</p>
            <p className="text-xs text-muted">Network In/Out</p>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-danger/15 flex items-center justify-center"><Server size={18} className="text-danger" /></div>
          <div>
            <p className="text-xl font-bold text-white">2</p>
            <p className="text-xs text-muted">Assets at High Load</p>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-muted">Connecting to telemetry stream...</div>
        ) : assets.length === 0 ? (
          <div className="p-8 text-center text-muted">No active assets found to monitor.</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-muted font-medium uppercase text-[10px] tracking-wider bg-white/5">
                <th className="px-6 py-4 text-white">Asset</th>
                <th className="px-6 py-4 text-white w-48">CPU Usage</th>
                <th className="px-6 py-4 text-white w-48">Memory Usage</th>
                <th className="px-6 py-4 text-white w-48">Disk I/O</th>
                <th className="px-6 py-4 text-white">Network (In / Out)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {assets.map(asset => {
                const m = metrics[asset.id];
                if (!m) return null;

                return (
                  <tr key={asset.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-white">{asset.name}</p>
                      <p className="text-xs text-muted">{asset.type} • <span className="capitalize">{asset.status}</span></p>
                    </td>
                    
                    {/* CPU */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`text-xs font-bold ${getMetricTextColor(m.cpu)}`}>{m.cpu.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-1000 ${getMetricColor(m.cpu)}`} style={{ width: `${m.cpu}%` }} />
                      </div>
                    </td>

                    {/* Memory */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className={`text-xs font-bold ${getMetricTextColor(m.memory)}`}>{m.memory.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-1000 ${getMetricColor(m.memory)}`} style={{ width: `${m.memory}%` }} />
                      </div>
                    </td>

                    {/* Disk */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-muted">{m.disk.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-border rounded-full h-1.5 overflow-hidden">
                        <div className="h-full rounded-full bg-muted transition-all duration-1000" style={{ width: `${m.disk}%` }} />
                      </div>
                    </td>

                    {/* Network */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <ArrowDownRight size={14} className="text-primary" />
                          <span className="text-xs text-white">{Math.round(m.netIn)} KB/s</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <ArrowUpRight size={14} className="text-accent" />
                          <span className="text-xs text-white">{Math.round(m.netOut)} KB/s</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AssetMonitoring;

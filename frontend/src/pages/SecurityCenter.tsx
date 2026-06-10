import { Shield, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

interface AIAsset {
  id: number;
  name: string;
  type: string;
  owner: string;
  status: 'active' | 'idle' | 'offline';
  risk: 'Low' | 'Medium' | 'High';
}

const fetchAssets = async (): Promise<AIAsset[]> => {
  const { data } = await axios.get('http://localhost:8000/api/v1/assets');
  return data;
};

const SecurityCenter = () => {
  const { data: assets = [], isLoading } = useQuery({
    queryKey: ['assets'],
    queryFn: fetchAssets,
  });

  const highRiskAssets = assets.filter(a => a.risk === 'High' || a.risk === 'Medium');
  const activeAssets = assets.filter(a => a.status === 'active');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Security Center</h1>
          <p className="text-muted text-sm mt-1">Centralized view of AI security posture and active threats.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface border border-border p-6 rounded-lg flex items-center justify-between">
          <div>
            <p className="text-muted text-sm mb-1">Total Monitored Assets</p>
            <h2 className="text-3xl font-bold text-white">{assets.length}</h2>
          </div>
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
            <Shield size={24} />
          </div>
        </div>
        
        <div className="bg-surface border border-border p-6 rounded-lg flex items-center justify-between">
          <div>
            <p className="text-muted text-sm mb-1">Active Assets</p>
            <h2 className="text-3xl font-bold text-white">{activeAssets.length}</h2>
          </div>
          <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent">
            <Activity size={24} />
          </div>
        </div>

        <div className="bg-surface border border-border p-6 rounded-lg flex items-center justify-between">
          <div>
            <p className="text-muted text-sm mb-1">High/Medium Risk</p>
            <h2 className="text-3xl font-bold text-warning">{highRiskAssets.length}</h2>
          </div>
          <div className="w-12 h-12 bg-warning/20 rounded-full flex items-center justify-center text-warning">
            <AlertTriangle size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-4">Risk Assets</h3>
          {isLoading ? (
            <p className="text-muted">Analyzing...</p>
          ) : highRiskAssets.length === 0 ? (
            <div className="flex items-center gap-2 text-accent">
              <CheckCircle size={16} />
              <span>No high or medium risk assets detected.</span>
            </div>
          ) : (
            <div className="space-y-4">
              {highRiskAssets.map(asset => (
                <div key={asset.id} className="flex items-center justify-between p-4 border border-border/50 rounded-lg bg-background/50">
                  <div className="flex items-center gap-3">
                    <AlertTriangle size={16} className={asset.risk === 'High' ? 'text-danger' : 'text-warning'} />
                    <div>
                      <p className="font-medium text-white">{asset.name}</p>
                      <p className="text-xs text-muted">{asset.type} • {asset.owner}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${asset.risk === 'High' ? 'bg-danger/20 text-danger' : 'bg-warning/20 text-warning'}`}>
                    {asset.risk} Risk
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-surface border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-4">Recent Security Events</h3>
          <div className="space-y-4">
            <div className="p-4 border border-border/50 rounded-lg bg-background/50">
              <p className="font-medium text-white mb-1">Unauthorized API Access Attempt</p>
              <p className="text-xs text-muted">Blocked request to Sales_Bot_01 from untrusted IP.</p>
              <p className="text-xs text-muted mt-2">2 mins ago</p>
            </div>
            <div className="p-4 border border-border/50 rounded-lg bg-background/50">
              <p className="font-medium text-white mb-1">New Model Deployed</p>
              <p className="text-xs text-muted">Llama 3 was registered by Engineering.</p>
              <p className="text-xs text-muted mt-2">1 hr ago</p>
            </div>
            <div className="p-4 border border-border/50 rounded-lg bg-background/50">
              <p className="font-medium text-white mb-1">Policy Update Applied</p>
              <p className="text-xs text-muted">Global PII filtering policy was successfully updated.</p>
              <p className="text-xs text-muted mt-2">3 hrs ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityCenter;

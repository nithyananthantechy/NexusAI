import { useState } from 'react';
import { Bot, Cpu, Server, Plus, Filter, X, CheckCircle, Loader2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import ActionMenu from '../components/ActionMenu';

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

const createAsset = async (newAsset: { name: string; type: string; owner: string }) => {
  const { data } = await axios.post('http://localhost:8000/api/v1/assets', newAsset);
  return data;
};

const AIDiscovery = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAssetName, setNewAssetName] = useState('');
  const [newAssetType, setNewAssetType] = useState('Agent');
  const [newAssetOwner, setNewAssetOwner] = useState('');
  const [verifying, setVerifying] = useState<number | null>(null);

  const handleVerify = (id: number) => {
    setVerifying(id);
    setTimeout(() => setVerifying(null), 1500);
  };

  const { data: assets = [], isLoading, isError } = useQuery({
    queryKey: ['assets'],
    queryFn: fetchAssets,
  });

  const mutation = useMutation({
    mutationFn: createAsset,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assets'] });
      setIsModalOpen(false);
      setNewAssetName('');
      setNewAssetOwner('');
      setNewAssetType('Agent');
    },
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssetName || !newAssetOwner) return;
    mutation.mutate({ name: newAssetName, type: newAssetType, owner: newAssetOwner });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-accent bg-accent';
      case 'idle': return 'text-warning bg-warning';
      default: return 'text-muted bg-muted';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-accent';
      case 'Medium': return 'text-warning';
      case 'High': return 'text-danger';
      default: return 'text-muted';
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'Agent': return <Bot size={16} className="text-primary" />;
      case 'Model': return <Cpu size={16} className="text-accent" />;
      case 'MCP Server': return <Server size={16} className="text-primary" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-8 relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">AI Discovery</h1>
          <p className="text-muted text-sm mt-1">Global inventory of all AI assets across your organization.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <Plus size={18} />
          Register Asset
        </button>
      </div>

      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={14} />
              <select className="bg-background border border-border rounded-md pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:border-primary appearance-none text-white">
                <option>All Types</option>
                <option>Agents</option>
                <option>Models</option>
                <option>MCP Servers</option>
              </select>
            </div>
            <div className="relative">
              <select className="bg-background border border-border rounded-md px-4 py-1.5 text-xs focus:outline-none focus:border-primary appearance-none text-white">
                <option>All Owners</option>
                <option>Engineering</option>
                <option>Marketing</option>
                <option>Finance</option>
              </select>
            </div>
          </div>
          <span className="text-xs text-muted font-medium">{assets.length} total assets discovered</span>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-8 text-center text-muted">Loading assets...</div>
          ) : isError ? (
            <div className="p-8 text-center text-danger">Failed to load assets. Ensure the backend is running.</div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted font-medium uppercase text-[10px] tracking-wider">
                  <th className="px-6 py-4 text-white">Asset Name</th>
                  <th className="px-6 py-4 text-white">Type</th>
                  <th className="px-6 py-4 text-white">Owner / Team</th>
                  <th className="px-6 py-4 text-white">Status</th>
                  <th className="px-6 py-4 text-white">Risk Level</th>
                  <th className="px-6 py-4 text-white">Cost (MTD)</th>
                  <th className="px-6 py-4 text-right text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {assets.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-muted">
                      No assets found. Click 'Register Asset' to add one.
                    </td>
                  </tr>
                ) : (
                  assets.map((asset) => (
                    <tr key={`${asset.type}-${asset.id}`} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-4 font-medium text-white">{asset.name}</td>
                      <td className="px-6 py-4 text-white">
                        <div className="flex items-center gap-2">
                          {getIcon(asset.type)}
                          <span>{asset.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted">{asset.owner}</td>
                      <td className="px-6 py-4 text-white">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(asset.status)}`}></div>
                            <span className="capitalize">{asset.status}</span>
                          </div>
                          <button
                            onClick={() => handleVerify(asset.id)}
                            disabled={verifying === asset.id}
                            className="text-[10px] uppercase tracking-widest flex items-center gap-1 px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-muted hover:text-white transition-colors"
                          >
                            {verifying === asset.id ? <Loader2 size={10} className="animate-spin" /> : <CheckCircle size={10} />}
                            {verifying === asset.id ? 'Verifying...' : 'Verify'}
                          </button>
                        </div>
                      </td>
                      <td className={`px-6 py-4 font-medium ${getRiskColor(asset.risk)}`}>{asset.risk}</td>
                      <td className="px-6 py-4 text-white">{asset.cost}</td>
                      <td className="px-6 py-4 text-right">
                        <ActionMenu assetId={asset.id} assetName={asset.name} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-background/80 flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-lg shadow-xl w-full max-w-md">
            <div className="p-4 border-b border-border flex justify-between items-center">
              <h2 className="text-lg font-semibold">Register New Asset</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-muted hover:text-white">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleRegister} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted mb-1">Asset Name</label>
                <input 
                  type="text" 
                  value={newAssetName}
                  onChange={(e) => setNewAssetName(e.target.value)}
                  className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors text-white"
                  placeholder="e.g. Sales-Bot-v3"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted mb-1">Asset Type</label>
                <select 
                  value={newAssetType}
                  onChange={(e) => setNewAssetType(e.target.value)}
                  className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors text-white"
                >
                  <option value="Agent">Agent</option>
                  <option value="Model">Model</option>
                  <option value="MCP Server">MCP Server</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted mb-1">Owner / Team</label>
                <input 
                  type="text" 
                  value={newAssetOwner}
                  onChange={(e) => setNewAssetOwner(e.target.value)}
                  className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors text-white"
                  placeholder="e.g. Sales Team"
                  required
                />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-md text-sm font-medium text-muted hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={mutation.isPending}
                  className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
                >
                  {mutation.isPending ? 'Registering...' : 'Register Asset'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIDiscovery;

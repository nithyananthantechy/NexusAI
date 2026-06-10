import { Cpu } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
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

const fetchModels = async (): Promise<AIAsset[]> => {
  const { data } = await axios.get('http://localhost:8000/api/v1/assets');
  return data.filter((asset: AIAsset) => asset.type === 'Model');
};

const Models = () => {
  const { data: models = [], isLoading, isError } = useQuery({
    queryKey: ['assets', 'model'],
    queryFn: fetchModels,
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-accent/15 text-accent';
      case 'idle': return 'bg-warning/15 text-warning';
      default: return 'bg-muted/15 text-muted';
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

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">AI Models Registry</h1>
          <p className="text-muted text-sm mt-1">Catalog and monitor all generative models used across the enterprise.</p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-8 text-center text-muted">Loading models...</div>
          ) : isError ? (
            <div className="p-8 text-center text-danger">Failed to load models.</div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted font-medium uppercase text-[10px] tracking-wider">
                  <th className="px-6 py-4 text-white">Model Name</th>
                  <th className="px-6 py-4 text-white">Team</th>
                  <th className="px-6 py-4 text-white">Status</th>
                  <th className="px-6 py-4 text-white">Risk Level</th>
                  <th className="px-6 py-4 text-white">Cost (MTD)</th>
                  <th className="px-6 py-4 text-right text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {models.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-muted">
                      No models registered yet. Go to AI Discovery to register one.
                    </td>
                  </tr>
                ) : (
                  models.map((model) => (
                    <tr key={model.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-4 font-medium text-white">
                        <div className="flex items-center gap-3">
                          <Cpu size={16} className="text-primary" />
                          {model.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted">{model.owner}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${getStatusColor(model.status)}`}>
                          {model.status}
                        </span>
                      </td>
                      <td className={`px-6 py-4 font-medium ${getRiskColor(model.risk)}`}>{model.risk}</td>
                      <td className="px-6 py-4 text-white">{model.cost}</td>
                      <td className="px-6 py-4 text-right">
                        <ActionMenu assetId={model.id} assetName={model.name} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Models;

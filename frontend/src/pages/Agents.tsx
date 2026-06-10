import { Bot } from 'lucide-react';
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

const fetchAgents = async (): Promise<AIAsset[]> => {
  const { data } = await axios.get('http://localhost:8000/api/v1/assets');
  return data.filter((asset: AIAsset) => asset.type === 'Agent');
};

const Agents = () => {
  const { data: agents = [], isLoading, isError } = useQuery({
    queryKey: ['assets', 'agent'],
    queryFn: fetchAgents,
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-accent/15 text-accent';
      case 'idle': return 'bg-warning/15 text-warning';
      default: return 'bg-muted/15 text-muted';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Agents Inventory</h1>
          <p className="text-muted text-sm mt-1">Manage and monitor all autonomous agents in your organization.</p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-8 text-center text-muted">Loading agents...</div>
          ) : isError ? (
            <div className="p-8 text-center text-danger">Failed to load agents.</div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted font-medium uppercase text-[10px] tracking-wider">
                  <th className="px-6 py-4 text-white">Agent Name</th>
                  <th className="px-6 py-4 text-white">Team</th>
                  <th className="px-6 py-4 text-white">Status</th>
                  <th className="px-6 py-4 text-white">Cost (MTD)</th>
                  <th className="px-6 py-4 text-right text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {agents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-muted">
                      No agents registered yet. Go to AI Discovery to register one.
                    </td>
                  </tr>
                ) : (
                  agents.map((agent) => (
                    <tr key={agent.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-4 font-medium text-white">
                        <div className="flex items-center gap-3">
                          <Bot size={16} className="text-primary" />
                          {agent.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted">{agent.owner}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${getStatusColor(agent.status)}`}>
                          {agent.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-white">{agent.cost}</td>
                      <td className="px-6 py-4 text-right">
                        <ActionMenu assetId={agent.id} assetName={agent.name} />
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

export default Agents;

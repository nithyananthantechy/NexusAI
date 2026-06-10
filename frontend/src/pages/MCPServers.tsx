import { Server, Activity } from 'lucide-react';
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

const fetchMCPServers = async (): Promise<AIAsset[]> => {
  const { data } = await axios.get('http://localhost:8000/api/v1/assets');
  return data.filter((asset: AIAsset) => asset.type === 'MCP Server');
};

const MCPServers = () => {
  const { data: servers = [], isLoading, isError } = useQuery({
    queryKey: ['assets', 'mcp'],
    queryFn: fetchMCPServers,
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
          <h1 className="text-2xl font-bold">MCP Servers Hub</h1>
          <p className="text-muted text-sm mt-1">Monitor the health and connectivity of your Model Control Plane servers.</p>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-8 text-center text-muted">Loading MCP servers...</div>
          ) : isError ? (
            <div className="p-8 text-center text-danger">Failed to load MCP servers.</div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-muted font-medium uppercase text-[10px] tracking-wider">
                  <th className="px-6 py-4 text-white">Server Name</th>
                  <th className="px-6 py-4 text-white">Team</th>
                  <th className="px-6 py-4 text-white">Status</th>
                  <th className="px-6 py-4 text-white">Health</th>
                  <th className="px-6 py-4 text-right text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {servers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-muted">
                      No MCP servers registered yet. Go to AI Discovery to register one.
                    </td>
                  </tr>
                ) : (
                  servers.map((server) => (
                    <tr key={server.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-4 font-medium text-white">
                        <div className="flex items-center gap-3">
                          <Server size={16} className="text-primary" />
                          {server.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted">{server.owner}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${getStatusColor(server.status)}`}>
                          {server.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-accent flex items-center gap-2 text-xs">
                        <Activity size={14} />
                        100% Uptime
                      </td>
                      <td className="px-6 py-4 text-right">
                        <ActionMenu assetId={server.id} assetName={server.name} />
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

export default MCPServers;

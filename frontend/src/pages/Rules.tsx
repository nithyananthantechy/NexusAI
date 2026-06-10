import { useState } from 'react';
import { AlertTriangle, Plus, Trash2, Bell, Cpu, DollarSign, Settings as SettingsIcon } from 'lucide-react';

interface Rule {
  id: string;
  type: 'cost' | 'performance';
  assetType: 'Model' | 'Agent' | 'MCP Server';
  metric: string;
  operator: '>' | '<' | '==';
  threshold: number;
  action: 'email' | 'webhook' | 'shutdown';
}

const INITIAL_RULES: Rule[] = [
  { id: '1', type: 'cost', assetType: 'Model', metric: 'Daily Cost ($)', operator: '>', threshold: 100, action: 'email' },
  { id: '2', type: 'performance', assetType: 'MCP Server', metric: 'CPU Usage (%)', operator: '>', threshold: 85, action: 'email' },
];

const Rules = () => {
  const [rules, setRules] = useState<Rule[]>(INITIAL_RULES);
  const [showModal, setShowModal] = useState(false);
  const [newRule, setNewRule] = useState<Partial<Rule>>({
    type: 'performance',
    assetType: 'Agent',
    metric: 'CPU Usage (%)',
    operator: '>',
    threshold: 80,
    action: 'email',
  });

  const handleDelete = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setRules(prev => [...prev, { ...newRule, id: Date.now().toString() } as Rule]);
    setShowModal(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-3">
            <AlertTriangle className="text-warning" /> Rules & Thresholds
          </h1>
          <p className="text-muted text-sm mt-1">Configure automated alerts and actions based on asset cost and performance metrics.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={16} /> Create Rule
        </button>
      </div>

      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-muted font-medium uppercase text-[10px] tracking-wider bg-white/5">
              <th className="px-6 py-4 text-white">Rule Type</th>
              <th className="px-6 py-4 text-white">Target Asset Type</th>
              <th className="px-6 py-4 text-white">Condition</th>
              <th className="px-6 py-4 text-white">Action</th>
              <th className="px-6 py-4 text-right text-white">Manage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rules.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-muted">No rules configured.</td>
              </tr>
            ) : (
              rules.map(rule => (
                <tr key={rule.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border ${
                      rule.type === 'cost' ? 'bg-accent/15 text-accent border-accent/30' : 'bg-warning/15 text-warning border-warning/30'
                    }`}>
                      {rule.type === 'cost' ? <DollarSign size={12} /> : <Cpu size={12} />}
                      <span className="capitalize">{rule.type} Limit</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-white">{rule.assetType}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-white">
                      <span className="text-muted">{rule.metric}</span>
                      <span className="font-mono text-primary font-bold">{rule.operator}</span>
                      <span className="font-bold">{rule.threshold}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-xs text-white capitalize">
                      <Bell size={14} className="text-primary" /> {rule.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDelete(rule.id)} className="p-2 text-muted hover:text-danger hover:bg-danger/10 rounded-md transition-all">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-xl shadow-2xl w-full max-w-md p-6">
            <h3 className="font-semibold text-white mb-5 flex items-center gap-2">
              <SettingsIcon size={18} className="text-primary" /> Create New Rule
            </h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">Rule Type</label>
                <select
                  value={newRule.type}
                  onChange={(e) => setNewRule({ ...newRule, type: e.target.value as 'cost' | 'performance' })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:border-primary"
                >
                  <option value="performance">Performance Threshold</option>
                  <option value="cost">Cost Limit</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">Target Asset Type</label>
                <select
                  value={newRule.assetType}
                  onChange={(e) => setNewRule({ ...newRule, assetType: e.target.value as any })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:border-primary"
                >
                  <option value="Agent">Agents</option>
                  <option value="Model">Models</option>
                  <option value="MCP Server">MCP Servers</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">Metric</label>
                  <select
                    value={newRule.metric}
                    onChange={(e) => setNewRule({ ...newRule, metric: e.target.value })}
                    className="w-full bg-background border border-border rounded-lg px-2 py-2 text-sm text-white focus:border-primary"
                  >
                    {newRule.type === 'cost' ? (
                      <>
                        <option value="Daily Cost ($)">Daily Cost ($)</option>
                        <option value="Monthly Cost ($)">Monthly Cost ($)</option>
                      </>
                    ) : (
                      <>
                        <option value="CPU Usage (%)">CPU Usage (%)</option>
                        <option value="Memory Usage (%)">Memory Usage (%)</option>
                        <option value="Network (KB/s)">Network (KB/s)</option>
                      </>
                    )}
                  </select>
                </div>
                <div className="col-span-1">
                  <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">Operator</label>
                  <select
                    value={newRule.operator}
                    onChange={(e) => setNewRule({ ...newRule, operator: e.target.value as any })}
                    className="w-full bg-background border border-border rounded-lg px-2 py-2 text-sm text-white focus:border-primary font-mono"
                  >
                    <option value=">">&gt; (Greater Than)</option>
                    <option value="<">&lt; (Less Than)</option>
                  </select>
                </div>
                <div className="col-span-1">
                  <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">Threshold</label>
                  <input
                    type="number"
                    value={newRule.threshold}
                    onChange={(e) => setNewRule({ ...newRule, threshold: Number(e.target.value) })}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:border-primary font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-muted mb-1.5 uppercase tracking-wider">Action</label>
                <select
                  value={newRule.action}
                  onChange={(e) => setNewRule({ ...newRule, action: e.target.value as any })}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:border-primary"
                >
                  <option value="email">Send Email Alert</option>
                  <option value="webhook">Trigger Webhook</option>
                  <option value="shutdown">Force Shutdown Asset</option>
                </select>
              </div>
              <div className="mt-6 flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 text-sm text-muted border border-border rounded-lg hover:text-white transition-all">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2 text-sm bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-all">Save Rule</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rules;

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Building2, ChevronDown, ChevronRight, Bot, Cpu, Server, Plus, X, Globe } from 'lucide-react';
import { useState } from 'react';

interface AIAsset {
  id: number;
  name: string;
  type: string;
  owner: string;
  status: 'active' | 'idle' | 'offline';
  risk: 'Low' | 'Medium' | 'High';
  cost: string;
}

interface Organization {
  id: string;
  name: string;
  description: string;
  industry: string;
  adminEmail: string;
  createdAt: string;
}

const fetchAssets = async (): Promise<AIAsset[]> => {
  const { data } = await axios.get('http://localhost:8000/api/v1/assets');
  return data;
};

const parseCost = (cost: string) => parseInt(cost.replace(/[^0-9.-]+/g, '')) || 0;

const TYPE_ICON: Record<string, React.ReactNode> = {
  Agent: <Bot size={14} className="text-primary" />,
  Model: <Cpu size={14} className="text-purple-400" />,
  'MCP Server': <Server size={14} className="text-accent" />,
};

const INITIAL_ORGS: Organization[] = [
  { id: '1', name: 'Nitechspark',    description: 'Core AI infrastructure and product development.', industry: 'Technology',     adminEmail: 'admin@nitechspark.com',    createdAt: '2025-01-01' },
  { id: '2', name: 'Customer BU',   description: 'Customer-facing AI agents and support tools.',     industry: 'Customer Service', adminEmail: 'cs@nitechspark.com',       createdAt: '2025-02-01' },
  { id: '3', name: 'Engineering',   description: 'ML models and AI infrastructure engineering.',       industry: 'Engineering',     adminEmail: 'eng@nitechspark.com',      createdAt: '2025-02-15' },
];

const Organizations = () => {
  const { data: assets = [], isLoading } = useQuery({ queryKey: ['assets'], queryFn: fetchAssets });
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [orgs, setOrgs] = useState<Organization[]>(INITIAL_ORGS);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', industry: '', adminEmail: '', adminPassword: '', licensePlan: 'professional' });
  const [activeView, setActiveView] = useState<'orgs' | 'teams'>('orgs');

  const teams = [...new Set(assets.map((a) => a.owner))];

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleCreate = () => {
    if (!form.name) return;
    const newOrg: Organization = { ...form, id: Date.now().toString(), createdAt: new Date().toISOString().split('T')[0] };
    setOrgs(prev => [...prev, newOrg]);
    setForm({ name: '', description: '', industry: '', adminEmail: '', adminPassword: '', licensePlan: 'professional' });
    setShowModal(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Organizations</h1>
          <p className="text-muted text-sm mt-1">Manage organizations and AI asset ownership mapped to business units.</p>
        </div>
        <button
          id="create-org-btn"
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={16} /> Create Organization
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface border border-border rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-white">{orgs.length}</p>
          <p className="text-xs text-muted mt-1">Organizations</p>
        </div>
        <div className="bg-surface border border-border rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-white">{assets.length}</p>
          <p className="text-xs text-muted mt-1">Total AI Assets</p>
        </div>
        <div className="bg-surface border border-border rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-primary">{assets.filter(a => a.status === 'active').length}</p>
          <p className="text-xs text-muted mt-1">Active Assets</p>
        </div>
        <div className="bg-surface border border-border rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-warning">{assets.filter(a => a.risk === 'High').length}</p>
          <p className="text-xs text-muted mt-1">High Risk</p>
        </div>
      </div>

      {/* View tabs */}
      <div className="flex gap-2 border-b border-border">
        {(['orgs', 'teams'] as const).map(v => (
          <button key={v} onClick={() => setActiveView(v)}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px capitalize ${
              activeView === v ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-white'
            }`}
          >
            {v === 'orgs' ? `Organizations (${orgs.length})` : `Asset Teams (${teams.length})`}
          </button>
        ))}
      </div>

      {/* Organizations list */}
      {activeView === 'orgs' && (
        <div className="space-y-4">
          {orgs.map(org => (
            <div key={org.id} className="bg-surface border border-border rounded-xl p-5 hover:bg-white/[0.01] transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 border border-primary/20 flex items-center justify-center">
                    <Globe size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-base">{org.name}</p>
                    <p className="text-sm text-muted mt-0.5">{org.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      {org.industry && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-border/50 text-muted uppercase tracking-wider">{org.industry}</span>
                      )}
                      {org.adminEmail && (
                        <span className="text-xs text-muted">{org.adminEmail}</span>
                      )}
                      <span className="text-xs text-muted/50">Created {org.createdAt}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Asset Teams view (from live data) */}
      {activeView === 'teams' && (
        <div className="space-y-4">
          {isLoading && <div className="p-8 text-center text-muted">Loading teams...</div>}
          {!isLoading && teams.length === 0 && (
            <div className="bg-surface border border-border rounded-xl p-10 text-center text-muted">
              No teams found. Register assets in AI Discovery first.
            </div>
          )}
          {teams.map((team) => {
            const teamAssets = assets.filter((a) => a.owner === team);
            const teamCost = teamAssets.reduce((s, a) => s + parseCost(a.cost), 0);
            const isExpanded = expanded.has(team);

            return (
              <div key={team} className="bg-surface border border-border rounded-xl overflow-hidden">
                <button onClick={() => toggle(team)}
                  className="w-full flex items-center justify-between px-6 py-4 hover:bg-white/[0.03] transition-colors text-left">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                      <Building2 size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{team}</p>
                      <p className="text-xs text-muted mt-0.5">{teamAssets.length} asset{teamAssets.length !== 1 ? 's' : ''} · ${teamCost.toLocaleString()} MTD</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {['Agent', 'Model', 'MCP Server'].map((type) => {
                      const count = teamAssets.filter((a) => a.type === type).length;
                      if (!count) return null;
                      return <span key={type} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-muted border border-border/50">{count} {type}{count !== 1 ? 's' : ''}</span>;
                    })}
                    {isExpanded ? <ChevronDown size={16} className="text-muted" /> : <ChevronRight size={16} className="text-muted" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-border">
                    {teamAssets.map((asset, idx) => (
                      <div key={asset.id} className={`flex items-center justify-between px-6 py-3 hover:bg-white/[0.02] transition-colors ${idx < teamAssets.length - 1 ? 'border-b border-border/50' : ''}`}>
                        <div className="flex items-center gap-3">
                          <div className="ml-8">{TYPE_ICON[asset.type]}</div>
                          <div>
                            <p className="text-sm font-medium text-white">{asset.name}</p>
                            <p className="text-xs text-muted">{asset.type}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${asset.status === 'active' ? 'bg-accent/15 text-accent' : asset.status === 'idle' ? 'bg-warning/15 text-warning' : 'bg-muted/15 text-muted'}`}>{asset.status}</span>
                          <span className={`text-xs font-medium ${asset.risk === 'High' ? 'text-danger' : asset.risk === 'Medium' ? 'text-warning' : 'text-accent'}`}>{asset.risk} Risk</span>
                          <span className="text-sm font-mono text-white w-16 text-right">{asset.cost}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Create Organization Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h3 className="font-semibold text-white">Create Organization</h3>
              <button onClick={() => setShowModal(false)} className="text-muted hover:text-white"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: 'Organization Name', key: 'name', type: 'text', placeholder: 'e.g. Nitechspark Engineering' },
                { label: 'Description', key: 'description', type: 'text', placeholder: 'Brief description of this org' },
                { label: 'Industry', key: 'industry', type: 'text', placeholder: 'e.g. Technology, Finance' },
                { label: 'Admin Email', key: 'adminEmail', type: 'email', placeholder: 'admin@org.com' },
                { label: 'Admin Password', key: 'adminPassword', type: 'password', placeholder: '••••••••' },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">{label}</label>
                  <input
                    type={type}
                    value={(form as Record<string, string>)[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-muted/40 focus:outline-none focus:border-primary transition-all"
                    placeholder={placeholder}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">Initial License Plan</label>
                <select
                  value={form.licensePlan}
                  onChange={e => setForm(f => ({ ...f, licensePlan: e.target.value }))}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary transition-all"
                >
                  <option value="starter">Starter (5 seats)</option>
                  <option value="professional">Professional (25 seats)</option>
                  <option value="enterprise">Enterprise (Unlimited)</option>
                </select>
                <p className="text-[10px] text-muted mt-1.5">Creating this organization will automatically generate an admin user account and assign this license plan.</p>
              </div>
            </div>
            <div className="px-6 pb-5 flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-muted border border-border rounded-lg hover:text-white transition-all">Cancel</button>
              <button onClick={handleCreate} className="px-4 py-2 text-sm bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-all">Create Organization</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Organizations;

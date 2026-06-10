import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Shield, CheckCircle, AlertTriangle, XCircle, ShieldAlert } from 'lucide-react';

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

type PolicyStatus = 'active' | 'warning' | 'inactive';

interface Policy {
  id: string;
  name: string;
  description: string;
  status: PolicyStatus;
  category: string;
}

const POLICIES: Policy[] = [
  { id: 'pii', name: 'PII Filtering', description: 'All AI outputs are scanned for personally identifiable information before delivery.', status: 'active', category: 'Data Privacy' },
  { id: 'model-gate', name: 'Model Approval Gate', description: 'New AI models require security review and executive sign-off before production deployment.', status: 'active', category: 'Access Control' },
  { id: 'data-residency', name: 'Data Residency', description: 'Ensure AI workloads process data within approved geographic boundaries.', status: 'warning', category: 'Compliance' },
  { id: 'audit-log', name: 'Audit Logging', description: 'All interactions with AI assets are logged with full attribution for compliance audits.', status: 'active', category: 'Auditability' },
  { id: 'rate-limit', name: 'API Rate Limiting', description: 'Per-agent API rate limits enforced to prevent runaway cost and abuse.', status: 'active', category: 'Access Control' },
  { id: 'hallucination', name: 'Hallucination Detection', description: 'Responses are cross-checked against a grounding corpus to flag potential hallucinations.', status: 'inactive', category: 'Quality' },
];

const STATUS_CONFIG: Record<PolicyStatus, { label: string; icon: React.ReactNode; cls: string }> = {
  active: { label: 'Active', icon: <CheckCircle size={14} />, cls: 'text-accent bg-accent/15 border-accent/30' },
  warning: { label: 'Warning', icon: <AlertTriangle size={14} />, cls: 'text-warning bg-warning/15 border-warning/30' },
  inactive: { label: 'Inactive', icon: <XCircle size={14} />, cls: 'text-muted bg-muted/10 border-border' },
};

const Governance = () => {
  const { data: assets = [], isLoading } = useQuery({ queryKey: ['assets'], queryFn: fetchAssets });

  const highRisk = assets.filter(a => a.risk === 'High');
  const mediumRisk = assets.filter(a => a.risk === 'Medium');
  const activePolicies = POLICIES.filter(p => p.status === 'active').length;
  const complianceScore = Math.round((activePolicies / POLICIES.length) * 100);

  const scoreColor = complianceScore >= 80 ? '#22c55e' : complianceScore >= 60 ? '#f59e0b' : '#ef4444';
  const circumference = 2 * Math.PI * 36;
  const strokeDashoffset = circumference - (complianceScore / 100) * circumference;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">AI Governance</h1>
        <p className="text-muted text-sm mt-1">Policy compliance, risk remediation, and regulatory adherence across all AI assets.</p>
      </div>

      {/* Score + summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* Compliance score ring */}
        <div className="bg-surface border border-border rounded-xl p-6 flex flex-col items-center justify-center md:col-span-1">
          <svg width="100" height="100" viewBox="0 0 100 100" className="-rotate-90">
            <circle cx="50" cy="50" r="36" fill="none" stroke="#2d3139" strokeWidth="8" />
            <circle
              cx="50" cy="50" r="36" fill="none"
              stroke={scoreColor} strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
            />
          </svg>
          <div className="-mt-2 text-center">
            <p className="text-2xl font-bold" style={{ color: scoreColor }}>{complianceScore}%</p>
            <p className="text-xs text-muted">Compliance</p>
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center text-accent"><CheckCircle size={20} /></div>
          <div>
            <p className="text-2xl font-bold text-white">{activePolicies}</p>
            <p className="text-xs text-muted">Active Policies</p>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-danger/15 flex items-center justify-center text-danger"><ShieldAlert size={20} /></div>
          <div>
            <p className="text-2xl font-bold text-danger">{highRisk.length}</p>
            <p className="text-xs text-muted">High Risk Assets</p>
          </div>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-warning/15 flex items-center justify-center text-warning"><AlertTriangle size={20} /></div>
          <div>
            <p className="text-2xl font-bold text-warning">{mediumRisk.length}</p>
            <p className="text-xs text-muted">Medium Risk Assets</p>
          </div>
        </div>
      </div>

      {/* Policies */}
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border bg-white/[0.02] flex items-center gap-2">
          <Shield size={16} className="text-primary" />
          <h3 className="font-semibold">Security Policies</h3>
        </div>
        <div className="divide-y divide-border">
          {POLICIES.map((policy) => {
            const cfg = STATUS_CONFIG[policy.status];
            return (
              <div key={policy.id} className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-medium text-white">{policy.name}</p>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-muted border border-border/50 uppercase tracking-wider">{policy.category}</span>
                  </div>
                  <p className="text-xs text-muted">{policy.description}</p>
                </div>
                <div className={`ml-6 flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border font-medium ${cfg.cls}`}>
                  {cfg.icon}
                  {cfg.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Risk remediation */}
      {!isLoading && (highRisk.length > 0 || mediumRisk.length > 0) && (
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-border bg-white/[0.02] flex items-center gap-2">
            <AlertTriangle size={16} className="text-warning" />
            <h3 className="font-semibold">Remediation Queue</h3>
            <span className="ml-auto text-xs text-muted">{highRisk.length + mediumRisk.length} asset{highRisk.length + mediumRisk.length !== 1 ? 's' : ''} need attention</span>
          </div>
          <div className="divide-y divide-border">
            {[...highRisk, ...mediumRisk].map((asset) => (
              <div key={asset.id} className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center gap-3">
                  <AlertTriangle size={14} className={asset.risk === 'High' ? 'text-danger' : 'text-warning'} />
                  <div>
                    <p className="text-sm font-medium text-white">{asset.name}</p>
                    <p className="text-xs text-muted">{asset.type} · {asset.owner}</p>
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  asset.risk === 'High' ? 'bg-danger/15 text-danger border border-danger/30' : 'bg-warning/15 text-warning border border-warning/30'
                }`}>{asset.risk} Risk</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!isLoading && highRisk.length === 0 && mediumRisk.length === 0 && (
        <div className="bg-surface border border-border rounded-xl p-8 flex items-center gap-3 text-accent">
          <CheckCircle size={20} />
          <p className="font-medium">All assets are within acceptable risk thresholds.</p>
        </div>
      )}
    </div>
  );
};

export default Governance;

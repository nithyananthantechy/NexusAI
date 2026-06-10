import { useState } from 'react';
import { Settings as SettingsIcon, Globe, ShieldCheck, Bell, Lock, AlertTriangle, Send, Save } from 'lucide-react';

interface ToggleProps {
  id: string;
  checked: boolean;
  onChange: () => void;
}

const Toggle = ({ id, checked, onChange }: ToggleProps) => (
  <button id={id} onClick={onChange} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${checked ? 'bg-primary' : 'bg-border'}`}>
    <span className={`inline-block w-4 h-4 transform rounded-full bg-white transition-transform shadow-sm ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
  </button>
);

const SectionCard = ({ title, icon: Icon, children }: { title: string; icon: React.ElementType; children: React.ReactNode }) => (
  <div className="bg-surface border border-border rounded-xl overflow-hidden">
    <div className="px-6 py-4 border-b border-border bg-white/[0.02] flex items-center gap-2">
      <Icon size={16} className="text-primary" />
      <h3 className="font-semibold">{title}</h3>
    </div>
    <div className="p-6 space-y-5">{children}</div>
  </div>
);

const FieldRow = ({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) => (
  <div className="flex items-center justify-between gap-6">
    <div className="flex-1">
      <p className="text-sm font-medium text-white">{label}</p>
      {description && <p className="text-xs text-muted mt-0.5">{description}</p>}
    </div>
    <div className="flex-shrink-0">{children}</div>
  </div>
);

const Settings = () => {
  const [orgName, setOrgName] = useState('Nitechspark Enterprise');
  const [timezone, setTimezone] = useState('Asia/Kolkata');
  const [mfaRequired, setMfaRequired] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [riskAlerts, setRiskAlerts] = useState(true);
  const [costBreachAlerts, setCostBreachAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  // Password State
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [pwdMsg, setPwdMsg] = useState<{type: 'success'|'error', text: string} | null>(null);

  // Mock Alert State
  const [alertSent, setAlertSent] = useState<string | null>(null);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPwd !== confirmPwd) {
      setPwdMsg({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    if (newPwd.length < 6) {
      setPwdMsg({ type: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }
    setPwdMsg({ type: 'success', text: 'Password successfully updated.' });
    setCurrentPwd('');
    setNewPwd('');
    setConfirmPwd('');
    setTimeout(() => setPwdMsg(null), 3000);
  };

  const triggerMockAlert = (type: string) => {
    setAlertSent(type);
    setTimeout(() => setAlertSent(null), 3000);
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">System Settings</h1>
          <p className="text-muted text-sm mt-1">Configure your NexusAI control plane preferences and security policies.</p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            saved
              ? 'bg-accent/20 text-accent border border-accent/30'
              : 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20'
          }`}
        >
          <Save size={14} />
          {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      {/* General */}
      <SectionCard title="General" icon={SettingsIcon}>
        <FieldRow label="Organization Name" description="Displayed across the control plane.">
          <input
            type="text"
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary w-56"
          />
        </FieldRow>
        <div className="border-t border-border/50" />
        <FieldRow label="Timezone" description="Used for scheduling and audit log timestamps.">
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="bg-background border border-border rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary w-56 appearance-none"
          >
            <option>Asia/Kolkata</option>
            <option>UTC</option>
            <option>America/New_York</option>
            <option>Europe/London</option>
          </select>
        </FieldRow>
      </SectionCard>

      {/* Change Password */}
      <SectionCard title="Change Password" icon={Lock}>
        <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
          {pwdMsg && (
            <div className={`p-3 rounded-lg text-sm flex items-center gap-2 ${
              pwdMsg.type === 'success' ? 'bg-accent/10 border border-accent/30 text-accent' : 'bg-danger/10 border border-danger/30 text-danger'
            }`}>
              {pwdMsg.type === 'success' ? <ShieldCheck size={16} /> : <AlertTriangle size={16} />}
              {pwdMsg.text}
            </div>
          )}
          
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">Current Password</label>
            <input
              type="password"
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
              placeholder="Enter current password"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">New Password</label>
            <input
              type="password"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
              placeholder="Enter new password"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-muted mb-1.5">Confirm New Password</label>
            <input
              type="password"
              value={confirmPwd}
              onChange={(e) => setConfirmPwd(e.target.value)}
              className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm text-white focus:border-primary focus:outline-none"
              placeholder="Confirm new password"
              required
            />
          </div>
          <button type="submit" className="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-lg transition-colors">
            Update Password
          </button>
        </form>
      </SectionCard>

      {/* Security & MFA */}
      <SectionCard title="Security & Authentication" icon={ShieldCheck}>
        <FieldRow label="Live Multi-Factor Authentication (MFA)" description="Require an OTP code from an authenticator app when logging in.">
          <Toggle id="toggle-mfa" checked={mfaRequired} onChange={() => setMfaRequired((v) => !v)} />
        </FieldRow>
        <div className="border-t border-border/50" />
        <FieldRow label="API Key Auto-Rotation" description="Automatically rotate service API keys every 90 days.">
          <Toggle id="toggle-api-rotation" checked={true} onChange={() => {}} />
        </FieldRow>
      </SectionCard>

      {/* Live Email Alerts */}
      <SectionCard title="Live Email Alerts" icon={Bell}>
        {alertSent && (
          <div className="mb-4 p-3 bg-accent/10 border border-accent/30 rounded-lg text-accent text-sm flex items-center gap-2 animate-in fade-in">
            <Send size={16} /> Mock '{alertSent}' email sent successfully to your registered address!
          </div>
        )}
        
        <FieldRow label="Master Email Alerts" description="Enable or disable all email notifications globally.">
          <Toggle id="toggle-email-alerts" checked={emailAlerts} onChange={() => setEmailAlerts((v) => !v)} />
        </FieldRow>
        
        {emailAlerts && (
          <>
            <div className="border-t border-border/50" />
            <FieldRow label="High-Risk Asset Alerts" description="Get notified immediately when a high-risk security issue is detected.">
              <div className="flex items-center gap-4">
                <button onClick={() => triggerMockAlert('High Risk')} className="text-xs px-3 py-1.5 bg-background border border-border rounded-md hover:border-primary text-muted hover:text-white transition-colors">Test Alert</button>
                <Toggle id="toggle-risk-alerts" checked={riskAlerts} onChange={() => setRiskAlerts((v) => !v)} />
              </div>
            </FieldRow>
            
            <div className="border-t border-border/50" />
            <FieldRow label="Cost Breach Alerts" description="Get an email instantly if an AI model or server breaches its set cost limit.">
              <div className="flex items-center gap-4">
                <button onClick={() => triggerMockAlert('Cost Breach')} className="text-xs px-3 py-1.5 bg-background border border-border rounded-md hover:border-primary text-muted hover:text-white transition-colors">Test Alert</button>
                <Toggle id="toggle-cost-alerts" checked={costBreachAlerts} onChange={() => setCostBreachAlerts((v) => !v)} />
              </div>
            </FieldRow>
          </>
        )}
      </SectionCard>

      {/* Version info */}
      <div className="bg-surface border border-border rounded-xl p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Globe size={16} className="text-muted" />
          <div>
            <p className="text-sm font-medium text-white">NexusAI Control Plane</p>
            <p className="text-xs text-muted">Version 2.0.0 · Powered by Nitechspark</p>
          </div>
        </div>
        <span className="text-xs text-accent bg-accent/15 border border-accent/30 px-2.5 py-1 rounded-full font-medium">Up to date</span>
      </div>
    </div>
  );
};

export default Settings;

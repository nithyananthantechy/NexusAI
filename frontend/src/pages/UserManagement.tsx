import { useState } from 'react';
import { 
  Plus, Pencil, Trash2, Shield, ShieldCheck, 
  Cpu, Server, User, X, AlertTriangle 
} from 'lucide-react';
import type { UserRole } from '../context/AuthContext';
import { ROLE_PERMISSIONS } from '../context/AuthContext';

interface ManagedUser {
  id: string;
  username: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

const ROLE_LABELS: Record<UserRole, string> = {
  super_admin:  'Super Admin',
  org_admin:    'Org Admin',
  data_analyst: 'Data Analyst',
  infra_team:   'Infra Team',
  employee:     'Employee',
};

const ROLE_COLORS: Record<UserRole, string> = {
  super_admin:  'bg-purple-500/15 text-purple-400 border-purple-500/30',
  org_admin:    'bg-primary/15 text-primary border-primary/30',
  data_analyst: 'bg-accent/15 text-accent border-accent/30',
  infra_team:   'bg-warning/15 text-warning border-warning/30',
  employee:     'bg-muted/15 text-muted border-border',
};

const ROLE_ICONS: Record<UserRole, React.ReactNode> = {
  super_admin:  <Shield size={12} />,
  org_admin:    <ShieldCheck size={12} />,
  data_analyst: <Cpu size={12} />,
  infra_team:   <Server size={12} />,
  employee:     <User size={12} />,
};

const INITIAL_USERS: ManagedUser[] = [
  { id: '1', username: 'admin',    name: 'Super Admin',      email: 'admin@nitechspark.com',    role: 'super_admin',  organization: 'Nitechspark', status: 'active',   createdAt: '2025-01-01' },
  { id: '2', username: 'orgadmin', name: 'Org Admin',        email: 'orgadmin@nitechspark.com', role: 'org_admin',    organization: 'Nitechspark', status: 'active',   createdAt: '2025-02-01' },
  { id: '3', username: 'analyst',  name: 'Data Analyst',     email: 'analyst@nitechspark.com',  role: 'data_analyst', organization: 'Nitechspark', status: 'active',   createdAt: '2025-03-01' },
  { id: '4', username: 'infra',    name: 'Infra Engineer',   email: 'infra@nitechspark.com',    role: 'infra_team',   organization: 'Nitechspark', status: 'active',   createdAt: '2025-03-15' },
  { id: '5', username: 'employee', name: 'Employee User',    email: 'employee@nitechspark.com', role: 'employee',     organization: 'Nitechspark', status: 'inactive', createdAt: '2025-04-01' },
];

const TAB_NAMES: Record<string, string> = {
  dashboard: 'Executive Dashboard', discovery: 'AI Discovery', agents: 'Agents',
  models: 'AI Models', mcp: 'MCP Servers', security: 'Security Center',
  governance: 'Governance', cost: 'Cost Analytics', organizations: 'Organizations',
  settings: 'Settings', users: 'User Management', license: 'License',
};

const emptyForm = { username: '', name: '', email: '', password: '', confirmPassword: '', role: 'employee' as UserRole, organization: 'Nitechspark', status: 'active' as 'active' | 'inactive' };

const UserManagement = () => {
  const [users, setUsers] = useState<ManagedUser[]>(INITIAL_USERS);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState<ManagedUser | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'users' | 'roles'>('users');

  const openCreate = () => { setEditUser(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (u: ManagedUser) => {
    setEditUser(u);
    setForm({ username: u.username, name: u.name, email: u.email, password: '', confirmPassword: '', role: u.role, organization: u.organization, status: u.status });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.username || !form.name || !form.email) return;
    if (editUser) {
      setUsers(prev => prev.map(u => u.id === editUser.id ? { ...u, ...form } : u));
    } else {
      const newUser: ManagedUser = { ...form, id: Date.now().toString(), createdAt: new Date().toISOString().split('T')[0] };
      setUsers(prev => [...prev, newUser]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-muted text-sm mt-1">Manage users, roles and access permissions across the organization.</p>
        </div>
        <button
          id="create-user-btn"
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-primary/20"
        >
          <Plus size={16} /> Add User
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {(Object.keys(ROLE_LABELS) as UserRole[]).map(role => {
          const count = users.filter(u => u.role === role).length;
          return (
            <div key={role} className="bg-surface border border-border rounded-xl p-4 text-center">
              <div className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border mb-2 ${ROLE_COLORS[role]}`}>
                {ROLE_ICONS[role]} {ROLE_LABELS[role]}
              </div>
              <p className="text-2xl font-bold text-white">{count}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        {(['users', 'roles'] as const).map(t => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              activeTab === t ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-white'
            }`}
          >
            {t === 'users' ? `Users (${users.length})` : 'Roles & Permissions'}
          </button>
        ))}
      </div>

      {activeTab === 'users' && (
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-border text-muted text-[10px] uppercase tracking-wider">
                <th className="px-6 py-3">User</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Organization</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Created</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                        {u.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                      </div>
                      <div>
                        <p className="font-medium text-white">{u.name}</p>
                        <p className="text-xs text-muted">@{u.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-muted">{u.email}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border ${ROLE_COLORS[u.role]}`}>
                      {ROLE_ICONS[u.role]} {ROLE_LABELS[u.role]}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-muted">{u.organization}</td>
                  <td className="px-6 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${u.status === 'active' ? 'bg-accent/15 text-accent' : 'bg-muted/15 text-muted'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-muted text-xs">{u.createdAt}</td>
                  <td className="px-6 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(u)} className="p-1.5 text-muted hover:text-white hover:bg-white/10 rounded-md transition-all">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => setDeleteConfirm(u.id)} className="p-1.5 text-muted hover:text-danger hover:bg-danger/10 rounded-md transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'roles' && (
        <div className="space-y-4">
          {(Object.entries(ROLE_PERMISSIONS) as [UserRole, string[]][]).map(([role, perms]) => (
            <div key={role} className="bg-surface border border-border rounded-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-border flex items-center gap-3 bg-white/[0.02]">
                <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border font-medium ${ROLE_COLORS[role]}`}>
                  {ROLE_ICONS[role]} {ROLE_LABELS[role]}
                </span>
                <span className="text-xs text-muted">{perms.length} tabs accessible</span>
              </div>
              <div className="p-4 flex flex-wrap gap-2">
                {Object.keys(TAB_NAMES).map(key => {
                  const allowed = perms.includes(key);
                  return (
                    <span key={key} className={`text-xs px-2.5 py-1 rounded-md border ${
                      allowed ? 'bg-accent/10 text-accent border-accent/20' : 'bg-white/[0.02] text-muted/30 border-border/30 line-through'
                    }`}>
                      {TAB_NAMES[key]}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h3 className="font-semibold text-white">{editUser ? 'Edit User' : 'Add New User'}</h3>
              <button onClick={() => setShowModal(false)} className="text-muted hover:text-white"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: 'Full Name', key: 'name', type: 'text', placeholder: 'John Doe' },
                { label: 'Username', key: 'username', type: 'text', placeholder: 'johndoe' },
                { label: 'Email', key: 'email', type: 'email', placeholder: 'john@nitechspark.com' },
                { label: 'Password', key: 'password', type: 'password', placeholder: '••••••••' },
                { label: 'Confirm Password', key: 'confirmPassword', type: 'password', placeholder: '••••••••' },
                { label: 'Organization', key: 'organization', type: 'text', placeholder: 'Nitechspark' },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">{label}</label>
                  <input
                    type={type}
                    value={(form as Record<string, string>)[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary transition-all"
                    placeholder={placeholder}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">Role</label>
                <select
                  value={form.role}
                  onChange={e => setForm(f => ({ ...f, role: e.target.value as UserRole }))}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary transition-all"
                >
                  {(Object.entries(ROLE_LABELS) as [UserRole, string][]).map(([r, l]) => (
                    <option key={r} value={r}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">Status</label>
                <select
                  value={form.status}
                  onChange={e => setForm(f => ({ ...f, status: e.target.value as 'active' | 'inactive' }))}
                  className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary transition-all"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="px-6 pb-5 flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-muted border border-border rounded-lg hover:text-white transition-all">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 text-sm bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-all">
                {editUser ? 'Save Changes' : 'Create User'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-xl shadow-2xl w-full max-w-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-danger/15 flex items-center justify-center"><AlertTriangle size={18} className="text-danger" /></div>
              <div>
                <h3 className="font-semibold text-white text-sm">Delete User</h3>
                <p className="text-xs text-muted">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-sm text-muted mb-5">Are you sure you want to remove this user from the system?</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 px-4 py-2 text-sm text-muted border border-border rounded-lg hover:text-white transition-all">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 px-4 py-2 text-sm bg-danger hover:bg-danger/90 text-white rounded-lg font-medium transition-all">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;

import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Search, Bot, Cpu, Server, Building2,
  Settings, ShieldAlert, BarChart3, ShieldCheck, LogOut,
  Users, Key, Activity, AlertTriangle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavItem {
  key: string;
  name: string;
  path: string;
  icon: React.ElementType;
  exact?: boolean;
}

const ALL_NAV_ITEMS: NavItem[] = [
  { key: 'dashboard',     name: 'Executive Dashboard', path: '/dashboard',               icon: LayoutDashboard, exact: true },
  { key: 'discovery',     name: 'AI Discovery',        path: '/dashboard/discovery',     icon: Search },
  { key: 'monitoring',    name: 'Asset Monitoring',    path: '/dashboard/monitoring',    icon: Activity },
  { key: 'rules',         name: 'Rules & Thresholds',  path: '/dashboard/rules',         icon: AlertTriangle },
  { key: 'agents',        name: 'Agents',              path: '/dashboard/agents',        icon: Bot },
  { key: 'models',        name: 'AI Models',           path: '/dashboard/models',        icon: Cpu },
  { key: 'mcp',           name: 'MCP Servers',         path: '/dashboard/mcp',           icon: Server },
  { key: 'security',      name: 'Security Center',     path: '/dashboard/security',      icon: ShieldAlert },
  { key: 'governance',    name: 'Governance',          path: '/dashboard/governance',    icon: ShieldCheck },
  { key: 'cost',          name: 'Cost Analytics',      path: '/dashboard/cost',          icon: BarChart3 },
  { key: 'organizations', name: 'Organizations',       path: '/dashboard/organizations', icon: Building2 },
  { key: 'settings',      name: 'Settings',            path: '/dashboard/settings',      icon: Settings },
  { key: 'users',         name: 'User Management',     path: '/dashboard/users',         icon: Users },
  { key: 'license',       name: 'License',             path: '/dashboard/license',       icon: Key },
];

const ROLE_SECTION_DIVIDERS: Record<string, string> = {
  security: 'Security & Compliance',
  users: 'Administration',
};

const Sidebar = () => {
  const { user, hasPermission, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = ALL_NAV_ITEMS.filter(item => hasPermission(item.key));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name.split(' ').map(n => n[0]).join('').slice(0, 2) ?? 'SA';
  const displayName = user?.name ?? 'Super Admin';
  const displayRole = user?.roleLabel ?? 'Administrator';

  return (
    <aside className="w-64 bg-surface border-r border-border h-screen sticky top-0 flex flex-col">
      {/* Logo */}
      <div className="flex items-center justify-center border-b border-border/50 h-[80px] w-full px-6 py-4">
        <img src="/logo.png" alt="NexusAI Logo" className="h-full w-auto object-contain drop-shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-transform hover:scale-105" />
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const dividerLabel = ROLE_SECTION_DIVIDERS[item.key];
          return (
            <div key={item.path}>
              {dividerLabel && (
                <div className="pt-4 pb-1 px-3">
                  <p className="text-[9px] text-muted/40 font-medium uppercase tracking-widest">{dividerLabel}</p>
                </div>
              )}
              <NavLink
                to={item.path}
                end={item.exact}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium group
                  ${isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted hover:bg-white/5 hover:text-white'}
                `}
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={16} className={isActive ? 'text-primary' : 'text-muted group-hover:text-white'} />
                    {item.name}
                    {isActive && <span className="ml-auto w-1 h-4 rounded-full bg-primary" />}
                  </>
                )}
              </NavLink>
            </div>
          );
        })}
      </nav>

      {/* User card + logout */}
      <div className="p-3 border-t border-border space-y-1.5">
        <div className="bg-background/40 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
            {initials}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-semibold truncate text-white">{displayName}</p>
            <p className="text-[10px] text-muted truncate">{displayRole}</p>
          </div>
        </div>
        <button
          id="sidebar-logout"
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted hover:text-danger hover:bg-danger/5 transition-all"
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

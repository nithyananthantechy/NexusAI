import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type UserRole = 'super_admin' | 'org_admin' | 'data_analyst' | 'infra_team' | 'employee';

export interface User {
  username: string;
  name: string;
  role: UserRole;
  roleLabel: string;
  initials: string;
  organization: string;
}

// Permissions: which route keys each role can access
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  super_admin:  ['dashboard', 'discovery', 'monitoring', 'rules', 'agents', 'models', 'mcp', 'security', 'governance', 'cost', 'organizations', 'settings', 'users', 'license'],
  org_admin:    ['dashboard', 'discovery', 'monitoring', 'rules', 'agents', 'models', 'mcp', 'security', 'governance', 'cost', 'organizations', 'settings', 'users'],
  data_analyst: ['dashboard', 'models'],
  infra_team:   ['dashboard', 'monitoring', 'mcp'],
  employee:     ['dashboard', 'discovery', 'monitoring', 'agents', 'models', 'mcp'],
};

// Mock user directory
const USERS: Record<string, { password: string; user: User }> = {
  admin: {
    password: 'nexus2024',
    user: { username: 'admin', name: 'Super Admin', role: 'super_admin', roleLabel: 'Super Administrator', initials: 'SA', organization: 'Nitechspark' },
  },
  orgadmin: {
    password: 'nexus2024',
    user: { username: 'orgadmin', name: 'Org Admin', role: 'org_admin', roleLabel: 'Organization Admin', initials: 'OA', organization: 'Nitechspark' },
  },
  analyst: {
    password: 'nexus2024',
    user: { username: 'analyst', name: 'Data Analyst', role: 'data_analyst', roleLabel: 'Data Analyst', initials: 'DA', organization: 'Nitechspark' },
  },
  infra: {
    password: 'nexus2024',
    user: { username: 'infra', name: 'Infra Engineer', role: 'infra_team', roleLabel: 'Infrastructure Team', initials: 'IE', organization: 'Nitechspark' },
  },
  employee: {
    password: 'nexus2024',
    user: { username: 'employee', name: 'Employee User', role: 'employee', roleLabel: 'Employee', initials: 'EU', organization: 'Nitechspark' },
  },
};

const AUTH_KEY = 'nexusai_auth_user';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  hasPermission: (key: string) => boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { localStorage.removeItem(AUTH_KEY); }
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 600));
    const entry = USERS[username.toLowerCase()];
    if (entry && entry.password === password) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(entry.user));
      setUser(entry.user);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setUser(null);
  };

  const hasPermission = (key: string): boolean => {
    if (!user) return false;
    return ROLE_PERMISSIONS[user.role]?.includes(key) ?? false;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, hasPermission, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

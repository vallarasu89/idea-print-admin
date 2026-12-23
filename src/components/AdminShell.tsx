import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Sliders,
  DollarSign,
  ShoppingCart,
  FileImage,
  Printer,
  CreditCard,
  Users,
  Truck,
  Tag,
  Star,
  Globe,
  Shield,
  BarChart3,
  Bell,
  History,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  ExternalLink,
  Search,
  Layers,
  Lock,
} from 'lucide-react';
import { adminRequest } from '../lib/api';

export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  userType: 'CUSTOMER' | 'STAFF';
  roleName?: string;
}

const NAV_GROUPS = [
  {
    title: 'Overview',
    items: [{ label: 'Dashboard', icon: LayoutDashboard, path: '/' }],
  },
  {
    title: 'Catalog & Pricing',
    items: [
      { label: 'Products', icon: Package, path: '/products' },
      { label: 'Categories', icon: FolderTree, path: '/categories' },
      { label: 'Product Attributes', icon: Sliders, path: '/attributes' },
      { label: 'Pricing Management', icon: DollarSign, path: '/pricing' },
    ],
  },
  {
    title: 'Fulfillment & Prepress',
    items: [
      { label: 'Orders', icon: ShoppingCart, path: '/orders' },
      { label: 'Artwork Management', icon: FileImage, path: '/artwork' },
      { label: 'Production Queue', icon: Printer, path: '/production' },
      { label: 'Shipping', icon: Truck, path: '/shipping' },
    ],
  },
  {
    title: 'Finance & Growth',
    items: [
      { label: 'Payments', icon: CreditCard, path: '/payments' },
      { label: 'Customers', icon: Users, path: '/customers' },
      { label: 'Coupons & Offers', icon: Tag, path: '/coupons' },
      { label: 'Reviews', icon: Star, path: '/reviews' },
      { label: 'Reports', icon: BarChart3, path: '/reports' },
    ],
  },
  {
    title: 'System & CMS',
    items: [
      { label: 'Website CMS', icon: Globe, path: '/cms' },
      { label: 'Staff & Roles', icon: Shield, path: '/staff' },
      { label: 'Notifications', icon: Bell, path: '/notifications' },
      { label: 'Audit Logs', icon: History, path: '/audit' },
      { label: 'Settings', icon: Settings, path: '/settings' },
    ],
  },
];

export const AdminShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [user, setUser] = useState<AdminUser | null>(() => {
    try {
      const raw = localStorage.getItem('idea_print_admin_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [email, setEmail] = useState('admin@ideaprint.com');
  const [password, setPassword] = useState('Admin@12345');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await adminRequest<{ accessToken: string; user: AdminUser }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      if (res.user.userType !== 'STAFF') {
        throw new Error('Administrator or Staff account required.');
      }
      localStorage.setItem('idea_print_admin_token', res.accessToken);
      localStorage.setItem('idea_print_admin_user', JSON.stringify(res.user));
      setUser(res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('idea_print_admin_token');
    localStorage.removeItem('idea_print_admin_user');
    setUser(null);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0b0f17] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-2xl space-y-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/idea-print-logo.avif"
              alt="Idea Print"
              className="h-10 w-auto object-contain"
            />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-600 block">
                Admin Console
              </span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slateink-700 mb-1.5">
                Administrator Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:border-brand-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slateink-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:border-brand-600"
              />
            </div>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm transition"
            >
              <Lock className="w-4 h-4" />
              {loading ? 'Authenticating...' : 'Enter Admin Console'}
            </button>
          </form>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 text-xs text-slateink-700 space-y-1">
            <p className="font-semibold">Demo Super Admin:</p>
            <p>
              <code>admin@ideaprint.com</code> / <code>Admin@12345</code>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const allItems = NAV_GROUPS.flatMap((g) => g.items);
  const current = allItems.find((i) => i.path === location.pathname) || allItems[0];

  return (
    <div className="min-h-screen flex bg-[#f5f7fb]">
      {/* Dark Executive Sidebar */}
      <aside
        className={`bg-[#0f172a] text-slate-300 flex flex-col shrink-0 transition-all duration-200 ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800">
          {!collapsed && (
            <Link to="/" className="flex items-center gap-2 bg-white rounded-lg px-2 py-1">
              <img
                src="/images/idea-print-logo.avif"
                alt="Idea Print"
                className="h-7 w-auto object-contain"
              />
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="space-y-1">
              {!collapsed && (
                <p className="px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  {group.title}
                </p>
              )}
              {group.items.map((item) => {
                const active = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    title={item.label}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition ${
                      active
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                    }`}
                  >
                    <item.icon className="w-4 h-4 shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-800">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg bg-slate-900/80">
            <div className="w-8 h-8 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
              {user.firstName[0]}
              {user.lastName[0]}
            </div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-white truncate">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-[10px] text-slate-400 truncate">{user.roleName || 'Admin'}</p>
              </div>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="p-1.5 text-slate-400 hover:text-red-400 transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slateink-500">Admin Console</span>
            <span className="text-gray-300">/</span>
            <span className="font-semibold text-slateink-900">{current.label}</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3" />
              <input
                type="text"
                placeholder="Search orders, SKUs, customers..."
                className="pl-8 pr-4 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg w-64 focus:outline-none focus:bg-white focus:border-brand-600"
              />
            </div>

            <a
              href="http://localhost:5173"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-slateink-700 hover:bg-gray-50 transition"
            >
              View Storefront <ExternalLink className="w-3.5 h-3.5 text-brand-600" />
            </a>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

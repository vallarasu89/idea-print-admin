import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "@/components/ui/logo";
import { STOREFRONT_URL } from "@/services/api";
import {
  useGetAdminMeQuery,
  useAdminLogoutMutation,
  useGetAdminStatsQuery,
} from "@/store/api/admin-api";
import {
  LayoutDashboard,
  FileSpreadsheet,
  Layers,
  Printer,
  Mail,
  Image as ImageIcon,
  Settings,
  Users,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
  Loader2,
  ChevronRight,
} from "lucide-react";

export function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoginPage = pathname === "/login";
  const { data: user, isLoading, isError } = useGetAdminMeQuery(undefined, {
    skip: isLoginPage,
  });
  const { data: stats } = useGetAdminStatsQuery(undefined, {
    skip: isLoginPage || !user,
  });
  const [logout, { isLoading: isLoggingOut }] = useAdminLogoutMutation();

  useEffect(() => {
    if (!isLoginPage && !isLoading && (isError || !user)) {
      navigate("/login", { replace: true });
    }
  }, [isLoginPage, isLoading, isError, user, navigate]);

  if (isLoginPage) {
    return <Outlet />;
  }

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      navigate("/login");
    } catch {
      navigate("/login");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500 mb-3" />
        <p className="text-sm text-slate-400 font-mono">Authenticating staff session...</p>
      </div>
    );
  }

  if (isError || !user) {
    return null;
  }

  const newQuotesCount = stats?.quotes?.new ?? stats?.newQuotes ?? 0;
  const servicesCount = stats?.services?.total ?? stats?.totalServices ?? 0;
  const categoriesCount = stats?.categories?.total ?? stats?.totalCategories ?? 0;
  const newEnquiriesCount = stats?.enquiries?.new ?? stats?.pendingEnquiries ?? 0;

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard, badge: null },
    {
      name: "Quote Requests",
      href: "/quote-requests",
      icon: FileSpreadsheet,
      badge: newQuotesCount > 0 ? `${newQuotesCount} new` : null,
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    },
    {
      name: "Services Catalogue",
      href: "/services",
      icon: Printer,
      badge: servicesCount ? `${servicesCount}` : null,
      badgeColor: "bg-slate-800 text-slate-400",
    },
    {
      name: "Categories",
      href: "/categories",
      icon: Layers,
      badge: categoriesCount ? `${categoriesCount}` : null,
      badgeColor: "bg-slate-800 text-slate-400",
    },
    {
      name: "Contact Enquiries",
      href: "/contact-enquiries",
      icon: Mail,
      badge: newEnquiriesCount > 0 ? `${newEnquiriesCount} new` : null,
      badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    },
    { name: "Media Library", href: "/media", icon: ImageIcon, badge: null },
    { name: "Site & Content Settings", href: "/settings", icon: Settings, badge: null },
    { name: "Staff Accounts", href: "/users", icon: Users, badge: null },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <div className="fixed top-0 left-0 right-0 h-1 flex z-50">
        <div className="h-full flex-1 bg-cyan-400" />
        <div className="h-full flex-1 bg-pink-500" />
        <div className="h-full flex-1 bg-yellow-400" />
        <div className="h-full flex-1 bg-slate-900" />
      </div>

      <aside className="hidden lg:flex lg:flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 shrink-0">
        <div className="p-5 border-b border-slate-800">
          <Link to="/" className="block">
            <Logo variant="light" size="sm" />
          </Link>
          <div className="mt-2.5 flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-slate-800/80 text-cyan-400 border border-slate-700/60 w-fit">
            <Shield className="w-3 h-3" /> Staff Console
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{item.name}</span>
                </div>
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${
                      item.badgeColor || "bg-slate-800 text-slate-300 border-slate-700"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-blue-900/60 border border-blue-700/60 flex items-center justify-center font-bold text-sm text-cyan-300">
              {user.name?.charAt(0) || "A"}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-slate-400 truncate">{user.role}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/60">
            <a
              href={STOREFRONT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-medium text-slate-300 transition-colors"
            >
              <ExternalLink className="w-3 h-3" /> Storefront
            </a>
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-red-950/50 hover:bg-red-900/50 text-[11px] font-medium text-red-300 transition-colors border border-red-900/40"
            >
              <LogOut className="w-3 h-3" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between z-30">
          <Logo variant="light" size="sm" />
          <div className="flex items-center gap-2">
            <a href={STOREFRONT_URL} target="_blank" rel="noreferrer" className="p-1.5 text-slate-400 hover:text-white">
              <ExternalLink className="w-4 h-4" />
            </a>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-1.5 text-slate-400 hover:text-white">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 space-y-1 z-20">
            {navigation.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold ${
                    isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-400">{user.email}</span>
              <button onClick={handleLogout} className="text-red-400 font-semibold flex items-center gap-1">
                <LogOut className="w-3.5 h-3.5" /> Log Out
              </button>
            </div>
          </div>
        )}

        <div className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span>Admin</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-semibold capitalize">
              {pathname === "/" ? "Dashboard Overview" : pathname.replace("/", "").replace("-", " ")}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs">
            <span className="text-slate-500">
              Signed in as <strong className="text-slate-800 font-semibold">{user.name}</strong> ({user.role})
            </span>
            <a
              href={STOREFRONT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold"
            >
              Public Website <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

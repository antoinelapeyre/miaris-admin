import { createFileRoute, Outlet } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Ship,
  FileText,
  ClipboardList,
  Receipt,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const navItems = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/rentals", label: "Locations", icon: Ship },
  { to: "/admin/contracts", label: "Contrats", icon: FileText },
  { to: "/admin/inventory-reports", label: "États des lieux", icon: ClipboardList },
  { to: "/admin/invoices", label: "Factures", icon: Receipt },
];

function AdminLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    if (auth !== "true") {
      window.location.href = "/admin-login";
    } else {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    window.location.href = "/admin-login";
  };

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <h1 className="text-xl font-bold">MIARIS Admin</h1>
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} label={item.label} icon={item.icon} exact={item.exact} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 border-t border-gray-800 space-y-3">
          <a href="/" className="block text-sm text-gray-400 hover:text-white transition-colors">
            ← Retour au site
          </a>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors w-full"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

function NavLink({
  to,
  label,
  icon: Icon,
  exact,
}: {
  to: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
      activeProps={{ className: "bg-gray-800 text-white" }}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </Link>
  );
}
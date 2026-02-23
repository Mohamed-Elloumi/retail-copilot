import { Link, useLocation } from "react-router-dom";
import { Grid3X3, MessageSquare, Bell, Settings, User } from "lucide-react";

export function TopBar() {
  const location = useLocation();

  const getAppName = () => {
    const path = location.pathname;
    if (path.startsWith("/purchase")) return "Achats";
    if (path.startsWith("/sales")) return "Ventes";
    if (path.startsWith("/inventory")) return "Stock";
    if (path.startsWith("/accounting")) return "Comptabilité";
    if (path.startsWith("/products")) return "Produits";
    if (path.startsWith("/dashboard")) return "Tableaux de bord";
    if (path.startsWith("/copilot")) return "Copilot IA";
    if (path.startsWith("/settings")) return "Configuration";
    return "";
  };

  return (
    <div className="odoo-navbar flex items-center px-3 gap-3 sticky top-0 z-50">
      <Link to="/apps" className="flex items-center gap-2 hover:opacity-80">
        <Grid3X3 className="w-5 h-5" />
      </Link>
      <Link to="/apps" className="font-semibold text-sm tracking-wide">
        MG Retail
      </Link>
      {getAppName() && (
        <span className="text-sm opacity-80">| {getAppName()}</span>
      )}
      <div className="flex-1" />
      <div className="flex items-center gap-2">
        <button className="p-1.5 rounded hover:bg-white/10 transition-colors">
          <MessageSquare className="w-4 h-4" />
        </button>
        <button className="p-1.5 rounded hover:bg-white/10 transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-odoo-danger rounded-full text-[8px] flex items-center justify-center">3</span>
        </button>
        <Link to="/settings" className="p-1.5 rounded hover:bg-white/10 transition-colors">
          <Settings className="w-4 h-4" />
        </Link>
        <div className="flex items-center gap-1.5 ml-2 pl-2 border-l border-white/20">
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
            AD
          </div>
          <span className="text-xs hidden md:inline">Admin</span>
        </div>
      </div>
    </div>
  );
}

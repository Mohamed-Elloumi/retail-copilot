import { Link } from "react-router-dom";
import { TopBar } from "@/components/odoo/TopBar";
import { ShoppingCart, DollarSign, Package, Calculator, BarChart3, Bot, Settings, Box } from "lucide-react";

const apps = [
  { name: "Ventes", icon: DollarSign, color: "bg-odoo-purple", to: "/sales" },
  { name: "Achats", icon: ShoppingCart, color: "bg-odoo-info", to: "/purchase" },
  { name: "Stock", icon: Package, color: "bg-odoo-success", to: "/inventory" },
  { name: "Comptabilité", icon: Calculator, color: "bg-[hsl(45,80%,45%)]", to: "/accounting" },
  { name: "Produits", icon: Box, color: "bg-[hsl(200,60%,45%)]", to: "/products" },
  { name: "Tableaux de bord", icon: BarChart3, color: "bg-[hsl(280,50%,50%)]", to: "/dashboard" },
  { name: "Copilot IA", icon: Bot, color: "bg-[hsl(160,60%,40%)]", to: "/copilot" },
  { name: "Configuration", icon: Settings, color: "bg-muted-foreground", to: "/settings" },
];

export default function Apps() {
  return (
    <div className="min-h-screen bg-secondary flex flex-col">
      <TopBar />
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-2xl w-full">
          <h2 className="text-lg font-semibold mb-6 text-center">Applications</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {apps.map((app) => (
              <Link key={app.name} to={app.to} className="flex flex-col items-center gap-2 group">
                <div className={`odoo-app-icon ${app.color}`}>
                  <app.icon className="w-7 h-7" />
                </div>
                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {app.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

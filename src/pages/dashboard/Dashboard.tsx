import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { dashboardKPIs, copilotRecommendations } from "@/data/mockData";
import { AlertTriangle, TrendingDown, TrendingUp, Package, ShoppingCart } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const ruptures = copilotRecommendations.filter(r => r.problem === "rupture").length;
  const surstocks = copilotRecommendations.filter(r => r.problem === "surstock").length;

  return (
    <OdooLayout>
      <div className="odoo-control-panel flex items-center gap-3">
        <OdooBreadcrumb items={[{ label: "Tableaux de bord" }]} />
      </div>
      <div className="p-4 space-y-4">
        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="odoo-stat-card">
            <div className="flex items-center gap-2 text-odoo-danger">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-xs font-medium">Taux de rupture</span>
            </div>
            <span className="text-2xl font-bold">{dashboardKPIs.ruptureRate}%</span>
            <span className="text-xs text-muted-foreground">{ruptures} produit(s) en alerte</span>
          </div>
          <div className="odoo-stat-card">
            <div className="flex items-center gap-2 text-odoo-warning">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs font-medium">Surstock</span>
            </div>
            <span className="text-2xl font-bold">{dashboardKPIs.surstockRate}%</span>
            <span className="text-xs text-muted-foreground">{surstocks} produit(s)</span>
          </div>
          <div className="odoo-stat-card">
            <div className="flex items-center gap-2 text-odoo-info">
              <Package className="w-4 h-4" />
              <span className="text-xs font-medium">Couverture moyenne</span>
            </div>
            <span className="text-2xl font-bold">{dashboardKPIs.coverageDays}j</span>
            <span className="text-xs text-muted-foreground">Tous entrepôts</span>
          </div>
          <div className="odoo-stat-card">
            <div className="flex items-center gap-2 text-odoo-purple">
              <ShoppingCart className="w-4 h-4" />
              <span className="text-xs font-medium">Commandes en attente</span>
            </div>
            <span className="text-2xl font-bold">{dashboardKPIs.pendingOrders}</span>
            <span className="text-xs text-muted-foreground">À valider</span>
          </div>
        </div>

        {/* Top ventes chart */}
        <div className="bg-card rounded border p-4">
          <h3 className="text-sm font-semibold mb-3">Top Ventes</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dashboardKPIs.topSales}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="product" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="amount" fill="hsl(316, 20%, 37%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </OdooLayout>
  );
}

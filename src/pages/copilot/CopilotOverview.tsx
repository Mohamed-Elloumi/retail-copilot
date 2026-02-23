import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { copilotRecommendations, dashboardKPIs } from "@/data/mockData";
import { AlertTriangle, TrendingUp, Package, Clock, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { StatusBadge } from "@/components/odoo/StatusBadge";

const copilotMenu = [
  { label: "Vue d'ensemble", to: "/copilot" },
  { label: "Prévisions", to: "/copilot/forecast" },
  { label: "Recommandations", to: "/copilot/recommendations" },
  { label: "Approbations", to: "/copilot/approvals" },
  { label: "Workflow Monitor", to: "/copilot/workflow" },
  { label: "Chat Copilot", to: "/copilot/chat" },
];

export { copilotMenu };

export default function CopilotOverview() {
  const toValidate = copilotRecommendations.filter(r => r.status === "to_validate");
  const ruptures = copilotRecommendations.filter(r => r.problem === "rupture");
  const surstocks = copilotRecommendations.filter(r => r.problem === "surstock");

  return (
    <OdooLayout menuItems={copilotMenu}>
      <div className="odoo-control-panel flex items-center gap-3">
        <OdooBreadcrumb items={[{ label: "Copilot IA" }, { label: "Vue d'ensemble" }]} />
      </div>
      <div className="p-4 space-y-4">
        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="odoo-stat-card border-l-4 border-l-odoo-danger">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-odoo-danger" />
              <span className="text-xs font-medium text-muted-foreground">Taux de rupture</span>
            </div>
            <span className="text-2xl font-bold">{dashboardKPIs.ruptureRate}%</span>
            <span className="text-xs text-odoo-danger">{ruptures.length} produit(s) critique(s)</span>
          </div>
          <div className="odoo-stat-card border-l-4 border-l-odoo-warning">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-odoo-warning" />
              <span className="text-xs font-medium text-muted-foreground">Surstock</span>
            </div>
            <span className="text-2xl font-bold">{dashboardKPIs.surstockRate}%</span>
            <span className="text-xs text-odoo-warning">{surstocks.length} produit(s)</span>
          </div>
          <div className="odoo-stat-card border-l-4 border-l-odoo-info">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-odoo-info" />
              <span className="text-xs font-medium text-muted-foreground">Couverture jours</span>
            </div>
            <span className="text-2xl font-bold">{dashboardKPIs.coverageDays}j</span>
            <span className="text-xs text-muted-foreground">Moyenne tous magasins</span>
          </div>
          <div className="odoo-stat-card border-l-4 border-l-odoo-purple">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-odoo-purple" />
              <span className="text-xs font-medium text-muted-foreground">Recommandations</span>
            </div>
            <span className="text-2xl font-bold">{toValidate.length}</span>
            <span className="text-xs text-odoo-purple">À valider</span>
          </div>
        </div>

        {/* To validate */}
        <div className="bg-card rounded border">
          <div className="flex items-center justify-between px-4 py-3 border-b">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-odoo-warning" />
              Recommandations à valider
            </h3>
            <Link to="/copilot/recommendations" className="text-xs text-primary flex items-center gap-1 hover:underline">
              Voir tout <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <table className="w-full">
            <thead><tr className="odoo-list-header">
              <th className="text-left px-3 py-2">Produit</th>
              <th className="text-left px-3 py-2">Magasin</th>
              <th className="text-left px-3 py-2">Problème</th>
              <th className="text-left px-3 py-2">Recommandation</th>
              <th className="text-left px-3 py-2">Impact</th>
              <th className="text-center px-3 py-2">Statut</th>
            </tr></thead>
            <tbody>
              {toValidate.map(r => (
                <tr key={r.id} className="odoo-list-row">
                  <td className="px-3 py-2 font-medium">{r.product}</td>
                  <td className="px-3 py-2">{r.warehouse}</td>
                  <td className="px-3 py-2">
                    <span className={r.problem === "rupture" ? "odoo-badge-danger" : r.problem === "surstock" ? "odoo-badge-warning" : "odoo-badge-info"}>
                      {r.problem}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-xs">{r.recommendation.replace("_", " ")}</td>
                  <td className="px-3 py-2 text-xs text-muted-foreground">{r.impact}</td>
                  <td className="px-3 py-2 text-center"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </OdooLayout>
  );
}

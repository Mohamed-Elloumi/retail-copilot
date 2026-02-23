import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { copilotRecommendations } from "@/data/mockData";
import { copilotMenu } from "./CopilotOverview";
import { StatusBadge } from "@/components/odoo/StatusBadge";
import { useState } from "react";

const roleColumns = ["CEFCI", "Contrôleur magasin", "Achats"];

export default function CopilotApprovals() {
  const [data, setData] = useState(copilotRecommendations);

  const byRole = (role: string) => data.filter(r => r.role === role || (role === "Contrôleur magasin" && r.role === "Contrôleur magasin"));

  const approve = (id: number) => {
    setData(data.map(r => r.id === id ? { ...r, status: "approved" as const } : r));
  };

  return (
    <OdooLayout menuItems={copilotMenu}>
      <div className="odoo-control-panel flex items-center gap-3">
        <OdooBreadcrumb items={[{ label: "Copilot IA", to: "/copilot" }, { label: "Approbations" }]} />
      </div>
      <div className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {roleColumns.map(role => (
            <div key={role}>
              <h3 className="text-sm font-semibold mb-2 px-1">{role}</h3>
              <div className="space-y-2">
                {byRole(role).length === 0 && <p className="text-xs text-muted-foreground px-1">Aucune approbation en attente</p>}
                {byRole(role).map(r => (
                  <div key={r.id} className="odoo-kanban-card">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-sm font-medium">{r.product}</span>
                      <StatusBadge status={r.status} />
                    </div>
                    <p className="text-xs text-muted-foreground">{r.warehouse} • {r.recommendation.replace("_", " ")}</p>
                    <p className="text-xs mt-1">{r.impact}</p>
                    {r.status === "to_validate" && (
                      <div className="flex gap-2 mt-2">
                        <button onClick={() => approve(r.id)} className="odoo-btn-primary text-xs">Approuver</button>
                        <button className="odoo-btn-secondary text-xs">Refuser</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </OdooLayout>
  );
}

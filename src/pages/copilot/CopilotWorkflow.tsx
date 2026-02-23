import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { workflowSteps } from "@/data/mockData";
import { copilotMenu } from "./CopilotOverview";
import { CheckCircle, Loader2, Clock, AlertCircle, Play, RotateCcw } from "lucide-react";

export default function CopilotWorkflow() {
  const statusIcon = (s: string) => {
    if (s === "done") return <CheckCircle className="w-5 h-5 text-odoo-success" />;
    if (s === "running") return <Loader2 className="w-5 h-5 text-odoo-info animate-spin" />;
    if (s === "error") return <AlertCircle className="w-5 h-5 text-odoo-danger" />;
    return <Clock className="w-5 h-5 text-muted-foreground" />;
  };

  return (
    <OdooLayout menuItems={copilotMenu}>
      <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
        <OdooBreadcrumb items={[{ label: "Copilot IA", to: "/copilot" }, { label: "Workflow Monitor (n8n)" }]} />
        <div className="flex-1" />
        <button className="odoo-btn-primary flex items-center gap-1"><Play className="w-3.5 h-3.5" /> Lancer manuellement</button>
        <button className="odoo-btn-secondary flex items-center gap-1"><RotateCcw className="w-3.5 h-3.5" /> Reset</button>
      </div>
      <div className="p-4 space-y-4">
        <div className="bg-card rounded border p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold">Pipeline quotidien — Copilot IA Retail</h3>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>Dernier run : 23/02/2025 02:00</span>
              <span>Prochain run : 24/02/2025 02:00</span>
            </div>
          </div>

          <div className="relative">
            {workflowSteps.map((step, i) => (
              <div key={step.id} className="flex items-start gap-4 mb-6 last:mb-0">
                <div className="flex flex-col items-center">
                  {statusIcon(step.status)}
                  {i < workflowSteps.length - 1 && (
                    <div className={`w-0.5 h-8 mt-1 ${step.status === "done" ? "bg-odoo-success" : "bg-border"}`} />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{step.name}</span>
                    <span className="text-xs text-muted-foreground">{step.duration}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{step.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded border p-4">
          <h3 className="text-sm font-semibold mb-2">Logs récents</h3>
          <div className="bg-secondary rounded p-3 font-mono text-xs space-y-1 max-h-48 overflow-y-auto">
            <p className="text-odoo-success">[02:00:00] ✓ Connexion base de données OK</p>
            <p className="text-odoo-success">[02:00:12] ✓ Extraction ventes : 1,247 lignes</p>
            <p className="text-odoo-success">[02:00:28] ✓ Extraction stock : 10 produits, 3 entrepôts</p>
            <p className="text-odoo-success">[02:00:45] ✓ Nettoyage données terminé</p>
            <p className="text-odoo-success">[02:01:03] ✓ Modèle Prophet chargé</p>
            <p className="text-odoo-success">[02:02:15] ✓ Prévisions calculées : 10 SKU x 4 semaines</p>
            <p className="text-odoo-success">[02:05:30] ✓ 6 recommandations générées</p>
            <p className="text-odoo-info">[02:05:33] ℹ 3 recommandations envoyées pour validation</p>
            <p className="text-odoo-info">[02:06:00] ℹ En attente validation humaine...</p>
          </div>
        </div>
      </div>
    </OdooLayout>
  );
}

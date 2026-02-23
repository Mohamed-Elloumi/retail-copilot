import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { roles } from "@/data/mockData";
import { Shield, Check } from "lucide-react";

export default function SettingsPage() {
  return (
    <OdooLayout>
      <div className="odoo-control-panel flex items-center gap-3">
        <OdooBreadcrumb items={[{ label: "Configuration" }, { label: "Rôles & Droits" }]} />
      </div>
      <div className="p-4 max-w-4xl space-y-4">
        <div className="bg-card rounded border p-4">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" /> Rôles Copilot IA Retail
          </h3>
          <div className="space-y-4">
            {roles.map(role => (
              <div key={role.name} className="border rounded p-4">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold">{role.name}</h4>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{role.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {role.permissions.map(p => (
                    <div key={p} className="flex items-center gap-1.5 text-xs">
                      <Check className="w-3 h-3 text-odoo-success" />
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded border p-4">
          <h3 className="text-sm font-semibold mb-3">Structure Module Odoo (conceptuel)</h3>
          <div className="bg-secondary rounded p-3 font-mono text-xs space-y-0.5">
            <p>copilot_ia_retail/</p>
            <p>├── __manifest__.py</p>
            <p>├── __init__.py</p>
            <p>├── models/</p>
            <p>│   ├── __init__.py</p>
            <p>│   ├── copilot_recommendation.py</p>
            <p>│   ├── copilot_forecast.py</p>
            <p>│   └── copilot_workflow.py</p>
            <p>├── views/</p>
            <p>│   ├── copilot_recommendation_views.xml</p>
            <p>│   ├── copilot_forecast_views.xml</p>
            <p>│   ├── copilot_workflow_views.xml</p>
            <p>│   └── copilot_menus.xml</p>
            <p>├── security/</p>
            <p>│   ├── ir.model.access.csv</p>
            <p>│   └── copilot_security.xml</p>
            <p>├── static/src/</p>
            <p>│   ├── js/copilot_chat.js (OWL)</p>
            <p>│   ├── xml/copilot_chat.xml</p>
            <p>│   └── css/copilot.css</p>
            <p>└── data/</p>
            <p>    └── copilot_demo.xml</p>
          </div>
        </div>
      </div>
    </OdooLayout>
  );
}

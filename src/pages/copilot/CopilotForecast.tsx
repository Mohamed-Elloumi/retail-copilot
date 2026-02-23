import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { forecastData } from "@/data/mockData";
import { copilotMenu } from "./CopilotOverview";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useState } from "react";

export default function CopilotForecast() {
  const [period, setPeriod] = useState<'7j' | '1m' | '3m'>('7j');

  return (
    <OdooLayout menuItems={copilotMenu}>
      <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
        <OdooBreadcrumb items={[{ label: "Copilot IA", to: "/copilot" }, { label: "Prévisions demande" }]} />
        <div className="flex-1" />
        <div className="flex gap-1">
          {(['7j', '1m', '3m'] as const).map(p => (
            <button key={p} onClick={() => setPeriod(p)} className={`px-2 py-1 text-xs rounded ${period === p ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'}`}>
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div className="bg-card rounded border p-4">
          <h3 className="text-sm font-semibold mb-3">Prévision de demande — Tous produits (Semoule, Dattes, Huile…)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="period" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="actual" stroke="hsl(316, 20%, 37%)" strokeWidth={2} name="Réel" dot={{ r: 3 }} connectNulls={false} />
              <Line type="monotone" dataKey="forecast" stroke="hsl(188, 78%, 41%)" strokeWidth={2} strokeDasharray="5 5" name="Prévision" dot={{ r: 3 }} connectNulls={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded border p-4">
          <h3 className="text-sm font-semibold mb-3">Données pivot — Prévision par produit et magasin</h3>
          <table className="w-full text-xs">
            <thead><tr className="odoo-list-header">
              <th className="text-left px-3 py-2">Produit</th>
              <th className="text-right px-3 py-2">S+1</th>
              <th className="text-right px-3 py-2">S+2</th>
              <th className="text-right px-3 py-2">S+3</th>
              <th className="text-right px-3 py-2">S+4</th>
              <th className="text-right px-3 py-2">Tendance</th>
            </tr></thead>
            <tbody>
              {[
                { product: "Semoule Fine 1kg", s1: 180, s2: 210, s3: 240, s4: 250, trend: "+38%" },
                { product: "Dattes Deglet Nour", s1: 95, s2: 140, s3: 180, s4: 200, trend: "+110%" },
                { product: "Huile Végétale 5L", s1: 60, s2: 75, s3: 80, s4: 85, trend: "+42%" },
                { product: "Chocolat Ramadan", s1: 0, s2: 120, s3: 200, s4: 180, trend: "Nouveau" },
                { product: "Sucre Blanc 1kg", s1: 85, s2: 100, s3: 110, s4: 105, trend: "+24%" },
              ].map(row => (
                <tr key={row.product} className="border-b">
                  <td className="px-3 py-2 font-medium">{row.product}</td>
                  <td className="px-3 py-2 text-right">{row.s1}</td>
                  <td className="px-3 py-2 text-right">{row.s2}</td>
                  <td className="px-3 py-2 text-right">{row.s3}</td>
                  <td className="px-3 py-2 text-right">{row.s4}</td>
                  <td className="px-3 py-2 text-right text-odoo-success font-medium">{row.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </OdooLayout>
  );
}

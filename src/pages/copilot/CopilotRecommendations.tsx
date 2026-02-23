import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { OdooSearchBar } from "@/components/odoo/OdooSearchBar";
import { StatusBadge } from "@/components/odoo/StatusBadge";
import { copilotRecommendations } from "@/data/mockData";
import { copilotMenu } from "./CopilotOverview";
import { useState } from "react";
import { OdooChatter } from "@/components/odoo/OdooChatter";
import { ShoppingCart, ArrowLeftRight, Tag, SlidersHorizontal, X } from "lucide-react";

export default function CopilotRecommendations() {
  const [selected, setSelected] = useState<number | null>(null);
  const [data, setData] = useState(copilotRecommendations);
  const [search, setSearch] = useState("");

  const filtered = data.filter(r => r.product.toLowerCase().includes(search.toLowerCase()) || r.warehouse.toLowerCase().includes(search.toLowerCase()));
  const detail = selected !== null ? data.find(r => r.id === selected) : null;

  const changeStatus = (id: number, newStatus: string) => {
    setData(data.map(r => r.id === id ? { ...r, status: newStatus as any } : r));
  };

  const problemLabel = (p: string) => p === "rupture" ? "Rupture" : p === "surstock" ? "Surstock" : p === "seuil" ? "Seuil" : "Saisonnier";
  const recoIcon = (r: string) => {
    if (r === "commander") return <ShoppingCart className="w-3.5 h-3.5" />;
    if (r === "transfert") return <ArrowLeftRight className="w-3.5 h-3.5" />;
    if (r === "promotion") return <Tag className="w-3.5 h-3.5" />;
    return <SlidersHorizontal className="w-3.5 h-3.5" />;
  };

  if (detail) {
    return (
      <OdooLayout menuItems={copilotMenu}>
        <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
          <OdooBreadcrumb items={[
            { label: "Copilot IA", to: "/copilot" },
            { label: "Recommandations", to: "/copilot/recommendations" },
            { label: detail.product }
          ]} />
          <div className="flex-1" />
          {detail.status === "draft" && <button onClick={() => changeStatus(detail.id, "to_validate")} className="odoo-btn-primary">Soumettre à validation</button>}
          {detail.status === "to_validate" && <button onClick={() => changeStatus(detail.id, "approved")} className="odoo-btn-primary">Approuver</button>}
          {detail.status === "approved" && <button onClick={() => changeStatus(detail.id, "executed")} className="odoo-btn-primary">Exécuter</button>}
          <button onClick={() => setSelected(null)} className="odoo-btn-secondary flex items-center gap-1"><X className="w-3 h-3" /> Retour</button>
        </div>
        <div className="p-4 max-w-4xl">
          <div className="bg-card rounded border p-6">
            {/* Smart buttons */}
            <div className="flex border-b mb-4 -mx-6 -mt-6 px-2">
              <button className="odoo-smart-btn"><ShoppingCart className="w-4 h-4 text-primary" /><span className="text-xs text-muted-foreground">Créer RFQ</span></button>
              <button className="odoo-smart-btn"><ArrowLeftRight className="w-4 h-4 text-primary" /><span className="text-xs text-muted-foreground">Créer Transfert</span></button>
              <button className="odoo-smart-btn"><Tag className="w-4 h-4 text-primary" /><span className="text-xs text-muted-foreground">Créer Promotion</span></button>
              <button className="odoo-smart-btn"><SlidersHorizontal className="w-4 h-4 text-primary" /><span className="text-xs text-muted-foreground">Ajuster Seuils</span></button>
            </div>

            <div className="flex justify-end mb-4">
              <StatusBadge status={detail.status} />
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              <div><label className="odoo-form-label">Produit</label><p className="odoo-form-value font-medium">{detail.product}</p></div>
              <div><label className="odoo-form-label">Magasin</label><p className="odoo-form-value">{detail.warehouse}</p></div>
              <div><label className="odoo-form-label">Problème détecté</label>
                <span className={detail.problem === "rupture" ? "odoo-badge-danger" : detail.problem === "surstock" ? "odoo-badge-warning" : "odoo-badge-info"}>
                  {problemLabel(detail.problem)}
                </span>
              </div>
              <div><label className="odoo-form-label">Recommandation</label>
                <div className="flex items-center gap-1 text-sm">{recoIcon(detail.recommendation)} {detail.recommendation.replace("_", " ")}</div>
              </div>
              {detail.quantity > 0 && <div><label className="odoo-form-label">Quantité</label><p className="odoo-form-value font-bold">{detail.quantity}</p></div>}
              <div><label className="odoo-form-label">Impact estimé</label><p className="odoo-form-value text-xs">{detail.impact}</p></div>
              <div><label className="odoo-form-label">Rôle validateur</label><p className="odoo-form-value">{detail.role}</p></div>
            </div>

            <div className="mt-4 p-3 bg-secondary rounded">
              <label className="odoo-form-label">Détail analyse</label>
              <p className="text-xs mt-1">{detail.details}</p>
            </div>

            <OdooChatter />
          </div>
        </div>
      </OdooLayout>
    );
  }

  return (
    <OdooLayout menuItems={copilotMenu}>
      <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
        <OdooBreadcrumb items={[{ label: "Copilot IA", to: "/copilot" }, { label: "Recommandations" }]} />
        <div className="flex-1" />
        <OdooSearchBar placeholder="Rechercher..." onSearch={setSearch} filters={["Rupture", "Surstock", "Saisonnier", "À valider"]} />
      </div>
      <div className="p-4">
        <div className="bg-card rounded border overflow-hidden">
          <table className="w-full">
            <thead><tr className="odoo-list-header">
              <th className="text-left px-3 py-2">Produit</th>
              <th className="text-left px-3 py-2">Magasin</th>
              <th className="text-left px-3 py-2">Problème</th>
              <th className="text-left px-3 py-2">Reco</th>
              <th className="text-right px-3 py-2">Quantité</th>
              <th className="text-left px-3 py-2">Impact estimé</th>
              <th className="text-center px-3 py-2">Statut</th>
            </tr></thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id} className="odoo-list-row" onClick={() => setSelected(r.id)}>
                  <td className="px-3 py-2 font-medium text-primary">{r.product}</td>
                  <td className="px-3 py-2">{r.warehouse}</td>
                  <td className="px-3 py-2">
                    <span className={r.problem === "rupture" ? "odoo-badge-danger" : r.problem === "surstock" ? "odoo-badge-warning" : "odoo-badge-info"}>
                      {problemLabel(r.problem)}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-xs flex items-center gap-1">{recoIcon(r.recommendation)} {r.recommendation.replace("_", " ")}</td>
                  <td className="px-3 py-2 text-right">{r.quantity > 0 ? r.quantity : "—"}</td>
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

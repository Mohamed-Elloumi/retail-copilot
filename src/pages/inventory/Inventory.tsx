import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { OdooSearchBar } from "@/components/odoo/OdooSearchBar";
import { StatusBadge } from "@/components/odoo/StatusBadge";
import { stockMoves } from "@/data/mockData";
import { useState } from "react";

const menuItems = [
  { label: "Réceptions", to: "/inventory" },
  { label: "Livraisons", to: "/inventory/deliveries" },
  { label: "Transferts internes", to: "/inventory/internal" },
  { label: "Produits", to: "/inventory/products" },
  { label: "Réapprovisionnement", to: "/inventory/replenishment" },
  { label: "Reporting", to: "/inventory/reporting" },
];

export default function Inventory() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const filtered = stockMoves.filter(m => {
    const matchSearch = m.reference.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || m.type === typeFilter;
    return matchSearch && matchType;
  });

  const typeLabel = (t: string) => t === "receipt" ? "Réception" : t === "delivery" ? "Livraison" : "Transfert interne";

  return (
    <OdooLayout menuItems={menuItems}>
      <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
        <OdooBreadcrumb items={[{ label: "Stock" }, { label: "Opérations" }]} />
        <div className="flex-1" />
        <div className="flex gap-1">
          {["all", "receipt", "delivery", "internal"].map(t => (
            <button key={t} onClick={() => setTypeFilter(t)} className={`px-2 py-1 text-xs rounded ${typeFilter === t ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground'}`}>
              {t === "all" ? "Tous" : typeLabel(t)}
            </button>
          ))}
        </div>
        <OdooSearchBar placeholder="Rechercher..." onSearch={setSearch} />
      </div>
      <div className="p-4">
        <div className="bg-card rounded border overflow-hidden">
          <table className="w-full">
            <thead><tr className="odoo-list-header">
              <th className="text-left px-3 py-2">Référence</th>
              <th className="text-left px-3 py-2">Type</th>
              <th className="text-left px-3 py-2">De</th>
              <th className="text-left px-3 py-2">Vers</th>
              <th className="text-left px-3 py-2">Date</th>
              <th className="text-center px-3 py-2">Statut</th>
            </tr></thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id} className="odoo-list-row">
                  <td className="px-3 py-2 font-medium text-primary">{m.reference}</td>
                  <td className="px-3 py-2 text-xs">{typeLabel(m.type)}</td>
                  <td className="px-3 py-2">{m.from}</td>
                  <td className="px-3 py-2">{m.to}</td>
                  <td className="px-3 py-2">{m.date}</td>
                  <td className="px-3 py-2 text-center"><StatusBadge status={m.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </OdooLayout>
  );
}

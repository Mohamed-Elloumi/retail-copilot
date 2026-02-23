import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { OdooSearchBar } from "@/components/odoo/OdooSearchBar";
import { StatusBadge } from "@/components/odoo/StatusBadge";
import { rfqs } from "@/data/mockData";
import { List, LayoutGrid, Plus } from "lucide-react";

const menuItems = [
  { label: "Demandes de prix", to: "/purchase/rfq" },
  { label: "Bons de commande", to: "/purchase/orders" },
  { label: "Fournisseurs", to: "/purchase/vendors" },
  { label: "Produits", to: "/purchase/products" },
  { label: "Reporting", to: "/purchase/reporting" },
];

export default function PurchaseRFQ() {
  const navigate = useNavigate();
  const [view, setView] = useState<'list' | 'kanban'>('list');
  const [search, setSearch] = useState("");

  const filtered = rfqs.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.vendor.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <OdooLayout menuItems={menuItems}>
      <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
        <OdooBreadcrumb items={[{ label: "Achats", to: "/purchase/rfq" }, { label: "Demandes de prix" }]} />
        <div className="flex-1" />
        <OdooSearchBar placeholder="Rechercher RFQ..." onSearch={setSearch} filters={["Brouillon", "Envoyé", "À approuver"]} />
        <div className="flex items-center gap-1 border rounded overflow-hidden">
          <button onClick={() => setView('list')} className={`p-1.5 ${view === 'list' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}><List className="w-4 h-4" /></button>
          <button onClick={() => setView('kanban')} className={`p-1.5 ${view === 'kanban' ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'}`}><LayoutGrid className="w-4 h-4" /></button>
        </div>
        <button className="odoo-btn-primary flex items-center gap-1">
          <Plus className="w-3.5 h-3.5" /> Nouveau
        </button>
      </div>

      <div className="p-4">
        {view === 'list' ? (
          <div className="bg-card rounded border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="odoo-list-header">
                  <th className="text-left px-3 py-2">Référence</th>
                  <th className="text-left px-3 py-2">Fournisseur</th>
                  <th className="text-left px-3 py-2">Date commande</th>
                  <th className="text-left px-3 py-2">Date prévue</th>
                  <th className="text-right px-3 py-2">Total</th>
                  <th className="text-center px-3 py-2">Statut</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} className="odoo-list-row" onClick={() => navigate(`/purchase/rfq/${r.id}`)}>
                    <td className="px-3 py-2 font-medium text-primary">{r.name}</td>
                    <td className="px-3 py-2">{r.vendor}</td>
                    <td className="px-3 py-2">{r.orderDate}</td>
                    <td className="px-3 py-2">{r.plannedDate}</td>
                    <td className="px-3 py-2 text-right">{r.total.toLocaleString()} €</td>
                    <td className="px-3 py-2 text-center"><StatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((r) => (
              <div key={r.id} className="odoo-kanban-card" onClick={() => navigate(`/purchase/rfq/${r.id}`)}>
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-primary">{r.name}</span>
                  <StatusBadge status={r.status} />
                </div>
                <p className="text-sm text-muted-foreground">{r.vendor}</p>
                <p className="text-sm font-semibold mt-2">{r.total.toLocaleString()} €</p>
                <p className="text-xs text-muted-foreground mt-1">{r.plannedDate}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </OdooLayout>
  );
}

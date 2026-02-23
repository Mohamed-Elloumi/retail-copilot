import { useNavigate } from "react-router-dom";
import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { OdooSearchBar } from "@/components/odoo/OdooSearchBar";
import { StatusBadge } from "@/components/odoo/StatusBadge";
import { salesOrders } from "@/data/mockData";
import { useState } from "react";
import { Plus } from "lucide-react";

const menuItems = [
  { label: "Devis", to: "/sales" },
  { label: "Bons de commande", to: "/sales/orders" },
  { label: "Clients", to: "/sales/customers" },
  { label: "Produits", to: "/sales/products" },
  { label: "Reporting", to: "/sales/reporting" },
];

export default function Sales() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const filtered = salesOrders.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.customer.toLowerCase().includes(search.toLowerCase()));

  return (
    <OdooLayout menuItems={menuItems}>
      <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
        <OdooBreadcrumb items={[{ label: "Ventes" }, { label: "Devis" }]} />
        <div className="flex-1" />
        <OdooSearchBar placeholder="Rechercher..." onSearch={setSearch} />
        <button className="odoo-btn-primary flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Nouveau</button>
      </div>
      <div className="p-4">
        <div className="bg-card rounded border overflow-hidden">
          <table className="w-full">
            <thead><tr className="odoo-list-header">
              <th className="text-left px-3 py-2">Référence</th>
              <th className="text-left px-3 py-2">Client</th>
              <th className="text-left px-3 py-2">Date</th>
              <th className="text-right px-3 py-2">Total</th>
              <th className="text-center px-3 py-2">Statut</th>
            </tr></thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} className="odoo-list-row">
                  <td className="px-3 py-2 font-medium text-primary">{s.name}</td>
                  <td className="px-3 py-2">{s.customer}</td>
                  <td className="px-3 py-2">{s.date}</td>
                  <td className="px-3 py-2 text-right">{s.total.toLocaleString()} €</td>
                  <td className="px-3 py-2 text-center"><StatusBadge status={s.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </OdooLayout>
  );
}

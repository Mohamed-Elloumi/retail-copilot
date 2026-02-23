import { useParams, useNavigate } from "react-router-dom";
import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { StatusBadge } from "@/components/odoo/StatusBadge";
import { OdooChatter } from "@/components/odoo/OdooChatter";
import { rfqs } from "@/data/mockData";
import { useState } from "react";
import { Package, Truck, FileText, Printer } from "lucide-react";

const menuItems = [
  { label: "Demandes de prix", to: "/purchase/rfq" },
  { label: "Bons de commande", to: "/purchase/orders" },
  { label: "Fournisseurs", to: "/purchase/vendors" },
  { label: "Produits", to: "/purchase/products" },
  { label: "Reporting", to: "/purchase/reporting" },
];

export default function PurchaseRFQDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const rfq = rfqs.find((r) => r.id === Number(id));
  const [status, setStatus] = useState(rfq?.status || "draft");

  if (!rfq) return <OdooLayout menuItems={menuItems}><div className="p-8 text-center text-muted-foreground">RFQ non trouvé</div></OdooLayout>;

  const confirm = () => {
    if (status === "draft") setStatus("sent");
    else if (status === "sent") setStatus("to_approve");
    else if (status === "to_approve") setStatus("purchase");
    else if (status === "purchase") setStatus("done");
  };

  const nextAction = () => {
    if (status === "draft") return "Envoyer";
    if (status === "sent") return "Soumettre";
    if (status === "to_approve") return "Confirmer commande";
    if (status === "purchase") return "Recevoir";
    return null;
  };

  return (
    <OdooLayout menuItems={menuItems}>
      <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
        <OdooBreadcrumb items={[
          { label: "Achats", to: "/purchase/rfq" },
          { label: "Demandes de prix", to: "/purchase/rfq" },
          { label: rfq.name }
        ]} />
        <div className="flex-1" />
        {nextAction() && (
          <button onClick={confirm} className="odoo-btn-primary">{nextAction()}</button>
        )}
        <button className="odoo-btn-secondary flex items-center gap-1"><Printer className="w-3.5 h-3.5" /> Imprimer</button>
      </div>

      <div className="p-4 max-w-4xl">
        <div className="bg-card rounded border p-6">
          {/* Smart buttons */}
          <div className="flex border-b mb-4 -mx-6 -mt-6 px-2">
            <div className="odoo-smart-btn">
              <Package className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">Réceptions</span>
              <span className="text-sm font-bold">1</span>
            </div>
            <div className="odoo-smart-btn">
              <FileText className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground">Factures</span>
              <span className="text-sm font-bold">0</span>
            </div>
          </div>

          {/* Status bar */}
          <div className="flex justify-end mb-4">
            <div className="flex items-center gap-1 text-xs">
              {["draft", "sent", "to_approve", "purchase", "done"].map((s, i) => (
                <span key={s} className={`px-2 py-1 rounded-full ${
                  s === status ? "bg-primary text-primary-foreground font-medium" :
                  ["draft", "sent", "to_approve", "purchase", "done"].indexOf(s) < ["draft", "sent", "to_approve", "purchase", "done"].indexOf(status) ? "bg-odoo-success-bg text-odoo-success" :
                  "bg-secondary text-muted-foreground"
                }`}>
                  {s === "draft" ? "Brouillon" : s === "sent" ? "Envoyé" : s === "to_approve" ? "À approuver" : s === "purchase" ? "BC" : "Fait"}
                </span>
              ))}
            </div>
          </div>

          {/* Form fields */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            <div>
              <label className="odoo-form-label">Fournisseur</label>
              <p className="odoo-form-value text-primary font-medium">{rfq.vendor}</p>
            </div>
            <div>
              <label className="odoo-form-label">Référence</label>
              <p className="odoo-form-value">{rfq.name}</p>
            </div>
            <div>
              <label className="odoo-form-label">Date de commande</label>
              <p className="odoo-form-value">{rfq.orderDate}</p>
            </div>
            <div>
              <label className="odoo-form-label">Date prévue</label>
              <p className="odoo-form-value">{rfq.plannedDate}</p>
            </div>
          </div>

          {/* Order lines */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-2">Lignes de commande</h3>
            <table className="w-full">
              <thead>
                <tr className="odoo-list-header">
                  <th className="text-left px-3 py-2">Produit</th>
                  <th className="text-right px-3 py-2">Quantité</th>
                  <th className="text-right px-3 py-2">Prix unitaire</th>
                  <th className="text-right px-3 py-2">Sous-total</th>
                </tr>
              </thead>
              <tbody>
                {rfq.lines.map((line, i) => (
                  <tr key={i} className="border-b text-sm">
                    <td className="px-3 py-2">{line.product}</td>
                    <td className="px-3 py-2 text-right">{line.qty}</td>
                    <td className="px-3 py-2 text-right">{line.price.toFixed(2)} €</td>
                    <td className="px-3 py-2 text-right font-medium">{(line.qty * line.price).toFixed(2)} €</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="font-semibold text-sm">
                  <td colSpan={3} className="px-3 py-2 text-right">Total</td>
                  <td className="px-3 py-2 text-right">{rfq.total.toLocaleString()} €</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <OdooChatter />
        </div>
      </div>
    </OdooLayout>
  );
}

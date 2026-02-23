import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { OdooSearchBar } from "@/components/odoo/OdooSearchBar";
import { products } from "@/data/mockData";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const menuItems = [
  { label: "Produits", to: "/products" },
  { label: "Variantes", to: "/products/variants" },
  { label: "Catégories", to: "/products/categories" },
  { label: "Listes de prix", to: "/products/pricelists" },
];

export default function Products() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <OdooLayout menuItems={menuItems}>
      <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
        <OdooBreadcrumb items={[{ label: "Produits" }]} />
        <div className="flex-1" />
        <OdooSearchBar placeholder="Rechercher produit..." onSearch={setSearch} filters={["Alimentaire", "Cosmétique", "Saisonnier", "Boisson"]} />
      </div>
      <div className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filtered.map(p => (
            <div key={p.id} className="odoo-kanban-card">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-medium">{p.name}</h3>
                  <p className="text-xs text-muted-foreground">{p.category}</p>
                </div>
                <span className="text-sm font-bold">{p.price.toFixed(2)} €</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">En stock</span>
                  <p className={`font-semibold ${p.stockOnHand <= p.reorderPoint ? 'text-odoo-danger' : 'text-foreground'}`}>{p.stockOnHand}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Prévisionnel</span>
                  <p className={`font-semibold ${p.forecasted < 0 ? 'text-odoo-danger' : 'text-foreground'}`}>{p.forecasted}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Seuil réappro</span>
                  <p>{p.reorderPoint}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Entrepôt</span>
                  <p>{p.warehouse}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </OdooLayout>
  );
}

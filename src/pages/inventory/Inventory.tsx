import { OdooLayout } from "@/components/odoo/OdooLayout";
import { OdooBreadcrumb } from "@/components/odoo/OdooBreadcrumb";
import { OdooSearchBar } from "@/components/odoo/OdooSearchBar";
import { StatusBadge } from "@/components/odoo/StatusBadge";
<<<<<<< HEAD
import { products, stockMoves, copilotRecommendations } from "@/data/mockData";
import type { Product, CopilotRecommendation } from "@/data/mockData";
import { InventoryTable } from "@/features/inventory/InventoryTable";
import { CopilotSuggestionsPanel } from "@/features/copilot/CopilotSuggestionsPanel";
import { useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";
import { dashboardKPIs } from "@/data/mockData";

const menuItems = [
  { label: "Stock produits", to: "/inventory" },
  { label: "Opérations", to: "/inventory/operations" },
  { label: "Réceptions", to: "/inventory/receipts" },
  { label: "Livraisons", to: "/inventory/deliveries" },
  { label: "Transferts internes", to: "/inventory/internal" },
=======
import { stockMoves } from "@/data/mockData";
import { useState } from "react";

const menuItems = [
  { label: "Réceptions", to: "/inventory" },
  { label: "Livraisons", to: "/inventory/deliveries" },
  { label: "Transferts internes", to: "/inventory/internal" },
  { label: "Produits", to: "/inventory/products" },
>>>>>>> 282c3eb5e9f09ab6b4313788b71d5f8d16fa7fcd
  { label: "Réapprovisionnement", to: "/inventory/replenishment" },
  { label: "Reporting", to: "/inventory/reporting" },
];

<<<<<<< HEAD
const typeLabel = (t: string) =>
  t === "receipt"
    ? "Réception"
    : t === "delivery"
      ? "Livraison"
      : "Transfert interne";

export default function Inventory() {
  const location = useLocation();
  const isOperationsView = location.pathname.includes("/operations") || 
    location.pathname.includes("/receipts") || 
    location.pathname.includes("/deliveries") || 
    location.pathname.includes("/internal");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState<"all" | "low" | "top">("all");
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotProduct, setCopilotProduct] = useState<Product | null>(null);
  const [recommendations, setRecommendations] = useState<CopilotRecommendation[]>(copilotRecommendations);

  const [opsSearch, setOpsSearch] = useState("");
  const [opsTypeFilter, setOpsTypeFilter] = useState("all");

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), []);
  const topSalesProducts = useMemo(
    () => new Set(dashboardKPIs.topSales.map((t) => t.product)),
    []
  );

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.barcode.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      const matchCategory = categoryFilter === "all" || p.category === categoryFilter;
      const matchStock =
        stockFilter === "all" ||
        (stockFilter === "low" && (p.stockOnHand <= p.reorderPoint || p.forecasted < 0)) ||
        (stockFilter === "top" && topSalesProducts.has(p.name));
      return matchSearch && matchCategory && matchStock;
    });
  }, [search, categoryFilter, stockFilter, topSalesProducts]);

  const filteredOps = useMemo(() => {
    return stockMoves.filter((m) => {
      const matchSearch = m.reference.toLowerCase().includes(opsSearch.toLowerCase());
      const matchType = opsTypeFilter === "all" || m.type === opsTypeFilter;
      return matchSearch && matchType;
    });
  }, [opsSearch, opsTypeFilter]);

  const handleToggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(filteredProducts.map((p) => p.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleOpenCopilot = (product: Product) => {
    setCopilotProduct(product);
    setCopilotOpen(true);
  };

  const handleOpenCopilotForSelection = () => {
    const firstId = Array.from(selectedIds)[0];
    const p = products.find((x) => x.id === firstId) ?? null;
    setCopilotProduct(p);
    setCopilotOpen(true);
  };

  const handleUpdateRecommendation = (id: number, status: CopilotRecommendation["status"]) => {
    setRecommendations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  if (isOperationsView) {
    return (
      <OdooLayout menuItems={menuItems}>
        <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
          <OdooBreadcrumb items={[{ label: "Stock" }, { label: "Opérations" }]} />
          <div className="flex-1" />
          <div className="flex gap-1">
            {["all", "receipt", "delivery", "internal"].map((t) => (
              <button
                key={t}
                onClick={() => setOpsTypeFilter(t)}
                className={`px-2 py-1 text-xs rounded ${
                  opsTypeFilter === t
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "all" ? "Tous" : typeLabel(t)}
              </button>
            ))}
          </div>
          <OdooSearchBar placeholder="Rechercher..." onSearch={setOpsSearch} />
        </div>
        <div className="p-4">
          <div className="bg-card rounded border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="odoo-list-header">
                  <th className="text-left px-3 py-2">Référence</th>
                  <th className="text-left px-3 py-2">Type</th>
                  <th className="text-left px-3 py-2">De</th>
                  <th className="text-left px-3 py-2">Vers</th>
                  <th className="text-left px-3 py-2">Date</th>
                  <th className="text-center px-3 py-2">Statut</th>
                </tr>
              </thead>
              <tbody>
                {filteredOps.map((m) => (
                  <tr key={m.id} className="odoo-list-row">
                    <td className="px-3 py-2 font-medium text-primary">{m.reference}</td>
                    <td className="px-3 py-2 text-xs">{typeLabel(m.type)}</td>
                    <td className="px-3 py-2">{m.from}</td>
                    <td className="px-3 py-2">{m.to}</td>
                    <td className="px-3 py-2">{m.date}</td>
                    <td className="px-3 py-2 text-center">
                      <StatusBadge status={m.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </OdooLayout>
    );
  }
=======
export default function Inventory() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const filtered = stockMoves.filter(m => {
    const matchSearch = m.reference.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || m.type === typeFilter;
    return matchSearch && matchType;
  });

  const typeLabel = (t: string) => t === "receipt" ? "Réception" : t === "delivery" ? "Livraison" : "Transfert interne";
>>>>>>> 282c3eb5e9f09ab6b4313788b71d5f8d16fa7fcd

  return (
    <OdooLayout menuItems={menuItems}>
      <div className="odoo-control-panel flex items-center gap-3 flex-wrap">
<<<<<<< HEAD
        <OdooBreadcrumb items={[{ label: "Stock" }, { label: "Produits" }]} />
        <div className="flex-1" />
        <div className="flex items-center gap-2 flex-wrap">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[160px] h-8">
              <SelectValue placeholder="Catégorie" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes catégories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex gap-1">
            {(["all", "low", "top"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setStockFilter(f)}
                className={`px-2 py-1 text-xs rounded ${
                  stockFilter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {f === "all" ? "Tous" : f === "low" ? "Stock bas" : "Top ventes"}
              </button>
            ))}
          </div>
          {selectedIds.size > 0 && (
            <Button size="sm" variant="secondary" onClick={handleOpenCopilotForSelection}>
              <Bot className="w-3.5 h-3.5 mr-1" />
              Copilot ({selectedIds.size})
            </Button>
          )}
          <OdooSearchBar placeholder="Rechercher produit..." onSearch={setSearch} />
        </div>
      </div>
      <div className="p-4">
        <InventoryTable
          filteredProducts={filteredProducts}
          search={search}
          categoryFilter={categoryFilter}
          stockFilter={stockFilter}
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          onSelectAll={handleSelectAll}
          onOpenCopilot={handleOpenCopilot}
        />
      </div>

      <CopilotSuggestionsPanel
        open={copilotOpen}
        onOpenChange={setCopilotOpen}
        product={copilotProduct}
        recommendations={recommendations}
        onUpdateRecommendation={handleUpdateRecommendation}
      />
=======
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
>>>>>>> 282c3eb5e9f09ab6b4313788b71d5f8d16fa7fcd
    </OdooLayout>
  );
}

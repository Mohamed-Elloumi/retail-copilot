import { products } from "@/data/mockData";
import type { Product } from "@/data/mockData";
import { getStockStatus } from "@/types/inventory";
import { StockStatusBadge } from "./StockStatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Bot, Package } from "lucide-react";
import { cn } from "@/lib/utils";

interface InventoryTableProps {
  filteredProducts: Product[];
  search: string;
  categoryFilter: string;
  stockFilter: "all" | "low" | "top";
  selectedIds: Set<number>;
  onToggleSelect: (id: number) => void;
  onSelectAll: (checked: boolean) => void;
  onOpenCopilot: (product: Product) => void;
}

const categories = Array.from(new Set(products.map((p) => p.category)));

export function InventoryTable({
  filteredProducts,
  search,
  categoryFilter,
  stockFilter,
  selectedIds,
  onToggleSelect,
  onSelectAll,
  onOpenCopilot,
}: InventoryTableProps) {
  const allSelected = filteredProducts.length > 0 && selectedIds.size === filteredProducts.length;

  return (
    <div className="bg-card rounded border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="odoo-list-header hover:bg-secondary">
            <TableHead className="w-10 px-3 py-2">
              <Checkbox
                checked={allSelected}
                onCheckedChange={(c) => onSelectAll(!!c)}
                aria-label="Tout sélectionner"
              />
            </TableHead>
            <TableHead className="text-left px-3 py-2">Produit</TableHead>
            <TableHead className="text-left px-3 py-2">SKU</TableHead>
            <TableHead className="text-left px-3 py-2">Catégorie</TableHead>
            <TableHead className="text-right px-3 py-2">Stock dispo</TableHead>
            <TableHead className="text-right px-3 py-2">Prévisionnel</TableHead>
            <TableHead className="text-right px-3 py-2">Seuil réappro</TableHead>
            <TableHead className="text-left px-3 py-2">Entrepôt</TableHead>
            <TableHead className="text-center px-3 py-2">Statut</TableHead>
            <TableHead className="text-center px-3 py-2 w-24">Copilot</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredProducts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={10} className="py-12 text-center text-muted-foreground">
                <Package className="mx-auto h-12 w-12 opacity-40 mb-2" />
                <p className="font-medium">Aucun produit trouvé</p>
                <p className="text-sm mt-1">
                  {search || categoryFilter !== "all" || stockFilter !== "all"
                    ? "Modifiez vos filtres pour afficher des résultats."
                    : "Importer des produits ou connecter votre ERP."}
                </p>
              </TableCell>
            </TableRow>
          ) : (
            filteredProducts.map((p) => {
              const status = getStockStatus(p);
              return (
                <TableRow
                  key={p.id}
                  className={cn(
                    "odoo-list-row",
                    selectedIds.has(p.id) && "bg-[hsl(var(--odoo-purple-light))]"
                  )}
                >
                  <TableCell className="px-3 py-2">
                    <Checkbox
                      checked={selectedIds.has(p.id)}
                      onCheckedChange={() => onToggleSelect(p.id)}
                      aria-label={`Sélectionner ${p.name}`}
                    />
                  </TableCell>
                  <TableCell className="px-3 py-2 font-medium text-primary">{p.name}</TableCell>
                  <TableCell className="px-3 py-2 text-muted-foreground text-sm">{p.barcode}</TableCell>
                  <TableCell className="px-3 py-2">{p.category}</TableCell>
                  <TableCell
                    className={cn(
                      "px-3 py-2 text-right font-medium",
                      status === "out" || status === "low" ? "text-[hsl(var(--odoo-danger))]" : ""
                    )}
                  >
                    {p.stockOnHand}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "px-3 py-2 text-right",
                      p.forecasted < 0 ? "text-[hsl(var(--odoo-danger))]" : ""
                    )}
                  >
                    {p.forecasted}
                  </TableCell>
                  <TableCell className="px-3 py-2 text-right">{p.reorderPoint}</TableCell>
                  <TableCell className="px-3 py-2">{p.warehouse}</TableCell>
                  <TableCell className="px-3 py-2">
                    <StockStatusBadge status={status} />
                  </TableCell>
                  <TableCell className="px-3 py-2 text-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8"
                      onClick={() => onOpenCopilot(p)}
                      title="Consulter les suggestions Copilot"
                    >
                      <Bot className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}

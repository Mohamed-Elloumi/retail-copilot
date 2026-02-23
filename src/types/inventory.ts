import type { Product } from "@/data/mockData";

export type StockStatus = "ok" | "low" | "out" | "overstock";

export function getStockStatus(p: Product): StockStatus {
  if (p.stockOnHand <= 0) return "out";
  if (p.stockOnHand <= p.reorderPoint) return "low";
  if (p.forecasted < 0) return "low";
  if (p.stockOnHand > p.reorderMax * 1.5) return "overstock";
  return "ok";
}

export function getStockStatusLabel(s: StockStatus): string {
  const labels: Record<StockStatus, string> = {
    ok: "OK",
    low: "Risque rupture",
    out: "Rupture",
    overstock: "Surstock",
  };
  return labels[s];
}

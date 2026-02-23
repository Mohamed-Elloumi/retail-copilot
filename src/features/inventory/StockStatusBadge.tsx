import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { StockStatus } from "@/types/inventory";
import { getStockStatusLabel } from "@/types/inventory";

interface StockStatusBadgeProps {
  status: StockStatus;
  className?: string;
}

const variantByStatus: Record<StockStatus, string> = {
  ok: "bg-[hsl(var(--odoo-success-bg))] text-[hsl(var(--odoo-success))]",
  low: "bg-[hsl(var(--odoo-warning-bg))] text-[hsl(var(--odoo-warning))]",
  out: "bg-[hsl(var(--odoo-danger-bg))] text-[hsl(var(--odoo-danger))]",
  overstock: "bg-[hsl(var(--odoo-info-bg))] text-[hsl(var(--odoo-info))]",
};

export function StockStatusBadge({ status, className }: StockStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", variantByStatus[status], className)}
    >
      {getStockStatusLabel(status)}
    </Badge>
  );
}

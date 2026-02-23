import { statusLabels, statusColors } from "@/data/mockData";

interface StatusBadgeProps {
  status: string;
}

const colorClassMap: Record<string, string> = {
  success: "odoo-badge-success",
  warning: "odoo-badge-warning",
  danger: "odoo-badge-danger",
  info: "odoo-badge-info",
  muted: "odoo-badge-muted",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const color = statusColors[status] || "muted";
  const label = statusLabels[status] || status;
  return <span className={colorClassMap[color] || "odoo-badge-muted"}>{label}</span>;
}

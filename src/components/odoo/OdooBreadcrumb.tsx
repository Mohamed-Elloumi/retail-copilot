import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface OdooBreadcrumbProps {
  items: BreadcrumbItem[];
}

export function OdooBreadcrumb({ items }: OdooBreadcrumbProps) {
  return (
    <div className="odoo-breadcrumb">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="w-3 h-3 text-muted-foreground" />}
          {item.to ? (
            <Link to={item.to} className="text-primary hover:underline">{item.label}</Link>
          ) : (
            <span className="font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}

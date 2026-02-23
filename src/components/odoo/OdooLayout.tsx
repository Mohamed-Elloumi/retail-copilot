import { TopBar } from "./TopBar";
import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface MenuItem {
  label: string;
  to: string;
}

interface OdooLayoutProps {
  children: ReactNode;
  menuItems?: MenuItem[];
}

export function OdooLayout({ children, menuItems }: OdooLayoutProps) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-secondary flex flex-col">
      <TopBar />
      {menuItems && menuItems.length > 0 && (
        <div className="bg-card border-b px-4 flex items-center gap-0 overflow-x-auto">
          {menuItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`px-3 py-2 text-sm whitespace-nowrap border-b-2 transition-colors ${
                location.pathname === item.to || location.pathname.startsWith(item.to + "/")
                  ? "border-primary text-primary font-medium"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
      <div className="flex-1">{children}</div>
    </div>
  );
}

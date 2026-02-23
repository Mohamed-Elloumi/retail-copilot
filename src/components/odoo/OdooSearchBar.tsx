import { Search, Filter, ChevronDown } from "lucide-react";
import { useState } from "react";

interface OdooSearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  filters?: string[];
}

export function OdooSearchBar({ placeholder = "Rechercher...", onSearch, filters = [] }: OdooSearchBarProps) {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <div className="odoo-search-bar flex-1 min-w-[200px]">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); onSearch?.(e.target.value); }}
          placeholder={placeholder}
          className="bg-transparent outline-none flex-1 text-sm"
        />
      </div>
      {filters.length > 0 && (
        <div className="relative">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="odoo-btn-secondary flex items-center gap-1"
          >
            <Filter className="w-3.5 h-3.5" />
            Filtres
            <ChevronDown className="w-3 h-3" />
          </button>
          {showFilters && (
            <div className="absolute top-full mt-1 right-0 bg-card border rounded shadow-lg py-1 z-10 min-w-[160px]">
              {filters.map((f) => (
                <button key={f} className="block w-full text-left px-3 py-1.5 text-sm hover:bg-secondary transition-colors">
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

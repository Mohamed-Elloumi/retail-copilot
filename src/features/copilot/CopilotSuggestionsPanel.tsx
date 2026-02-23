import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ShoppingCart,
  ArrowLeftRight,
  Tag,
  SlidersHorizontal,
  Check,
  X,
} from "lucide-react";
import type { Product } from "@/data/mockData";
import type { CopilotRecommendation } from "@/data/mockData";
import { copilotRecommendations } from "@/data/mockData";
import { StatusBadge } from "@/components/odoo/StatusBadge";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface CopilotSuggestionsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
  recommendations: CopilotRecommendation[];
  onUpdateRecommendation: (id: number, status: CopilotRecommendation["status"]) => void;
}

const problemLabel = (p: string) =>
  p === "rupture" ? "Rupture" : p === "surstock" ? "Surstock" : p === "seuil" ? "Seuil" : "Saisonnier";

const recoIcon = (r: string) => {
  if (r === "commander") return <ShoppingCart className="w-3.5 h-3.5" />;
  if (r === "transfert") return <ArrowLeftRight className="w-3.5 h-3.5" />;
  if (r === "promotion") return <Tag className="w-3.5 h-3.5" />;
  return <SlidersHorizontal className="w-3.5 h-3.5" />;
};

export function CopilotSuggestionsPanel({
  open,
  onOpenChange,
  product,
  recommendations,
  onUpdateRecommendation,
}: CopilotSuggestionsPanelProps) {
  const { toast } = useToast();

  const relevantRecos = (product
    ? recommendations.filter((r) => r.product === product.name)
    : recommendations
  ).filter((r) => r.status !== "rejected");

  const handleApply = (r: CopilotRecommendation) => {
    onUpdateRecommendation(r.id, "executed");
    toast({
      title: "Recommandation appliquée",
      description: `${r.recommendation.replace("_", " ")} pour ${r.product} a été exécutée.`,
    });
  };

  const handleReject = (r: CopilotRecommendation) => {
    onUpdateRecommendation(r.id, "rejected");
    toast({
      title: "Recommandation rejetée",
      description: `${r.product} — suggestion ignorée.`,
      variant: "destructive",
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader>
          <SheetTitle>
            Suggestions Copilot
            {product && (
              <span className="block text-sm font-normal text-muted-foreground mt-1">
                {product.name}
              </span>
            )}
          </SheetTitle>
          <SheetDescription>
            {product
              ? "Recommandations pour ce produit. Appliquez ou rejetez selon votre analyse."
              : "Toutes les recommandations en attente."}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 -mx-6 px-6 mt-4">
          <div className="space-y-4 pr-4">
            {relevantRecos.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                Aucune suggestion pour ce produit.
              </div>
            ) : (
              relevantRecos.map((r) => (
                <div
                  key={r.id}
                  className="rounded-lg border p-4 space-y-3 bg-card"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{r.product}</p>
                      <p className="text-xs text-muted-foreground">{r.warehouse}</p>
                    </div>
                    <StatusBadge status={r.status} />
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge
                      variant="outline"
                      className={cn(
                        r.problem === "rupture" && "odoo-badge-danger",
                        r.problem === "surstock" && "odoo-badge-warning",
                        r.problem === "saisonnier" && "odoo-badge-info"
                      )}
                    >
                      {problemLabel(r.problem)}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs">
                      {recoIcon(r.recommendation)}
                      {r.recommendation.replace("_", " ")}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground">{r.impact}</p>
                  <p className="text-xs">{r.details}</p>

                  {(r.status === "to_validate" || r.status === "approved") && (
                    <div className="flex gap-2 pt-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => handleApply(r)}
                      >
                        <Check className="w-3.5 h-3.5 mr-1" />
                        Appliquer
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReject(r)}
                      >
                        <X className="w-3.5 h-3.5 mr-1" />
                        Rejeter
                      </Button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

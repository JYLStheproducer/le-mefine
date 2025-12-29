import { ArrowLeft, Search, BadgeDollarSign } from "lucide-react";

interface ResultsHeaderProps {
  count: number;
  query: string;
  onBack: () => void;
  onShowPricing?: () => void;
}

export function ResultsHeader({ count, query, onBack, onShowPricing }: ResultsHeaderProps) {
  return (
    <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-card shadow-card flex items-center justify-center text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div className="flex-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Search className="h-4 w-4" />
              <span>Résultats pour "{query}"</span>
            </div>
            <p className="font-display font-semibold text-foreground">
              {count} {count === 1 ? "part trouvée" : "parts trouvées"} 🧁
            </p>
          </div>

          {onShowPricing && (
            <button
              onClick={onShowPricing}
              className="px-4 py-2 rounded-2xl bg-primary text-primary-foreground font-display font-medium text-sm hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              <BadgeDollarSign className="h-4 w-4" />
              Forfait
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

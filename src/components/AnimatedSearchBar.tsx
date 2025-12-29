import { useState, useEffect } from "react";
import { Search, ArrowRight } from "lucide-react";

const placeholders = [
  "pizza...",
  "garage...",
  "coiffeur...",
  "électricien...",
  "restaurant...",
];

interface AnimatedSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}

export function AnimatedSearchBar({ value, onChange, onSearch }: AnimatedSearchBarProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(false);
      setTimeout(() => {
        setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
        setIsAnimating(true);
      }, 200);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  return (
    <div className="relative w-full max-w-[600px] mx-auto px-4 sm:px-0">
      <div className="relative flex items-center shadow-lg rounded-2xl bg-card border border-border/50 focus-within:border-primary focus-within:shadow-glow transition-all duration-300 overflow-hidden">
        <div className="pl-5 text-primary">
          <Search className="h-5 w-5" strokeWidth={2.5} />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Rechercher ${placeholders[placeholderIndex]}`}
          className={`flex-1 h-14 sm:h-16 px-4 bg-transparent text-base sm:text-lg font-display placeholder:text-muted-foreground/50 focus:outline-none transition-opacity duration-200 ${
            isAnimating ? "placeholder:opacity-100" : "placeholder:opacity-0"
          }`}
        />
        <button
          onClick={onSearch}
          className="mr-2 px-4 sm:px-6 h-10 sm:h-12 bg-primary text-primary-foreground font-display font-semibold rounded-xl hover:bg-primary/90 active:scale-95 transition-all duration-200 flex items-center gap-2 shadow-md"
        >
          <span className="hidden sm:inline">Rechercher</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

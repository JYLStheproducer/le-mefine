import { categories, CategorieType } from "@/lib/data";
import { UtensilsCrossed, Car, Home, Sparkles, Smartphone, GraduationCap, School, Car as CarTaxi, Bike, Wrench, Fuel, Plane, Mic, Music, Video, Camera, Scale, Users } from "lucide-react";

interface CategoryBubblesProps {
  onCategoryClick: (category: CategorieType) => void;
}

const categoryIcons: Record<CategorieType, React.ReactNode> = {
  manger: <UtensilsCrossed className="h-6 w-6 sm:h-8 sm:w-8" />,
  voiture: <Car className="h-6 w-6 sm:h-8 sm:w-8" />,
  maison: <Home className="h-6 w-6 sm:h-8 sm:w-8" />,
  beaute: <Sparkles className="h-6 w-6 sm:h-8 sm:w-8" />,
  tech: <Smartphone className="h-6 w-6 sm:h-8 sm:w-8" />,
  education: <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8" />,
  ecole: <School className="h-6 w-6 sm:h-8 sm:w-8" />,
  taxi: <CarTaxi className="h-6 w-6 sm:h-8 sm:w-8" />,
  macano: <Bike className="h-6 w-6 sm:h-8 sm:w-8" />,
  garage: <Wrench className="h-6 w-6 sm:h-8 sm:w-8" />,
  gar: <Fuel className="h-6 w-6 sm:h-8 sm:w-8" />,
  aeroport: <Plane className="h-6 w-6 sm:h-8 sm:w-8" />,
  studio: <Mic className="h-6 w-6 sm:h-8 sm:w-8" />,
  beatmaker: <Music className="h-6 w-6 sm:h-8 sm:w-8" />,
  video: <Video className="h-6 w-6 sm:h-8 sm:w-8" />,
  photo: <Camera className="h-6 w-6 sm:h-8 sm:w-8" />,
  juriste: <Scale className="h-6 w-6 sm:h-8 sm:w-8" />,
  influenceur: <Users className="h-6 w-6 sm:h-8 sm:w-8" />,
};

export function CategoryBubbles({ onCategoryClick }: CategoryBubblesProps) {
  return (
    <div className="mt-8">
      <p className="text-center text-muted-foreground font-display mb-6">
        Ou explorez par catégorie :
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {categories.map((cat, index) => (
          <button
            key={cat.id}
            onClick={() => onCategoryClick(cat.id)}
            className="group flex flex-col items-center gap-2 bounce-hover"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-card shadow-card flex items-center justify-center text-primary group-hover:shadow-soft group-hover:bg-primary/10 transition-all duration-300 border-2 border-transparent group-hover:border-primary/30">
              {categoryIcons[cat.id]}
            </div>
            <span className="text-sm font-display font-medium text-foreground/80 group-hover:text-primary transition-colors">
              {cat.nom}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

import { MapPin, Clock, MessageCircle, UtensilsCrossed, Car, Home, Sparkles, Smartphone, GraduationCap, School, Car as CarTaxi, Bike, Wrench, Fuel, Plane, Mic, Music, Video, Camera, Scale, Users } from "lucide-react";
import { Entreprise, categories, formaterDistance, CategorieType } from "@/lib/data";

interface EntrepriseCardProps {
  entreprise: Entreprise;
  index: number;
  onContact: (entreprise: Entreprise) => void;
}

const categoryIcons: Record<CategorieType, React.ReactNode> = {
  manger: <UtensilsCrossed className="h-8 w-8" />,
  voiture: <Car className="h-8 w-8" />,
  maison: <Home className="h-8 w-8" />,
  beaute: <Sparkles className="h-8 w-8" />,
  tech: <Smartphone className="h-8 w-8" />,
  education: <GraduationCap className="h-8 w-8" />,
  ecole: <School className="h-8 w-8" />,
  taxi: <CarTaxi className="h-8 w-8" />,
  macano: <Bike className="h-8 w-8" />,
  garage: <Wrench className="h-8 w-8" />,
  gar: <Fuel className="h-8 w-8" />,
  aeroport: <Plane className="h-8 w-8" />,
  studio: <Mic className="h-8 w-8" />,
  beatmaker: <Music className="h-8 w-8" />,
  video: <Video className="h-8 w-8" />,
  photo: <Camera className="h-8 w-8" />,
  juriste: <Scale className="h-8 w-8" />,
  influenceur: <Users className="h-8 w-8" />,
};

export function EntrepriseCard({ entreprise, index, onContact }: EntrepriseCardProps) {
  const categorie = categories.find((c) => c.id === entreprise.categorie);

  return (
    <div
      className="card-stagger bg-card rounded-3xl p-5 shadow-card border border-border hover:shadow-soft transition-all duration-300"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex gap-4">
        {/* Logo placeholder */}
        <div
          className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${
            entreprise.estPremium
              ? "bg-primary/10 border-2 border-primary ring-2 ring-primary/20"
              : "bg-muted"
          }`}
        >
          {categorie ? categoryIcons[categorie.id] : <span>🏢</span>}
        </div>

        {/* Infos */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-bold text-lg text-foreground truncate">
              {entreprise.nom}
            </h3>
            {entreprise.estPremium && (
              <span className="shrink-0 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                Premium
              </span>
            )}
          </div>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              À {formaterDistance(entreprise.distance)} • {entreprise.adresse.split(",")[0]}
            </span>
          </div>

          <div className="mt-2 flex items-center gap-3">
            <span
              className={`flex items-center gap-1.5 text-sm font-medium ${
                entreprise.estOuvert ? "text-accent" : "text-destructive"
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${
                entreprise.estOuvert ? "bg-accent" : "bg-destructive"
              }`} />
              {entreprise.estOuvert
                ? "Ouvert maintenant"
                : `Fermé • Ouvre à ${entreprise.horaires.ouverture}`
              }
            </span>
          </div>

          <div className="mt-2">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${categorie?.couleur || "bg-muted text-muted-foreground"}`}>
              {categorie?.nom || entreprise.categorie}
            </span>
          </div>
        </div>
      </div>

      {/* Bouton WhatsApp */}
      <button
        onClick={() => onContact(entreprise)}
        className="mt-4 w-full h-12 whatsapp-btn rounded-2xl font-display font-semibold flex items-center justify-center gap-2"
      >
        <MessageCircle className="h-5 w-5" />
        Contacter sur WhatsApp
      </button>
    </div>
  );
}

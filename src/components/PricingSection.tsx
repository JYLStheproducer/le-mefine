import { BadgeDollarSign, Users, Building, Sparkles } from 'lucide-react';

interface PricingSectionProps {
  className?: string;
}

export const PricingSection = ({ className = '' }: PricingSectionProps) => {
  return (
    <div className={`${className}`}>
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 mb-2">
          <BadgeDollarSign className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-xl font-display font-bold text-foreground">Nos Forfaits</h2>
        </div>
        <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
          Rejoignez Le Mefine - <span className="font-bold text-primary">2 mois gratuits</span> jusqu'au 27 février 2025 !
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Forfait Découverte */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-primary/10 p-2 rounded-xl">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-display font-bold text-foreground text-lg">Forfait Découverte</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Pour les jeunes entrepreneurs
          </p>
          <div className="mb-4">
            <div className="text-xl font-display font-bold text-foreground">
              <span className="text-sm text-muted-foreground line-through mr-2">5 000 FCFA</span>
              <span className="text-primary">Gratuit</span>
            </div>
            <p className="text-xs text-muted-foreground">Jusqu'au 27 février 2025</p>
          </div>
          <ul className="space-y-1 mb-4">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <span className="text-xs">Visibilité sur Le Mefine</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <span className="text-xs">Contact direct via WhatsApp</span>
            </li>
          </ul>
          <a
            href="https://wa.me/24177123456?text=Bonjour,%20je%20souhaite%20m'inscrire%20au%20forfait%20découverte%20de%20Le%20Mefine"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn w-full h-10 rounded-xl font-display font-medium text-sm flex items-center justify-center gap-2"
          >
            <span>S'inscrire</span>
          </a>
        </div>

        {/* Forfait Standard */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-muted p-2 rounded-xl">
              <Building className="h-5 w-5 text-foreground" />
            </div>
            <h3 className="font-display font-bold text-foreground text-lg">Forfait Standard</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Pour les grandes entreprises
          </p>
          <div className="mb-4">
            <div className="text-xl font-display font-bold text-foreground">
              <span className="text-sm text-muted-foreground line-through mr-2">10 000 FCFA</span>
              <span className="text-primary">Gratuit</span>
            </div>
            <p className="text-xs text-muted-foreground">Jusqu'au 27 février 2025</p>
          </div>
          <ul className="space-y-1 mb-4">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <span className="text-xs">Visibilité premium</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <span className="text-xs">Contact direct via WhatsApp</span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
              <span className="text-xs">Statistiques d'utilisation</span>
            </li>
          </ul>
          <a
            href="https://wa.me/24177123456?text=Bonjour,%20je%20souhaite%20m'inscrire%20au%20forfait%20standard%20de%20Le%20Mefine"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn w-full h-10 rounded-xl font-display font-medium text-sm flex items-center justify-center gap-2"
          >
            <span>S'inscrire</span>
          </a>
        </div>
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-muted-foreground">
          <span className="font-bold text-foreground">Important :</span> Offre valable jusqu'au 27 février 2025
        </p>
      </div>
    </div>
  );
};
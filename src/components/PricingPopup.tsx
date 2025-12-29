import { BadgeDollarSign, Sparkles, Building, X } from "lucide-react";

interface PricingPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onSubscribe: (plan: 'discovery' | 'standard') => void;
}

const PricingPopup = ({ isOpen, onClose, onSubscribe }: PricingPopupProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative w-full max-w-md glass-modal rounded-3xl p-6 shadow-2xl border border-border z-50">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <BadgeDollarSign className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-display font-bold text-foreground">Rejoignez Le Mefine</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Bénéficiez de <span className="font-bold text-primary">2 mois gratuits</span> jusqu'au 27 février 2025 !
          </p>
        </div>

        <div className="space-y-4">
          {/* Forfait Découverte */}
          <div className="bg-card rounded-2xl p-4 border-2 border-primary/30 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded-bl-2xl">
              POPULAIRE
            </div>
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-primary/10 p-2 rounded-xl">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg">Forfait Découverte</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Pour les jeunes entrepreneurs
            </p>
            <div className="mb-3">
              <div className="text-lg font-display font-bold text-foreground">
                <span className="text-xs text-muted-foreground line-through mr-2">5 000 FCFA</span>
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
            <button
              onClick={() => onSubscribe('discovery')}
              className="whatsapp-btn w-full h-10 rounded-xl font-display font-medium text-sm flex items-center justify-center gap-2"
            >
              <span>S'inscrire</span>
            </button>
          </div>

          {/* Forfait Standard */}
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-muted p-2 rounded-xl">
                <Building className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg">Forfait Standard</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Pour les grandes entreprises
            </p>
            <div className="mb-3">
              <div className="text-lg font-display font-bold text-foreground">
                <span className="text-xs text-muted-foreground line-through mr-2">10 000 FCFA</span>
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
            <button
              onClick={() => onSubscribe('standard')}
              className="whatsapp-btn w-full h-10 rounded-xl font-display font-medium text-sm flex items-center justify-center gap-2"
            >
              <span>S'inscrire</span>
            </button>
          </div>
        </div>

        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground">
            <span className="font-bold text-foreground">Important :</span> Offre valable jusqu'au 27 février 2025
          </p>
        </div>
      </div>
    </div>
  );
};

export default PricingPopup;
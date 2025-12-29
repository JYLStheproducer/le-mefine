import { useState } from 'react';
import { X, Search, MessageCircle, MapPin, Clock, UtensilsCrossed, Car, Home, Sparkles, Smartphone, GraduationCap } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowPricing?: () => void;
}

const OnboardingModal = ({ isOpen, onClose, onShowPricing }: OnboardingModalProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  if (!isOpen) return null;

  const steps = [
    {
      title: "Bienvenue sur Le Mefine !",
      description: "Votre annuaire gourmand à Libreville. Découvrez comment trouver facilement les meilleurs services locaux.",
      icon: <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-xl">🧁</div>,
      content: (
        <div className="text-center">
          <div className="mb-2">
            <p className="text-lg font-display font-bold text-foreground">
              <span className="text-primary font-bold">BB</span> ne t'inquiète pas c'est le Mefine !!!
            </p>
          </div>
          <p className="text-muted-foreground">Trouvez restaurants, garages, salons de beauté et plus encore</p>
        </div>
      )
    },
    {
      title: "Recherche par mot-clé",
      description: "Utilisez la barre de recherche pour trouver ce que vous cherchez",
      icon: <Search className="h-12 w-12 text-primary" />,
      content: (
        <div className="space-y-3">
          <p className="text-muted-foreground">Tapez ce que vous cherchez (ex: pizza, garage, coiffeur)</p>
          <div className="bg-muted rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-xl">
                <Search className="h-5 w-5 text-primary" />
              </div>
              <div className="h-4 bg-muted-foreground/20 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Navigation par catégories",
      description: "Explorez par catégories si vous ne savez pas exactement ce que vous cherchez",
      icon: <MapPin className="h-12 w-12 text-primary" />,
      content: (
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: <UtensilsCrossed className="h-6 w-6 text-foreground" />, label: "Manger" },
            { icon: <Car className="h-6 w-6 text-foreground" />, label: "Voiture" },
            { icon: <Home className="h-6 w-6 text-foreground" />, label: "Maison" },
            { icon: <Sparkles className="h-6 w-6 text-foreground" />, label: "Beauté" },
            { icon: <Smartphone className="h-6 w-6 text-foreground" />, label: "Tech" },
            { icon: <GraduationCap className="h-6 w-6 text-foreground" />, label: "Formation" },
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 rounded-full bg-card shadow-card flex items-center justify-center">
                {item.icon}
              </div>
              <span className="text-xs text-center text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Comprendre les cartes",
      description: "Chaque résultat affiche des informations importantes",
      icon: <MapPin className="h-12 w-12 text-primary" />,
      content: (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-sm text-accent">Ouvert maintenant</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-destructive" />
            <span className="text-sm text-destructive">Fermé actuellement</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Premium</span>
            <span className="text-sm text-muted-foreground">Partenaire premium</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Distance et adresse affichées pour chaque entreprise
          </div>
        </div>
      )
    },
    {
      title: "Contactez via WhatsApp",
      description: "Contactez directement les entreprises via WhatsApp",
      icon: <MessageCircle className="h-12 w-12 text-primary" />,
      content: (
        <div className="space-y-3">
          <p className="text-muted-foreground">Cliquez sur "Contacter sur WhatsApp" pour envoyer un message préformaté</p>
          <div className="bg-accent/10 rounded-2xl p-3">
            <div className="h-10 bg-accent text-accent-foreground rounded-xl flex items-center justify-center font-medium">
              Contacter sur WhatsApp
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Le message inclura automatiquement le nom de l'entreprise et votre demande</p>
        </div>
      )
    },
    {
      title: "Prêt à explorer ?",
      description: "Commencez à utiliser Le Mefine pour trouver les meilleurs services à Libreville",
      icon: <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-xl">🚀</div>,
      content: (
        <div className="text-center space-y-3">
          <p className="text-muted-foreground">N'hésitez pas à consulter le guide complet si vous avez des questions</p>
          <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
            Version Bêta - Inscription gratuite jusqu'au 27 février 2025
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Afficher le popup de forfait au lieu de fermer directement
      if (onShowPricing) {
        onShowPricing();
      } else {
        onClose();
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={handleSkip} />

      {/* Modal */}
      <div className="relative w-full max-w-md glass-modal rounded-3xl p-6 shadow-2xl border border-border">
        {/* Close button */}
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              Étape {currentStep + 1}/{steps.length}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(((currentStep + 1) / steps.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="mb-4">
            {steps[currentStep].icon}
          </div>
          <h2 className="font-display text-xl font-bold text-foreground mb-2">
            {steps[currentStep].title}
          </h2>
          <p className="text-muted-foreground mb-4">
            {steps[currentStep].description}
          </p>
          <div className="w-full">
            {steps[currentStep].content}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`h-10 px-4 rounded-2xl font-display font-medium ${
              currentStep === 0
                ? 'text-muted-foreground/50 cursor-not-allowed'
                : 'text-muted-foreground hover:bg-muted transition-colors'
            }`}
          >
            Précédent
          </button>

          <button
            onClick={handleNext}
            className="h-10 px-6 bg-primary text-primary-foreground font-display font-medium rounded-2xl hover:bg-primary/90 transition-colors"
          >
            {currentStep === steps.length - 1 ? "Voir nos offres" : "Suivant"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingModal;
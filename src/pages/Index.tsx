import { useState, useEffect } from "react";
import logoMefine from "@/assets/logo-mefine.png";
import logoElyndra from "@/assets/logo-elyndratech.png";
import { AnimatedSearchBar } from "@/components/AnimatedSearchBar";
import { CategoryBubbles } from "@/components/CategoryBubbles";
import { EntrepriseCard } from "@/components/EntrepriseCard";
import { ResultsHeader } from "@/components/ResultsHeader";
import { EmptyState } from "@/components/EmptyState";
import { SkeletonCard } from "@/components/SkeletonCard";
import { ContactModal } from "@/components/ContactModal";
import OnboardingModal from "@/components/OnboardingModal";
import PricingPopup from "@/components/PricingPopup";
import { PricingSection } from "@/components/PricingSection";
import RotatingSlogan from "@/components/RotatingSlogan";
import { CTASection } from "@/components/CtaSection";
import { MissingBusinessesSection } from "@/components/MissingBusinessesSection";
import { JoinFormModal } from "@/components/JoinFormModal";
import { useHasSeenOnboarding } from "@/hooks/useHasSeenOnboarding";
import {
  Entreprise,
  CategorieType,
  rechercherEntreprises,
  categories
} from "@/lib/data";

type ViewState = "home" | "searching" | "results";

const Index = () => {
  const [view, setView] = useState<ViewState>("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [resultats, setResultats] = useState<Entreprise[]>([]);
  const [selectedEntreprise, setSelectedEntreprise] = useState<Entreprise | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayQuery, setDisplayQuery] = useState("");

  const { hasSeen, markAsSeen } = useHasSeenOnboarding();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [showJoinForm, setShowJoinForm] = useState(false);

  useEffect(() => {
    // Afficher le guide d'immersion seulement si l'utilisateur ne l'a jamais vu
    if (hasSeen === false) {
      setShowOnboarding(true);
    }
  }, [hasSeen]);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    // Marquer le guide d'immersion comme vu quand l'utilisateur commence à chercher
    if (hasSeen === false) {
      markAsSeen();
      setShowOnboarding(false);
    }

    setView("searching");
    setDisplayQuery(searchQuery);

    // Simule un délai de chargement
    setTimeout(() => {
      const results = rechercherEntreprises(searchQuery);
      setResultats(results);
      setView("results");
    }, 800);
  };

  const handleShowPricing = () => {
    setShowOnboarding(false);
    setShowJoinForm(true);
  };

  const handleSubscribe = (plan: 'discovery' | 'standard') => {
    // Marquer le guide d'immersion comme vu
    if (hasSeen === false) {
      markAsSeen();
    }

    // Rediriger vers WhatsApp avec le message approprié
    const message = plan === 'discovery'
      ? 'Bonjour, je souhaite m\'inscrire au forfait découverte de Le Mefine'
      : 'Bonjour, je souhaite m\'inscrire au forfait standard de Le Mefine';

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/24177123456?text=${encodedMessage}`, '_blank');

    setShowPricing(false);
  };

  const handleCategoryClick = (categoryId: CategorieType) => {
    // Marquer le guide d'immersion comme vu quand l'utilisateur clique sur une catégorie
    if (hasSeen === false) {
      markAsSeen();
      setShowOnboarding(false);
    }

    const cat = categories.find((c) => c.id === categoryId);
    setSearchQuery(cat?.nom || categoryId);
    setDisplayQuery(cat?.nom || categoryId);
    setView("searching");

    setTimeout(() => {
      const results = rechercherEntreprises("", categoryId);
      setResultats(results);
      setView("results");
    }, 800);
  };

  const handleBack = () => {
    setView("home");
    setSearchQuery("");
    setResultats([]);
  };

  const handleContact = (entreprise: Entreprise) => {
    setSelectedEntreprise(entreprise);
    setIsModalOpen(true);
  };

  // Vue Accueil
  if (view === "home") {
    return (
      <div className="min-h-screen gradient-hero">
        {/* Bannière Beta */}
        <div className="bg-primary text-primary-foreground py-3 px-4">
          <div className="container">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
              <span className="inline-flex items-center gap-2 bg-primary-foreground/20 text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                🚀 Version Bêta
              </span>
              <p className="text-sm sm:text-base font-medium">
                <span className="font-bold">Inscription GRATUITE jusqu'au 27 février 2025 !</span>
              </p>
            </div>
          </div>
        </div>

        <div className="container py-8 sm:py-16">
          {/* Hero Section */}
          <div className="flex flex-col items-center text-center">
            {/* Logo */}
            <div className="mb-6 animate-bounce-soft">
              <img
                src={logoMefine}
                alt="Le Mefine"
                className="w-32 h-32 sm:w-40 sm:h-40 object-contain drop-shadow-lg"
              />
            </div>

            {/* Titre animé */}
            <RotatingSlogan />

            {/* Barre de recherche */}
            <AnimatedSearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
            />

            {/* Catégories */}
            <CategoryBubbles onCategoryClick={handleCategoryClick} />

            {/* CTA Section */}
            <div className="mt-12">
              <CTASection />
            </div>

            {/* Pricing Section */}
            <div className="mt-8">
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-6 border border-border">
                <div className="flex flex-col items-center text-center">
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">
                    Nos Forfaits
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Choisissez le forfait qui vous convient
                  </p>
                  <button
                    onClick={handleShowPricing}
                    className="whatsapp-btn h-12 px-6 rounded-2xl font-display font-semibold flex items-center justify-center gap-2"
                  >
                    <span>Voir nos forfaits</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Missing Businesses Section */}
            <div className="mt-8">
              <MissingBusinessesSection />
            </div>
          </div>

          {/* Footer - ElyndraTech */}
          <div className="mt-16 flex flex-col items-center gap-3">
            <a
              href="/guide"
              className="text-sm text-primary hover:underline font-medium"
            >
              Besoin d'aide ? Lisez notre guide d'utilisation
            </a>
            <p className="text-xs text-muted-foreground">Conçu par</p>
            <img
              src={logoElyndra}
              alt="ElyndraTech"
              className="h-12 w-auto opacity-80 hover:opacity-100 transition-opacity"
            />
            <p className="text-sm font-medium text-foreground/80">ElyndraTech</p>
            <p className="text-xs text-muted-foreground">Créateur : <span className="font-semibold text-foreground/70">MIGOLET JEAN YVES</span></p>
          </div>
        </div>

        {/* Modal d'onboarding */}
        <OnboardingModal
          isOpen={showOnboarding}
          onClose={() => {
            setShowOnboarding(false);
            markAsSeen();
          }}
          onShowPricing={handleShowPricing}
        />

        {/* Popup de forfait */}
        <PricingPopup
          isOpen={showPricing}
          onClose={() => setShowPricing(false)}
          onSubscribe={handleSubscribe}
        />
      </div>
    );
  }

  // Vue Chargement
  if (view === "searching") {
    return (
      <div className="min-h-screen bg-background">
        <ResultsHeader
          count={0}
          query={displayQuery}
          onBack={handleBack}
          onShowPricing={handleShowPricing}
        />
        <div className="container py-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>

        {/* Modal d'onboarding */}
        <OnboardingModal
          isOpen={showOnboarding}
          onClose={() => {
            setShowOnboarding(false);
            markAsSeen();
          }}
          onShowPricing={handleShowPricing}
        />

        {/* Popup de forfait */}
        <PricingPopup
          isOpen={showPricing}
          onClose={() => setShowPricing(false)}
          onSubscribe={handleSubscribe}
        />
      </div>
    );
  }

  // Vue Résultats
  return (
    <div className="min-h-screen bg-background">
      <ResultsHeader
        count={resultats.length}
        query={displayQuery}
        onBack={handleBack}
        onShowPricing={handleShowPricing}
      />

      <div className="container py-6">
        {resultats.length === 0 ? (
          <EmptyState onReset={handleBack} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resultats.map((entreprise, index) => (
              <EntrepriseCard
                key={entreprise.id}
                entreprise={entreprise}
                index={index}
                onContact={handleContact}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal de contact */}
      <ContactModal
        entreprise={selectedEntreprise}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedEntreprise(null);
        }}
      />

      {/* Lien vers le guide dans la vue résultats */}
      <div className="container py-6 flex justify-center">
        <a
          href="/guide"
          className="text-sm text-primary hover:underline font-medium"
        >
          Besoin d'aide ? Lisez notre guide d'utilisation
        </a>
      </div>

      {/* Modal d'onboarding */}
      <OnboardingModal
        isOpen={showOnboarding}
        onClose={() => {
          setShowOnboarding(false);
          markAsSeen();
        }}
        onShowPricing={handleShowPricing}
      />

      {/* Popup de forfait */}
      <PricingPopup
        isOpen={showPricing}
        onClose={() => setShowPricing(false)}
        onSubscribe={handleSubscribe}
      />

      {/* Modal d'inscription */}
      <JoinFormModal
        isOpen={showJoinForm}
        onClose={() => setShowJoinForm(false)}
      />
    </div>
  );
};

export default Index;

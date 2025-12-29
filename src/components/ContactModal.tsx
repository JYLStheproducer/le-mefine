import { useState } from "react";
import { X, MessageCircle, Sparkles } from "lucide-react";
import { Entreprise, categories, genererMessageWhatsApp, ouvrirWhatsApp } from "@/lib/data";

interface ContactModalProps {
  entreprise: Entreprise | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ entreprise, isOpen, onClose }: ContactModalProps) {
  const [besoin, setBesoin] = useState("");

  if (!isOpen || !entreprise) return null;

  const categorie = categories.find((c) => c.id === entreprise.categorie);

  const handleEnvoyer = () => {
    if (!besoin.trim()) return;

    const message = genererMessageWhatsApp({
      nomEntreprise: entreprise.nom,
      categorie: categorie?.nom || entreprise.categorie,
      besoinUtilisateur: besoin.trim(),
    });

    ouvrirWhatsApp(entreprise.telephone, message);
    setBesoin("");
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div
        className="relative w-full max-w-md glass-modal rounded-3xl p-8 shadow-2xl animate-scale-in border border-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary">Le Mefine</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Contactez {entreprise.nom}
          </h2>
        </div>

        {/* Instructions */}
        <p className="text-center text-muted-foreground mb-6">
          Pour mieux vous servir, précisez votre besoin :
        </p>

        {/* Textarea */}
        <textarea
          value={besoin}
          onChange={(e) => setBesoin(e.target.value)}
          placeholder={categorie?.placeholder || "Décrivez votre besoin..."}
          className="w-full min-h-[120px] p-4 rounded-2xl bg-muted/50 border-2 border-border focus:border-primary focus:outline-none font-body text-foreground placeholder:text-muted-foreground/60 resize-none transition-colors"
        />

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 h-12 rounded-2xl border-2 border-border font-display font-semibold text-muted-foreground hover:bg-muted transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleEnvoyer}
            disabled={!besoin.trim()}
            className="flex-1 h-12 whatsapp-btn rounded-2xl font-display font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <MessageCircle className="h-5 w-5" />
            Envoyer
          </button>
        </div>
      </div>
    </div>
  );
}

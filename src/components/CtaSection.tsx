import { useState } from "react";
import { BadgeDollarSign, Sparkles } from "lucide-react";
import { JoinFormModal } from "./JoinFormModal";

interface CTASectionProps {
  className?: string;
}

export const CTASection = ({ className = '' }: CTASectionProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={`bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-6 border border-border ${className}`}>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h3 className="font-display font-bold text-lg text-foreground mb-2">
            Rejoignez Le Mefine !
          </h3>
          <p className="text-muted-foreground mb-3">
            augmentez votre visibilité et créez ensemble cette référence gabonaise
          </p>
          <p className="text-sm text-muted-foreground italic">
            2 mois gratuits jusqu'au 27 février 2025
          </p>
        </div>

        <div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="whatsapp-btn h-12 px-6 rounded-2xl font-display font-semibold flex items-center justify-center gap-2"
          >
            <BadgeDollarSign className="h-5 w-5" />
            <span>Rejoindre Le Mefine</span>
          </button>
        </div>
      </div>

      {/* Modal d'inscription */}
      <JoinFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
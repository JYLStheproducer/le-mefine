import { useState } from "react";
import { Users, MapPin, Building } from "lucide-react";
import { JoinFormModal } from "./JoinFormModal";

interface MissingBusinessesSectionProps {
  className?: string;
}

export const MissingBusinessesSection = ({ className = '' }: MissingBusinessesSectionProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className={`bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-6 border border-amber-200 ${className}`}>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
            <MapPin className="h-6 w-6 text-amber-700" />
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h3 className="font-display font-bold text-foreground mb-1">
            INFOS
          </h3>
          <p className="text-sm text-amber-700">
            Le MEFINE manque encore de parties. Le MEFINE fait appel aux entrepreneurs gabonais et les entreprises locales.
            <span className="font-semibold"> Rejoignez-nous et complétons le mefine afin de créer cette référence gabonaise !</span>
          </p>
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
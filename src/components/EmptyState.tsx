import { Search, Users, Building } from "lucide-react";
import { useState } from "react";
import { JoinFormModal } from "./JoinFormModal";

interface EmptyStateProps {
  onReset: () => void;
}

export function EmptyState({ onReset }: EmptyStateProps) {
  const [showJoinForm, setShowJoinForm] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
        <Search className="h-10 w-10 text-muted-foreground" />
      </div>
      <h3 className="font-display text-xl font-bold text-foreground mb-2">
        Aucune part disponible... 🧁
      </h3>
      <p className="text-muted-foreground max-w-sm mb-6">
        Nous n'avons pas trouvé d'entreprise correspondant à votre recherche. Essayez avec d'autres mots-clés !
      </p>

      {/* Message encourageant pour les entrepreneurs */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5 border border-amber-200 max-w-md mb-6">
        <div className="flex items-start gap-3">
          <div className="bg-amber-100 p-2 rounded-xl flex-shrink-0">
            <Users className="h-5 w-5 text-amber-700" />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-amber-800 mb-1">Vous êtes un jeune entrepreneur ?</h4>
            <p className="text-sm text-amber-700">
              Votre entreprise n'apparaît pas dans les résultats ? Rejoignez Le Mefine pour être visible auprès de nos utilisateurs !
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onReset}
          className="px-6 h-12 bg-muted text-foreground font-display font-semibold rounded-full hover:bg-muted/80 transition-colors"
        >
          Nouvelle recherche
        </button>
        <button
          onClick={() => setShowJoinForm(true)}
          className="px-6 h-12 bg-primary text-primary-foreground font-display font-semibold rounded-full hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Building className="h-4 w-4" />
          Rejoindre Le Mefine
        </button>
      </div>

      {/* Modal d'inscription */}
      <JoinFormModal
        isOpen={showJoinForm}
        onClose={() => setShowJoinForm(false)}
      />
    </div>
  );
}

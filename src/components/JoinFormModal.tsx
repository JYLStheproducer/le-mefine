import { useState } from "react";
import { X, Building, MapPin, Briefcase, FileText, CheckCircle } from "lucide-react";

interface JoinFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  nomEntreprise: string;
  forfaitChoisi: 'discovery' | 'standard' | '';
  lieu: string;
  adresse: string;
  explication: string;
}

export function JoinFormModal({ isOpen, onClose }: JoinFormModalProps) {
  const [formData, setFormData] = useState<FormData>({
    nomEntreprise: '',
    forfaitChoisi: '',
    lieu: '',
    adresse: '',
    explication: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nomEntreprise || !formData.forfaitChoisi || !formData.lieu || !formData.adresse || !formData.explication) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Generate WhatsApp message with the form data
    const forfaitLabel = formData.forfaitChoisi === 'discovery' ? 'Découverte' : 'Standard';
    const message = `🚀 *Demande d'inscription à Le Mefine* 🧁\n\n` +
      `*Nom de l'entreprise* : ${formData.nomEntreprise}\n` +
      `*Forfait choisi* : ${forfaitLabel}\n` +
      `*Lieu* : ${formData.lieu}\n` +
      `*Adresse* : ${formData.adresse}\n` +
      `*Petite explication* : ${formData.explication}\n\n` +
      `Merci pour votre intérêt pour Le Mefine ! Nous reviendrons vers vous rapidement.`;
    
    // Encode the message and open WhatsApp
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/24177123456?text=${encodedMessage}`, '_blank');
    
    // Reset form and close modal
    setFormData({
      nomEntreprise: '',
      forfaitChoisi: '',
      lieu: '',
      adresse: '',
      explication: ''
    });
    
    setIsSubmitting(false);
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
        className="relative w-full max-w-md glass-modal rounded-3xl p-6 shadow-2xl animate-scale-in border border-border"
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
            <CheckCircle className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary">Rejoindre Le Mefine</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Formulaire d'inscription
          </h2>
          <p className="text-sm text-muted-foreground mt-2">
            Remplissez le formulaire ci-dessous pour rejoindre Le Mefine
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nom de l'entreprise */}
          <div>
            <label htmlFor="nomEntreprise" className="block text-sm font-medium text-foreground mb-1 flex items-center gap-1">
              <Building className="h-4 w-4" />
              Nom de l'entreprise *
            </label>
            <input
              type="text"
              id="nomEntreprise"
              name="nomEntreprise"
              value={formData.nomEntreprise}
              onChange={handleChange}
              placeholder="Ex: Garage Central"
              className="w-full p-3 rounded-2xl bg-muted/50 border-2 border-border focus:border-primary focus:outline-none font-body text-foreground placeholder:text-muted-foreground/60 transition-colors"
              required
            />
          </div>

          {/* Forfait choisi */}
          <div>
            <label htmlFor="forfaitChoisi" className="block text-sm font-medium text-foreground mb-1 flex items-center gap-1">
              <Briefcase className="h-4 w-4" />
              Forfait choisi *
            </label>
            <select
              id="forfaitChoisi"
              name="forfaitChoisi"
              value={formData.forfaitChoisi}
              onChange={handleChange}
              className="w-full p-3 rounded-2xl bg-muted/50 border-2 border-border focus:border-primary focus:outline-none font-body text-foreground placeholder:text-muted-foreground/60 transition-colors"
              required
            >
              <option value="">Sélectionnez un forfait</option>
              <option value="discovery">Forfait Découverte (Gratuit)</option>
              <option value="standard">Forfait Standard (Gratuit jusqu'au 27 février 2025)</option>
            </select>
          </div>

          {/* Lieu */}
          <div>
            <label htmlFor="lieu" className="block text-sm font-medium text-foreground mb-1 flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              Lieu *
            </label>
            <input
              type="text"
              id="lieu"
              name="lieu"
              value={formData.lieu}
              onChange={handleChange}
              placeholder="Ex: Libreville, Port-Gentil..."
              className="w-full p-3 rounded-2xl bg-muted/50 border-2 border-border focus:border-primary focus:outline-none font-body text-foreground placeholder:text-muted-foreground/60 transition-colors"
              required
            />
          </div>

          {/* Adresse */}
          <div>
            <label htmlFor="adresse" className="block text-sm font-medium text-foreground mb-1 flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              Adresse *
            </label>
            <input
              type="text"
              id="adresse"
              name="adresse"
              value={formData.adresse}
              onChange={handleChange}
              placeholder="Ex: Boulevard Triomphal, PK10..."
              className="w-full p-3 rounded-2xl bg-muted/50 border-2 border-border focus:border-primary focus:outline-none font-body text-foreground placeholder:text-muted-foreground/60 transition-colors"
              required
            />
          </div>

          {/* Explication */}
          <div>
            <label htmlFor="explication" className="block text-sm font-medium text-foreground mb-1 flex items-center gap-1">
              <FileText className="h-4 w-4" />
              Petite explication *
            </label>
            <textarea
              id="explication"
              name="explication"
              value={formData.explication}
              onChange={handleChange}
              placeholder="Décrivez brièvement votre entreprise et les services que vous proposez..."
              rows={3}
              className="w-full p-3 rounded-2xl bg-muted/50 border-2 border-border focus:border-primary focus:outline-none font-body text-foreground placeholder:text-muted-foreground/60 resize-none transition-colors"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-12 rounded-2xl border-2 border-border font-display font-semibold text-muted-foreground hover:bg-muted transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 h-12 whatsapp-btn rounded-2xl font-display font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                  Envoi...
                </>
              ) : (
                <>
                  <CheckCircle className="h-5 w-5" />
                  Valider sur WhatsApp
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
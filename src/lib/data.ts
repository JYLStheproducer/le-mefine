// Types pour Le Mefine
export interface Entreprise {
  id: string;
  nom: string;
  categorie: CategorieType;
  telephone: string;
  adresse: string;
  distance: number; // en mètres depuis Libreville centre
  horaires: {
    ouverture: string;
    fermeture: string;
  };
  estOuvert: boolean;
  estPremium: boolean;
  image?: string;
}

export type CategorieType =
  | "manger"
  | "voiture"
  | "maison"
  | "beaute"
  | "tech"
  | "education"
  | "ecole"
  | "taxi"
  | "garage"
  | "gar"
  | "aeroport"
  | "studio"
  | "beatmaker"
  | "video"
  | "photo"
  | "juriste"
  | "influenceur";

export interface Categorie {
  id: CategorieType;
  nom: string;
  emoji: string;
  placeholder: string;
  couleur: string;
}

export const categories: Categorie[] = [
  {
    id: "manger",
    nom: "Manger",
    emoji: "🍔",
    placeholder: "Ex: Pizza margherita x2, livraison...",
    couleur: "bg-orange-100 text-orange-700"
  },
  {
    id: "voiture",
    nom: "Voiture",
    emoji: "🚗",
    placeholder: "Ex: Réparation freins, vidange...",
    couleur: "bg-blue-100 text-blue-700"
  },
  {
    id: "maison",
    nom: "Maison",
    emoji: "🏠",
    placeholder: "Ex: Plomberie, électricité, ménage...",
    couleur: "bg-green-100 text-green-700"
  },
  {
    id: "beaute",
    nom: "Beauté",
    emoji: "💅",
    placeholder: "Ex: Coupe + coloration, RDV samedi...",
    couleur: "bg-pink-100 text-pink-700"
  },
  {
    id: "tech",
    nom: "Tech",
    emoji: "📱",
    placeholder: "Ex: Réparation écran iPhone, dépannage PC...",
    couleur: "bg-purple-100 text-purple-700"
  },
  {
    id: "education",
    nom: "Formation",
    emoji: "🎓",
    placeholder: "Ex: Cours de maths, anglais, préparation exam...",
    couleur: "bg-yellow-100 text-yellow-700"
  },
  {
    id: "ecole",
    nom: "École",
    emoji: "🏫",
    placeholder: "Ex: Inscription, cours, examens...",
    couleur: "bg-blue-100 text-blue-700"
  },
  {
    id: "taxi",
    nom: "Taxi",
    emoji: "🚕",
    placeholder: "Ex: Course, réservation, tarifs...",
    couleur: "bg-yellow-100 text-yellow-700"
  },
  {
    id: "garage",
    nom: "Garage",
    emoji: "🔧",
    placeholder: "Ex: Réparation, entretien, mécanique...",
    couleur: "bg-gray-100 text-gray-700"
  },
  {
    id: "gar",
    nom: "GAR",
    emoji: "⛽",
    placeholder: "Ex: Carburant, station service...",
    couleur: "bg-red-100 text-red-700"
  },
  {
    id: "aeroport",
    nom: "Aéroport",
    emoji: "✈️",
    placeholder: "Ex: Vol, transport, navette...",
    couleur: "bg-indigo-100 text-indigo-700"
  },
  {
    id: "studio",
    nom: "Studio d'enregistrement",
    emoji: "🎙️",
    placeholder: "Ex: Session, enregistrement, mixage...",
    couleur: "bg-purple-100 text-purple-700"
  },
  {
    id: "beatmaker",
    nom: "Beatmaker",
    emoji: "🎹",
    placeholder: "Ex: Beat, production, musique...",
    couleur: "bg-pink-100 text-pink-700"
  },
  {
    id: "video",
    nom: "Vidéaste",
    emoji: "🎥",
    placeholder: "Ex: Vidéo, tournage, montage...",
    couleur: "bg-red-100 text-red-700"
  },
  {
    id: "photo",
    nom: "Photographe",
    emoji: "📸",
    placeholder: "Ex: Photos, séance, événement...",
    couleur: "bg-teal-100 text-teal-700"
  },
  {
    id: "juriste",
    nom: "Juriste",
    emoji: "⚖️",
    placeholder: "Ex: Consultation, contrat, procédure...",
    couleur: "bg-blue-100 text-blue-700"
  },
  {
    id: "influenceur",
    nom: "Influenceur",
    emoji: "📱",
    placeholder: "Ex: Collaboration, publicité, contenu...",
    couleur: "bg-indigo-100 text-indigo-700"
  },
];

// Données mock pour la démo
export const entreprisesMock: Entreprise[] = [
  {
    id: "1",
    nom: "Garage Central",
    categorie: "voiture",
    telephone: "24177123456",
    adresse: "Boulevard Triomphal, Libreville",
    distance: 500,
    horaires: { ouverture: "08:00", fermeture: "18:00" },
    estOuvert: true,
    estPremium: true,
  },
  {
    id: "2",
    nom: "Pizza Délice",
    categorie: "manger",
    telephone: "24177234567",
    adresse: "Quartier Louis, Libreville",
    distance: 1200,
    horaires: { ouverture: "11:00", fermeture: "23:00" },
    estOuvert: true,
    estPremium: false,
  },
  {
    id: "3",
    nom: "Salon Élégance",
    categorie: "beaute",
    telephone: "24177345678",
    adresse: "Centre-ville, Libreville",
    distance: 300,
    horaires: { ouverture: "09:00", fermeture: "19:00" },
    estOuvert: true,
    estPremium: true,
  },
  {
    id: "4",
    nom: "TechFix Pro",
    categorie: "tech",
    telephone: "24177456789",
    adresse: "Akanda, Libreville",
    distance: 2500,
    horaires: { ouverture: "09:00", fermeture: "17:00" },
    estOuvert: false,
    estPremium: false,
  },
  {
    id: "5",
    nom: "Chez Mama Rosa",
    categorie: "manger",
    telephone: "24177567890",
    adresse: "Glass, Libreville",
    distance: 800,
    horaires: { ouverture: "07:00", fermeture: "22:00" },
    estOuvert: true,
    estPremium: true,
  },
  {
    id: "6",
    nom: "Auto Express",
    categorie: "voiture",
    telephone: "24177678901",
    adresse: "PK5, Libreville",
    distance: 3000,
    horaires: { ouverture: "07:30", fermeture: "18:30" },
    estOuvert: true,
    estPremium: false,
  },
  {
    id: "7",
    nom: "Plomberie Gabon",
    categorie: "maison",
    telephone: "24177789012",
    adresse: "Nzeng-Ayong, Libreville",
    distance: 4000,
    horaires: { ouverture: "08:00", fermeture: "17:00" },
    estOuvert: true,
    estPremium: false,
  },
  {
    id: "8",
    nom: "Académie Réussite",
    categorie: "education",
    telephone: "24177890123",
    adresse: "Montagne Sainte, Libreville",
    distance: 1500,
    horaires: { ouverture: "08:00", fermeture: "18:00" },
    estOuvert: true,
    estPremium: true,
  },
];

// Fonction de recherche
export function rechercherEntreprises(
  query: string, 
  categorieFilter?: CategorieType
): Entreprise[] {
  const queryLower = query.toLowerCase().trim();
  
  let resultats = entreprisesMock.filter((e) => {
    const matchNom = e.nom.toLowerCase().includes(queryLower);
    const matchCategorie = e.categorie.toLowerCase().includes(queryLower);
    const matchAdresse = e.adresse.toLowerCase().includes(queryLower);
    
    const matchQuery = queryLower === "" || matchNom || matchCategorie || matchAdresse;
    const matchFilter = !categorieFilter || e.categorie === categorieFilter;
    
    return matchQuery && matchFilter;
  });

  // Tri : premium d'abord, puis par distance
  resultats.sort((a, b) => {
    if (a.estPremium !== b.estPremium) {
      return a.estPremium ? -1 : 1;
    }
    return a.distance - b.distance;
  });

  return resultats;
}

// Formater la distance
export function formaterDistance(metres: number): string {
  if (metres < 1000) {
    return `${metres}m`;
  }
  return `${(metres / 1000).toFixed(1)}km`;
}

// Générateur de message WhatsApp
export interface MessageParams {
  nomEntreprise: string;
  categorie: string;
  besoinUtilisateur: string;
}

export function genererMessageWhatsApp(params: MessageParams): string {
  const message = `Bonjour ${params.nomEntreprise} 👋

Je vous contacte via *Le Mefine* 🧁

📋 *Service demandé* : ${params.categorie}
💬 *Détails* : ${params.besoinUtilisateur}

Pouvez-vous me confirmer votre disponibilité et m'envoyer votre localisation exacte ?

Merci ! 😊`;

  return message;
}

export function ouvrirWhatsApp(numero: string, message: string): void {
  const messageEncode = encodeURIComponent(message);
  const url = `https://wa.me/${numero}?text=${messageEncode}`;
  window.open(url, '_blank');
}

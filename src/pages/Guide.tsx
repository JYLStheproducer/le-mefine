import { BookOpen, Search, MessageCircle, MapPin, Clock, UtensilsCrossed, Car, Home, Sparkles, Smartphone, GraduationCap } from "lucide-react";

const Guide = () => {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="M12 19l-7-7 7-7" />
              </svg>
              Retour
            </button>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Guide d'utilisation de <span className="text-primary">Le Mefine</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Votre annuaire gourmand à Libreville - Comment tout utiliser
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-10">
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-card border border-border">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-xl">
                    🧁
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground mb-2">Bienvenue sur Le Mefine !</h2>
                  <p className="text-muted-foreground">
                    "Le Mefine" est votre annuaire gourmand à Libreville, conçu pour vous aider à trouver facilement
                    les meilleurs services locaux. Le nom "Mefine" signifie "ne t'inquiète pas" en argot gabonais -
                    nous nous occupons de tout pour vous !
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Search Section */}
          <section className="mb-10">
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-card border border-border">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <Search className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground mb-2">1. Recherche par mot-clé</h2>
                  <ul className="text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Utilisez la barre de recherche en haut de la page d'accueil</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Tapez ce que vous cherchez (par exemple "pizza", "garage", "coiffeur")</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Cliquez sur le bouton "Rechercher" ou appuyez sur Entrée</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Les résultats apparaîtront avec les entreprises les plus pertinentes</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Categories Section */}
          <section className="mb-10">
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-card border border-border">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-2xl">
                  <MapPin className="h-8 w-8 text-orange-700" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground mb-2">2. Navigation par catégories</h2>
                  <ul className="text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Si vous ne savez pas exactement ce que vous cherchez, explorez par catégories</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Cliquez sur l'une des bulles de catégories :</span>
                    </li>
                    <li className="ml-4 mt-2 space-y-1">
                      <div className="flex items-center gap-2">
                        <UtensilsCrossed className="h-6 w-6 text-foreground" />
                        <span>Manger (restaurants, plats à emporter)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Car className="h-6 w-6 text-foreground" />
                        <span>Voiture (garages, réparations automobiles)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Home className="h-6 w-6 text-foreground" />
                        <span>Maison (plomberie, électricité, ménage)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-6 w-6 text-foreground" />
                        <span>Beauté (salons de coiffure, esthétique)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-6 w-6 text-foreground" />
                        <span>Tech (réparation d'appareils électroniques)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-6 w-6 text-foreground" />
                        <span>Formation (cours, écoles, centres de formation)</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 mt-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Chaque catégorie vous montrera toutes les entreprises correspondantes</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Business Cards Section */}
          <section className="mb-10">
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-card border border-border">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground mb-2">3. Comprendre les cartes d'entreprise</h2>
                  <p className="text-muted-foreground mb-3">
                    Chaque résultat affiche plusieurs informations importantes :
                  </p>
                  <ul className="text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong>Nom de l'entreprise</strong> : Le nom du service ou commerce</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong>Badge Premium</strong> : Indique les partenaires premium (affichés en premier)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong>Distance</strong> : À quelle distance se trouve l'entreprise (en mètres ou kilomètres)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong>Adresse</strong> : Emplacement de l'entreprise</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong>Statut d'ouverture</strong> :</span>
                      <ul className="ml-4 mt-1 space-y-1">
                        <li className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-accent" />
                          <span>"Ouvert maintenant" : L'entreprise est actuellement ouverte</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-destructive" />
                          <span>"Fermé" : L'entreprise est fermée, avec l'heure d'ouverture indiquée</span>
                        </li>
                      </ul>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong>Catégorie</strong> : Le type de service offert avec les icônes suivantes :</span>
                      <ul className="ml-4 mt-2 space-y-1">
                        <li className="flex items-center gap-2">
                          <UtensilsCrossed className="h-5 w-5 text-foreground" />
                          <span>Manger</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Car className="h-5 w-5 text-foreground" />
                          <span>Voiture</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Home className="h-5 w-5 text-foreground" />
                          <span>Maison</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-foreground" />
                          <span>Beauté</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Smartphone className="h-5 w-5 text-foreground" />
                          <span>Tech</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <GraduationCap className="h-5 w-5 text-foreground" />
                          <span>Formation</span>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="mb-10">
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-card border border-border">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <MessageCircle className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground mb-2">4. Contacter une entreprise</h2>
                  <ul className="text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Cliquez sur le bouton "Contacter sur WhatsApp" sur la carte d'une entreprise</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Un formulaire s'ouvrira pour décrire votre besoin</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Le message inclura automatiquement le nom de l'entreprise et la catégorie de service</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Saisissez les détails de votre demande dans la zone de texte</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Cliquez sur "Envoyer" pour ouvrir WhatsApp avec un message pré-rempli</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Envoyez le message directement depuis WhatsApp</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Tips Section */}
          <section className="mb-10">
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-card border border-border">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-2xl">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground mb-2">5. Astuce pour une meilleure expérience</h2>
                  <ul className="text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Utilisez des termes précis dans votre recherche pour des résultats plus pertinents</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Consultez les entreprises premium en priorité pour des services de qualité</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Vérifiez toujours les horaires d'ouverture avant de vous déplacer</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>Profitez de la géolocalisation pour trouver les services les plus proches de vous</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Forfaits Section */}
          <section className="mb-10">
            <div className="bg-card rounded-3xl p-4 sm:p-6 shadow-card border border-border">
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-2xl">
                  <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center text-primary-foreground text-sm">
                    💰
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-display font-bold text-foreground mb-2">Nos Forfaits</h2>
                  <p className="text-sm text-muted-foreground mb-3">
                    Découvrez les différentes options pour rejoindre Le Mefine :
                  </p>

                  <div className="space-y-3">
                    <div className="border-l-2 border-primary pl-3 py-1">
                      <h3 className="font-display font-bold text-foreground text-sm">Forfait Découverte</h3>
                      <p className="text-xs text-muted-foreground">Gratuit jusqu'au 27 février 2025</p>
                      <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                        <li className="flex items-start gap-1">
                          <span className="text-primary font-bold">•</span>
                          <span>Pour les jeunes entrepreneurs</span>
                        </li>
                        <li className="flex items-start gap-1">
                          <span className="text-primary font-bold">•</span>
                          <span>Visibilité sur Le Mefine</span>
                        </li>
                        <li className="flex items-start gap-1">
                          <span className="text-primary font-bold">•</span>
                          <span>Contact direct via WhatsApp</span>
                        </li>
                      </ul>
                    </div>

                    <div className="border-l-2 border-muted-foreground pl-3 py-1">
                      <h3 className="font-display font-bold text-foreground text-sm">Forfait Standard</h3>
                      <p className="text-xs text-muted-foreground">Gratuit jusqu'au 27 février 2025</p>
                      <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                        <li className="flex items-start gap-1">
                          <span className="text-primary font-bold">•</span>
                          <span>Pour les grandes entreprises</span>
                        </li>
                        <li className="flex items-start gap-1">
                          <span className="text-primary font-bold">•</span>
                          <span>Visibilité premium sur Le Mefine</span>
                        </li>
                        <li className="flex items-start gap-1">
                          <span className="text-primary font-bold">•</span>
                          <span>Contact direct via WhatsApp</span>
                        </li>
                        <li className="flex items-start gap-1">
                          <span className="text-primary font-bold">•</span>
                          <span>Statistiques d'utilisation</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-3 p-2 bg-primary/5 rounded-xl border border-primary/10">
                    <p className="text-xs text-primary font-medium">
                      <span className="font-bold">Important :</span> Offre valable jusqu'au 27 février 2025
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <section>
            <div className="bg-muted rounded-3xl p-6 sm:p-8">
              <h2 className="text-xl font-display font-bold text-foreground mb-2">Besoin d'aide ?</h2>
              <p className="text-muted-foreground mb-4">
                Si vous rencontrez des difficultés, n'hésitez pas à nous contacter via le formulaire de contact sur le site.
              </p>
              <p className="text-lg font-display font-bold text-foreground">
                "BB ne t'inquiète pas c'est le Mefine !!!"
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Guide;
const labels = {
  "Certificat Microsoft SC-200 de Duplex Arsene Djine Dissi": "Microsoft SC-200 certificate awarded to Duplex Arsene Djine Dissi",
  "Obtenue le 24 avril 2026 · Expire le 24 avril 2027": "Earned April 24, 2026 · Expires April 24, 2027",
  "Études de cas": "Case studies",
  "Réalisations": "Case studies",
  "Projets": "Projects",
  "Outils": "Tools",
  "Parcours": "Experience",
  "Projets GitHub": "GitHub projects",
  "Mes outils au quotidien": "Tools I use",
  "Parcours professionnel": "Professional experience",
  "Compétences techniques": "Technical skills",
  "Formation et certification": "Education and certification",
  "Explorer mes réalisations ↓": "Explore my work ↓",
  "Contexte": "Context",
  "Rôle": "Role",
  "Démarche": "Approach",
  "Page introuvable": "Page not found",
  "Cette adresse ne correspond à aucune page du portfolio.": "This portfolio page could not be found.",
  "Retour à l’accueil": "Back to home",
  "Aller au contenu": "Skip to content",
  "Navigation principale": "Main navigation",
  "Navigation du pied de page": "Footer navigation",
  "Projet personnel sur GitHub · Entrepôt de données CRM et ERP": "Personal GitHub project · CRM and ERP data warehouse",
  "Mettre l’animation en pause": "Pause animation",
  "Reprendre l’animation": "Resume animation"
};
export function label(text) {
  return document.documentElement.lang.startsWith("en") ? labels[text] || text : text;
}

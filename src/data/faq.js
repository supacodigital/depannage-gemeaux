import { business, lannion, listeVilles } from "./site";
import { forfait, horsForfait, ouverturesPorte } from "./tarifs";

const [jour, nuit] = forfait.rows.map((row) => row.prices);

// Questions fréquentes de la page Serrurerie.
// Les réponses sont aussi publiées en JSON-LD (FAQPage) : elles doivent rester factuelles et autonomes,
// car les moteurs IA les citent souvent telles quelles.
export const faq = [
  {
    question: "Quels sont les services de dépannage proposés ?",
    answer:
      "Nous intervenons pour tous les dépannages d'urgence en serrurerie : porte claquée ou bloquée, serrure endommagée, clé cassée, sécurisation après effraction. Nos services incluent également la réparation et l'installation de serrures et de cylindres, ainsi que le renforcement des accès. Disponible 24h/24 et 7j/7.",
  },
  {
    question: `Combien coûte un serrurier à ${business.sectors.main.join(" ou à ")} ?`,
    answer: `Le forfait dépannage est le même dans toute notre zone : du lundi au vendredi, ${jour.ouvres} € entre 9h et 19h et ${nuit.ouvres} € entre 19h et 9h ; le week-end et les jours fériés, ${jour.autres} € en journée et ${nuit.autres} € la nuit. L'ouverture de la porte s'y ajoute, de ${ouverturesPorte.min} € à ${ouverturesPorte.max} € selon la porte, ainsi que les pièces à remplacer. Chaque heure de main-d'œuvre supplémentaire est facturée ${horsForfait.mainOeuvreHeure} €. Le prix vous est annoncé au téléphone, avant le déplacement.`,
  },
  {
    question: "Que faire si je suis bloqué dehors à Lannion en pleine nuit ?",
    answer: `Appelez le ${business.phone.display} : nous répondons 24h/24 et 7j/7. Dites-nous si la porte est claquée ou fermée à clé, et quel type de serrure elle a si vous le savez. Nous vous annonçons le prix avant de partir. Le tarif de nuit s'applique dès que l'appel ou l'intervention a lieu entre 19h et 9h.`,
  },
  {
    question: "Intervenez-vous dans les communes autour de Lannion ?",
    answer: `Oui, notamment à ${listeVilles(lannion.communes)}. Ces communes sont dans la zone du forfait : le prix y est le même qu'à Lannion, sans frais de kilomètres.`,
  },
  {
    question: "Quels sont vos secteurs d'intervention ?",
    answer: `Nous intervenons principalement à Lannion, où se trouve notre siège, et à Guingamp. Nous couvrons aussi ${business.sectors.secondary.join(", ")} et leurs alentours. Le forfait dépannage s'applique au nord-ouest du département, de la côte jusqu'à la N164, Saint-Brieuc inclus. Au-delà, le déplacement est facturé au kilomètre.`,
  },
  {
    question: "Comment prévenir les problèmes de serrurerie ?",
    answer:
      "Faites vérifier régulièrement vos serrures par un professionnel. Remplacez les serrures endommagées dès les premiers signes d'usure et gardez toujours un double de clé en sécurité. L'installation de serrures haute sécurité peut également prévenir les intrusions.",
  },
];

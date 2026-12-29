import Link from "next/link";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { business, lannion } from "@/data/site";
import { forfait, formatPrix, ouverturesPorte } from "@/data/tarifs";
import CallButton from "@/components/ui/CallButton";
import Icon from "@/components/ui/Icon";
import SectionHead from "@/components/ui/SectionHead";
import styles from "./Lannion.module.css";

// Section « Lannion » de la page Serrurerie : c'est elle que Google doit associer à « serrurier lannion ».
// L'accueil, « Qui sommes-nous ? » et le footer y renvoient par l'ancre #lannion.
// Rien n'est promis sur le délai d'arrivée : Jérémy ne l'a pas encore communiqué.
export default function Lannion() {
  // Les quatre prix du forfait, dans l'ordre de la page Tarifs.
  const prix = forfait.rows.flatMap((row) =>
    forfait.columns.map((col) => ({
      id: `${row.id}-${col.id}`,
      valeur: formatPrix(row.prices[col.id]),
      label: `${col.sub}, ${row.label}`,
    })),
  );

  return (
    <section id="lannion" className={styles.section} aria-labelledby="lannion-title">
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.text}>
            <SectionHead
              id="lannion-title"
              eyebrow="Lannion et alentours"
              title="Votre serrurier est installé à Lannion"
              tone="dark"
            />
            <div className={styles.prose}>
              <p>
                Porte claquée, clés perdues, serrure forcée : quand vous appelez, c&apos;est Jérémy qui décroche, et
                c&apos;est lui qui vient. {business.name} est installé au {business.address.street}, à Lannion.
              </p>
              <p>
                Il se déplace dans toute la ville, de Servel à Buhulien et de Brélévenez à Loguivy, ainsi que dans les
                communes voisines. Le forfait y est le même qu&apos;à Lannion, sans frais de kilomètres.
              </p>
            </div>
          </div>

          <div className={styles.lieux}>
            <p className={styles.sign} aria-hidden="true">
              Lannion
            </p>
            <ul className={styles.communes} aria-label="Communes voisines de Lannion">
              {lannion.communes.map((commune) => (
                <li key={commune}>{commune}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.forfait}>
          <h3 className={styles.forfaitTitle}>Le forfait dépannage à Lannion</h3>
          <dl className={styles.prix}>
            {prix.map((p) => (
              <div key={p.id}>
                <dt>{p.valeur}</dt>
                <dd>{p.label}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>
            L&apos;ouverture de la porte s&apos;y ajoute, de {formatPrix(ouverturesPorte.min)} à{" "}
            {formatPrix(ouverturesPorte.max)} selon la porte, ainsi que les pièces à remplacer. Jérémy vous annonce le
            prix au téléphone, avant de partir.
          </p>
          <div className={styles.actions}>
            <CallButton stretch />
            <Link href="/tarifs" className={styles.link}>
              Voir tous les tarifs
              <Icon icon={faArrowRight} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

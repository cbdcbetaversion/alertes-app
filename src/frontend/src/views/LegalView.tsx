import { Button } from "@/components/ui/button";
import { ArrowLeft, Scale } from "lucide-react";
import { motion } from "motion/react";

interface LegalViewProps {
  onBack: () => void;
}

export default function LegalView({ onBack }: LegalViewProps) {
  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "Sora, sans-serif" }}
    >
      <header className="sticky top-0 z-40 backdrop-blur-sm border-b border-border/40 bg-background/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="hover:text-alert-red hover:bg-alert-red/10 transition-colors"
            data-ocid="legal.back.button"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Retour
          </Button>
          <span className="text-sm font-semibold text-muted-foreground">
            Mentions légales & CGV
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Scale
              className="w-7 h-7"
              style={{ color: "oklch(var(--alert-red))" }}
            />
            <h1 className="text-2xl sm:text-3xl font-black">
              Mentions Légales & Conditions Générales de Vente
            </h1>
          </div>

          <div className="space-y-8 text-sm leading-relaxed">
            <section data-ocid="legal.editor.section">
              <h2
                className="text-lg font-bold mb-3 pb-2 border-b border-border/40"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                1. Éditeur du service
              </h2>
              <div className="space-y-1 text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">
                    Application :
                  </span>{" "}
                  Betasecurity.app — Produit numérique édité par Digital Agency
                </p>
                <p>
                  <span className="font-semibold text-foreground">
                    Siège social :
                  </span>{" "}
                  Digital Agency, Évian-les-Bains, 74500, France
                </p>
                <p>
                  <span className="font-semibold text-foreground">Pays :</span>{" "}
                  France
                </p>
                <p>
                  <span className="font-semibold text-foreground">
                    Contact :
                  </span>{" "}
                  Via le bouton WhatsApp disponible sur la plateforme
                </p>
              </div>
            </section>

            <section data-ocid="legal.product.section">
              <h2
                className="text-lg font-bold mb-3 pb-2 border-b border-border/40"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                2. Nature du produit
              </h2>
              <p className="text-muted-foreground">
                Alertes.App est un{" "}
                <strong className="text-foreground">produit numérique</strong>{" "}
                (service web, application mobile installable). Conforme à la
                législation française relative aux produits numériques et aux
                droits des consommateurs (directive européenne 2019/770
                transposée en droit français).
              </p>
              <div
                className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 text-xs font-medium"
                style={{ color: "oklch(0.65 0.15 250)" }}
              >
                🇫🇷 Label numérique français — Développé et hébergé selon les
                standards du numérique français
              </div>
            </section>

            <section data-ocid="legal.retractation.section">
              <h2
                className="text-lg font-bold mb-3 pb-2 border-b border-border/40"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                3. Droit de rétractation
              </h2>
              <p className="text-muted-foreground">
                Conformément à l'
                <strong className="text-foreground">
                  article L221-28 du Code de la consommation
                </strong>
                , le droit de rétractation ne s'applique pas aux contenus
                numériques fournis sur support immatériel dont l'exécution a
                commencé avec l'accord exprès du consommateur.
              </p>
              <p className="text-muted-foreground mt-2">
                L'accès au service débutant immédiatement après souscription,
                aucun remboursement ne peut être accordé.
              </p>
            </section>

            <section data-ocid="legal.subscription.section">
              <h2
                className="text-lg font-bold mb-3 pb-2 border-b border-border/40"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                4. Abonnement et facturation
              </h2>
              <ul className="space-y-1 text-muted-foreground list-none">
                <li>• Facturation annuelle — Paiement unique par an</li>
                <li>• Résiliable à tout moment pour la période suivante</li>
                <li>• Paiement sécurisé via PayPal</li>
                <li>
                  • Formules disponibles : Essentiel (19,90 €/an), Pro (29,90
                  €/an), Sécurité+ (49,90 €/an)
                </li>
              </ul>
            </section>

            <section data-ocid="legal.hosting.section">
              <h2
                className="text-lg font-bold mb-3 pb-2 border-b border-border/40"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                5. Hébergement
              </h2>
              <p className="text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Hébergeur :
                </span>{" "}
                Internet Computer Protocol (ICP) — Infrastructure décentralisée
                distribuée mondialement.
              </p>
            </section>

            <section data-ocid="legal.rgpd.section">
              <h2
                className="text-lg font-bold mb-3 pb-2 border-b border-border/40"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                6. Données personnelles & RGPD
              </h2>
              <p className="text-muted-foreground">
                Application développée et hébergée conformément aux standards du
                numérique français. Les données sont traitées dans le strict
                respect du{" "}
                <strong className="text-foreground">
                  Règlement Général sur la Protection des Données (RGPD)
                </strong>
                .
              </p>
              <ul className="space-y-1 text-muted-foreground mt-2 list-none">
                <li>
                  • Les coordonnées GPS ne sont utilisées qu'au moment de
                  l'envoi d'une alerte
                </li>
                <li>• Aucune collecte continue de données de localisation</li>
                <li>
                  • Les données de contact sont stockées localement sur votre
                  appareil
                </li>
                <li>
                  • Aucune revente ni partage de données personnelles à des
                  tiers
                </li>
              </ul>
            </section>

            <section data-ocid="legal.ip.section">
              <h2
                className="text-lg font-bold mb-3 pb-2 border-b border-border/40"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                7. Propriété intellectuelle
              </h2>
              <p className="text-muted-foreground">
                Tous droits réservés{" "}
                <strong className="text-foreground">
                  © {new Date().getFullYear()} Betasecurity.app / Digital Agency
                </strong>
                . Toute reproduction, distribution ou utilisation non autorisée
                du contenu de cette application est strictement interdite.
              </p>
            </section>
          </div>
        </motion.div>
      </main>

      <footer className="py-6 text-center border-t border-border/30 space-y-1">
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} Alertes.App — Produit numérique français
          · Digital Agency, Évian-les-Bains, France
        </p>
        <p className="text-xs text-muted-foreground/40">
          🇫🇷 Conforme au droit français du numérique · RGPD
        </p>
        <p className="text-xs text-muted-foreground/30">
          Conçu avec ♥ via{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-alert-red transition-colors underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

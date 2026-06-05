import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Clock,
  HeadphonesIcon,
  HelpCircle,
  MessageCircle,
  Shield,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import EmergencyBadges from "../components/EmergencyBadges";
import { useAlertQuota } from "../hooks/useAlertQuota";
import { useLanguage } from "../i18n/useLanguage";
import { PLANS } from "../plans";

interface SupportViewProps {
  onBack: () => void;
}

const FAQ = [
  {
    q: "Comment envoyer une alerte en urgence ?",
    a: "Depuis la page principale, appuyez sur le bouton rouge ALERTE. WhatsApp s'ouvre avec votre position GPS et un message pré-rempli. Ajoutez des précisions si possible, puis appuyez sur Envoyer.",
  },
  {
    q: "Mon contact ne reçoit pas les alertes, que faire ?",
    a: "Vérifiez que le numéro WhatsApp de votre contact est correct avec l'indicatif international (ex : +33...). Votre contact doit avoir WhatsApp installé et actif sur son appareil.",
  },
  {
    q: "L'application ne trouve pas ma position GPS ?",
    a: "Assurez-vous que la géolocalisation est autorisée pour votre navigateur dans les paramètres de votre téléphone. Essayez de recharger la page en extérieur pour un meilleur signal.",
  },
  {
    q: "Comment modifier mon contact d'urgence ?",
    a: "Appuyez sur l'icône d'engrenage (paramètres) en haut à droite de la page principale. Vous pouvez modifier le nom et le numéro WhatsApp de votre contact à tout moment.",
  },
  {
    q: "Puis-je utiliser l'application sur plusieurs appareils ?",
    a: "Oui. Alertes.App fonctionne sur n'importe quel appareil avec un navigateur — mobile, tablette ou ordinateur. Configurez votre contact sur chaque appareil que vous souhaitez utiliser.",
  },
];

export default function SupportView({ onBack }: SupportViewProps) {
  const { lang } = useLanguage();
  const { planKey } = useAlertQuota();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const planName = PLANS.find((p) => p.key === planKey)?.name ?? planKey;
  const responseTime = planKey === "securite_plus" ? "30 minutes" : "2 heures";

  const waMessage = encodeURIComponent(
    `Bonjour, je suis utilisateur Alertes.App — Formule ${planName}. J'ai besoin d'un support prioritaire. Ma question : `,
  );

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "Sora, sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-sm border-b border-border/40 bg-background/80">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="hover:text-alert-red hover:bg-alert-red/10 transition-colors"
            data-ocid="support.back.button"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Retour
          </Button>
          <span className="brand-title text-lg">Alertes.App</span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Title */}
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "oklch(var(--alert-red) / 0.1)" }}
            >
              <HeadphonesIcon
                className="w-5 h-5"
                style={{ color: "oklch(var(--alert-red))" }}
              />
            </div>
            <h1
              className="text-2xl font-black"
              style={{ fontFamily: "Bricolage Grotesque, sans-serif" }}
            >
              Support Prioritaire
            </h1>
          </div>

          {/* Plan badge */}
          <div className="mb-8">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
              style={{
                background: "oklch(0.65 0.2 150 / 0.12)",
                color: "oklch(0.65 0.2 150)",
                border: "1px solid oklch(0.65 0.2 150 / 0.3)",
              }}
              data-ocid="support.plan.success_state"
            >
              <Shield className="w-3 h-3" />
              Formule {planName} active
            </span>
          </div>

          {/* Response time */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl neon-border bg-card p-5 mb-6"
            data-ocid="support.hours.panel"
          >
            <div className="flex items-center gap-2 mb-3">
              <Clock
                className="w-4 h-4"
                style={{ color: "oklch(var(--alert-red))" }}
              />
              <span
                className="section-label"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                délais de réponse garantis
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-background/60 border border-border/40 text-center">
                <p className="text-xs text-muted-foreground mb-1">
                  Formule Pro
                </p>
                <p
                  className="text-lg font-black"
                  style={{
                    fontFamily: "Bricolage Grotesque, sans-serif",
                    color: "oklch(var(--alert-red))",
                  }}
                >
                  2h
                </p>
                <p className="text-xs text-muted-foreground">
                  de réponse garantie
                </p>
              </div>
              <div
                className="p-3 rounded-lg border text-center"
                style={{
                  background: "oklch(0.65 0.2 150 / 0.05)",
                  borderColor: "oklch(0.65 0.2 150 / 0.3)",
                }}
              >
                <p className="text-xs text-muted-foreground mb-1">
                  Formule Sécurité+
                </p>
                <p
                  className="text-lg font-black"
                  style={{
                    fontFamily: "Bricolage Grotesque, sans-serif",
                    color: "oklch(0.65 0.2 150)",
                  }}
                >
                  30min
                </p>
                <p className="text-xs text-muted-foreground">
                  de réponse garantie
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground text-center">
              Votre formule : réponse sous{" "}
              <strong className="text-foreground">{responseTime}</strong>
            </p>
          </motion.div>

          {/* Contact WhatsApp */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl neon-border bg-card p-5 mb-6"
            data-ocid="support.contact.panel"
          >
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle
                className="w-4 h-4"
                style={{ color: "oklch(var(--alert-red))" }}
              />
              <span className="font-bold text-sm">Nous contacter</span>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Notre équipe est disponible via WhatsApp. Décrivez votre problème
              et nous vous répondons dans les délais garantis de votre formule.
            </p>
            <a
              href={`https://wa.me/33684242949?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="support.whatsapp.button"
            >
              <Button
                className="w-full h-11 font-bold gap-2"
                style={{
                  background: "oklch(var(--alert-red))",
                  color: "white",
                  border: "none",
                  boxShadow: "0 0 20px oklch(var(--alert-red) / 0.3)",
                }}
              >
                <MessageCircle className="w-4 h-4" />
                Contacter le support via WhatsApp
              </Button>
            </a>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            data-ocid="support.faq.section"
          >
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle
                className="w-4 h-4"
                style={{ color: "oklch(var(--alert-red))" }}
              />
              <span
                className="section-label"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                questions fréquentes
              </span>
            </div>

            <div className="space-y-2">
              {FAQ.map((item, i) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-border/50 bg-card overflow-hidden"
                  data-ocid={`support.faq.item.${i + 1}`}
                >
                  <button
                    type="button"
                    className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-background/50 transition-colors"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="text-sm font-semibold pr-3">{item.q}</span>
                    <Zap
                      className="w-3.5 h-3.5 flex-shrink-0 transition-transform"
                      style={{
                        color: "oklch(var(--alert-red))",
                        transform: openFaq === i ? "rotate(90deg)" : "none",
                      }}
                    />
                  </button>
                  {openFaq === i && (
                    <div className="px-4 pb-4">
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Numéros d'urgence */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 rounded-xl border border-border/40 bg-card/50 p-4 text-center"
          data-ocid="support.emergency.section"
        >
          <p className="text-xs font-mono text-muted-foreground/60 tracking-widest uppercase mb-3">
            Numéros d'urgence
          </p>
          <EmergencyBadges lang={lang} />
        </motion.div>
      </main>
    </div>
  );
}

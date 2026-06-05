import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  Bell,
  Globe,
  Layers,
  Radio,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import EmergencyBadges from "../components/EmergencyBadges";
import { useLanguage } from "../i18n/useLanguage";

interface EarlyAccessViewProps {
  onBack: () => void;
}

const FEATURES = [
  {
    icon: Bell,
    name: "Alertes SMS",
    desc: "Envoi d'alertes par SMS en complément de WhatsApp — pour atteindre les contacts sans smartphone.",
    status: "EN DEV" as const,
    color: "oklch(0.55 0.22 25)",
  },
  {
    icon: Radio,
    name: "Partage de position live",
    desc: "Partagez un lien de suivi GPS en temps réel avec plusieurs proches pendant une sortie ou un déplacement.",
    status: "EN DEV" as const,
    color: "oklch(0.55 0.22 25)",
  },
  {
    icon: Smartphone,
    name: "Application mobile native",
    desc: "Application iOS et Android avec notifications push, mode hors-ligne et accès rapide depuis l'écran d'accueil.",
    status: "BIENTÔT" as const,
    color: "oklch(0.6 0.18 60)",
  },
  {
    icon: Layers,
    name: "Notifications push",
    desc: "Recevez une notification immédiate si un de vos contacts envoie une alerte depuis Alertes.App.",
    status: "BIENTÔT" as const,
    color: "oklch(0.6 0.18 60)",
  },
  {
    icon: Globe,
    name: "Multi-langues",
    desc: "Interface disponible en anglais, espagnol, arabe et portugais pour une adoption internationale.",
    status: "PLANIFIÉ" as const,
    color: "oklch(0.55 0.15 250)",
  },
];

const STATUS_STYLES: Record<
  "EN DEV" | "BIENTÔT" | "PLANIFIÉ",
  { bg: string; color: string }
> = {
  "EN DEV": {
    bg: "oklch(0.55 0.22 25 / 0.12)",
    color: "oklch(0.55 0.22 25)",
  },
  BIENTÔT: {
    bg: "oklch(0.6 0.18 60 / 0.12)",
    color: "oklch(0.7 0.18 60)",
  },
  PLANIFIÉ: {
    bg: "oklch(0.55 0.15 250 / 0.12)",
    color: "oklch(0.65 0.15 250)",
  },
};

export default function EarlyAccessView({ onBack }: EarlyAccessViewProps) {
  const { lang } = useLanguage();
  const [feedback, setFeedback] = useState("");

  function handleSendFeedback() {
    if (!feedback.trim()) return;
    const msg = encodeURIComponent(
      `Alertes.App — Accès Anticipé — Retour utilisateur :\n\n${feedback}`,
    );
    window.open(`https://wa.me/33684242949?text=${msg}`, "_blank");
    toast.success("Merci pour votre retour !");
    setFeedback("");
  }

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
            data-ocid="early_access.back.button"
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
              <Sparkles
                className="w-5 h-5"
                style={{ color: "oklch(var(--alert-red))" }}
              />
            </div>
            <h1
              className="text-2xl font-black"
              style={{ fontFamily: "Bricolage Grotesque, sans-serif" }}
            >
              Accès Anticipé
            </h1>
          </div>

          <div className="mb-8 flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
              style={{
                background: "oklch(0.55 0.22 25 / 0.12)",
                color: "oklch(var(--alert-red))",
                border: "1px solid oklch(var(--alert-red) / 0.3)",
              }}
              data-ocid="early_access.beta.success_state"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              BÊTES EXCLUSIF — Sécurité+
            </span>
          </div>

          <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
            En tant que membre Sécurité+, vous faites partie des premiers
            utilisateurs à tester les fonctionnalités en développement. Votre
            retour nous aide directement à améliorer le produit avant le
            lancement officiel.
          </p>

          {/* Features list */}
          <div className="mb-4">
            <span
              className="section-label"
              style={{ color: "oklch(var(--alert-red))" }}
            >
              ◆ fonctionnalités en développement
            </span>
          </div>

          <div className="space-y-3 mb-10">
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              const style = STATUS_STYLES[feat.status];
              return (
                <motion.div
                  key={feat.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07 }}
                  className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-card hover:border-alert-red/30 transition-colors"
                  data-ocid={`early_access.features.item.${i + 1}`}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: `${feat.color} / 0.1)`
                        .replace(")", "")
                        .replace("/ 0.1)", "/ 0.1)"),
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: feat.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-semibold text-sm">{feat.name}</span>
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{
                          background: style.bg,
                          color: style.color,
                        }}
                      >
                        {feat.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Feedback */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-xl neon-border bg-card p-5"
            data-ocid="early_access.feedback.panel"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles
                className="w-4 h-4"
                style={{ color: "oklch(var(--alert-red))" }}
              />
              <span className="font-bold text-sm">Votre avis compte</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Suggérez une fonctionnalité ou partagez votre retour d'expérience.
              Chaque message est lu par l'équipe produit.
            </p>
            <Textarea
              data-ocid="early_access.feedback.textarea"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Je suggère... / J'aimerais que... / J'ai remarqué que..."
              className="mb-3 min-h-[80px] text-sm"
            />
            <Button
              data-ocid="early_access.feedback.submit_button"
              className="w-full font-bold gap-2"
              style={{
                background: "oklch(var(--alert-red))",
                color: "white",
                border: "none",
              }}
              onClick={handleSendFeedback}
              disabled={!feedback.trim()}
            >
              <Sparkles className="w-4 h-4" />
              Envoyer via WhatsApp
            </Button>
          </motion.div>
        </motion.div>

        {/* Numéros d'urgence */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 rounded-xl border border-border/40 bg-card/50 p-4 text-center"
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

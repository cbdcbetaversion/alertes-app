import QrShareSection from "@/components/QrShareSection";
import StarRating from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  Lock,
  MapPin,
  MessageCircle,
  Shield,
  Wifi,
  XCircle,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import EmergencyBadges from "../components/EmergencyBadges";
import LanguageSelector from "../components/LanguageSelector";
import SubscriptionSection from "../components/SubscriptionSection";
import { useLanguage } from "../i18n/useLanguage";

interface LandingViewProps {
  onEnterApp: () => void;
  onOpenFlyer: () => void;
  onOpenLegal?: () => void;
}

const PROS = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Alerte en un geste",
    desc: "Un appui. Votre position GPS, votre adresse et un lien de suivi partis via WhatsApp. En moins de 3 secondes.",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Précision GPS au mètre",
    desc: "Votre contact voit exactement où vous êtes. La carte se met à jour en temps réel si vous vous déplacez.",
  },
  {
    icon: <Wifi className="w-5 h-5" />,
    title: "Zéro installation",
    desc: "Ouvre-toi en 2 secondes depuis Chrome ou Safari. Aucune app à télécharger. Fonctionne sur tous les appareils.",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Suivi GPS en direct",
    desc: "Un lien unique généré à chaque alerte. Votre contact vous suit sur la carte aussi longtemps que nécessaire.",
  },
  {
    icon: <MessageCircle className="w-5 h-5" />,
    title: "Via WhatsApp — sans friction",
    desc: "Message pré-rempli avec coordonnées, adresse et lien de suivi. Votre contact n'a besoin d'aucun compte.",
  },
  {
    icon: <Lock className="w-5 h-5" />,
    title: "Données privées, hébergées en France",
    desc: "Position transmise uniquement lors de l'alerte. Conforme RGPD. Aucun stockage permanent de vos données.",
  },
];

const CONS = [
  {
    icon: <AlertTriangle className="w-5 h-5" />,
    title: "WhatsApp requis",
    desc: "Votre contact d'urgence doit avoir WhatsApp installé pour recevoir les alertes.",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "GPS obligatoire",
    desc: "La géolocalisation doit être autorisée dans votre navigateur. Sans elle, l'alerte ne peut pas inclure votre position.",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Confirmation manuelle",
    desc: "WhatsApp s'ouvre avec le message prêt. Vous devez appuyer sur Envoyer pour finaliser l'alerte.",
  },
  {
    icon: <Wifi className="w-5 h-5" />,
    title: "Connexion internet requise",
    desc: "Une connexion 4G ou Wi-Fi est nécessaire pour envoyer les alertes.",
  },
];

export default function LandingView({
  onEnterApp,
  onOpenFlyer: _onOpenFlyer,
  onOpenLegal,
}: LandingViewProps) {
  const { lang } = useLanguage();
  return (
    <div
      className="min-h-screen bg-background text-foreground grid-bg scanlines"
      style={{ fontFamily: "Sora, sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-sm border-b border-border/40 bg-background/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="brand-title text-xl sm:text-2xl">Alertes.App</span>
          <div className="flex items-center gap-2">
            <LanguageSelector />
            <Button
              data-ocid="landing.enter_app.primary_button"
              onClick={onEnterApp}
              size="sm"
              className="h-9 font-semibold text-sm"
              style={{
                background: "oklch(var(--alert-red))",
                color: "white",
                border: "1px solid oklch(var(--alert-red-glow) / 0.5)",
                boxShadow: "0 0 16px oklch(var(--alert-red) / 0.3)",
              }}
            >
              <Zap className="w-3.5 h-3.5 mr-1.5" />
              Activer ma protection
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-16 sm:pt-20 pb-16 text-center"
          data-ocid="landing.hero.section"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-xs"
              style={{ color: "oklch(0.65 0.15 250)" }}
            >
              🇫🇷 Produit numérique français
            </div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs"
              style={{
                borderColor: "oklch(var(--alert-red) / 0.4)",
                background: "oklch(var(--alert-red) / 0.06)",
                color: "oklch(var(--alert-red))",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "oklch(var(--alert-red))" }}
              />
              ⚡ Sans téléchargement — Disponible sur tous les appareils
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black mb-4 leading-tight">
            <span className="brand-title">Alertes.App</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
            Votre position GPS exacte envoyée à vos proches en un seul appui.
            Aucun téléchargement. Aucun compte. Depuis n'importe quel
            navigateur.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center gap-2">
              <Button
                data-ocid="landing.hero_cta.primary_button"
                onClick={onEnterApp}
                size="lg"
                className="h-14 px-8 text-lg font-bold tracking-wide w-full sm:w-auto"
                style={{
                  background: "oklch(var(--alert-red))",
                  color: "white",
                  border: "1px solid oklch(var(--alert-red-glow) / 0.6)",
                  boxShadow:
                    "0 0 30px oklch(var(--alert-red) / 0.4), 0 4px 16px rgba(0,0,0,0.2)",
                }}
              >
                <Zap className="w-5 h-5 mr-2 fill-white stroke-white" />
                Activer ma protection
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <p className="text-xs text-muted-foreground/70">
                Gratuit · 3 alertes d'essai · Aucune inscription requise
              </p>
            </div>
          </div>
        </motion.section>

        {/* Demo mockup */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-20 flex justify-center"
        >
          <div
            className="relative w-full max-w-xs rounded-2xl neon-border bg-card overflow-hidden"
            style={{
              boxShadow:
                "0 0 60px oklch(var(--alert-red) / 0.15), 0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            <div className="h-10 bg-card/80 border-b border-border/50 flex items-center justify-between px-4">
              <span className="brand-title text-base">Alertes.App</span>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-border" />
                <div className="w-2 h-2 rounded-full bg-border" />
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "oklch(var(--alert-red))" }}
                />
              </div>
            </div>
            <div className="px-4 pt-5 pb-2 flex justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full neon-border bg-background/50">
                <MapPin className="w-3 h-3 text-alert-red" />
                <span className="coords-text text-xs">
                  <span className="text-muted-foreground">LAT </span>
                  48.85832°
                  <span className="text-muted-foreground mx-1">LNG </span>
                  2.29451°
                </span>
              </div>
            </div>
            <div className="flex items-center justify-center py-10">
              <div className="relative flex items-center justify-center w-32 h-32">
                <div
                  className="absolute inset-0 rounded-full border-2 border-alert-red animate-ping opacity-30"
                  style={{ borderColor: "oklch(var(--alert-red))" }}
                />
                <div
                  className="w-24 h-24 rounded-full flex flex-col items-center justify-center font-black text-white text-base tracking-widest"
                  style={{
                    background: "oklch(var(--alert-red))",
                    boxShadow: "0 0 30px oklch(var(--alert-red) / 0.5)",
                  }}
                >
                  <Zap className="w-6 h-6 fill-white stroke-white mb-0.5" />
                  <span className="text-xs">ALERTE</span>
                </div>
              </div>
            </div>
            <div className="px-4 pb-5 text-center">
              <p className="text-xs text-muted-foreground">
                Appuyez pour envoyer votre position via WhatsApp
              </p>
            </div>
          </div>
        </motion.section>

        {/* Bandeau de confiance */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.5 }}
          className="mb-10"
        >
          <div
            className="p-4 rounded-xl"
            style={{
              background: "oklch(var(--card))",
              border: "1px solid oklch(0.65 0.15 250 / 0.4)",
            }}
          >
            <p className="text-xs text-muted-foreground leading-relaxed text-center">
              🔒 <strong>Données privées</strong> — Votre position n'est
              transmise qu'au moment de l'alerte. Aucun compte requis. Hébergé
              en France. Conforme RGPD.
            </p>
          </div>
        </motion.section>

        {/* Points positifs */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.pros.section"
        >
          <div className="flex items-center gap-2 mb-6">
            <CheckCircle
              className="w-5 h-5 flex-shrink-0"
              style={{ color: "oklch(0.65 0.2 150)" }}
            />
            <h2 className="text-xl font-bold">Ce que vous allez adorer</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PROS.map((pro, i) => (
              <motion.div
                key={pro.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.07, duration: 0.4 }}
                className="p-4 rounded-lg bg-card neon-border flex gap-3"
                data-ocid={`landing.pros.item.${i + 1}`}
              >
                <div
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "oklch(0.65 0.2 150)" }}
                >
                  {pro.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{pro.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pro.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Points de vigilance */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.cons.section"
        >
          <div className="flex items-center gap-2 mb-6">
            <XCircle className="w-5 h-5 text-alert-red flex-shrink-0" />
            <h2 className="text-xl font-bold">À savoir avant d'utiliser</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CONS.map((con, i) => (
              <motion.div
                key={con.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + i * 0.07, duration: 0.4 }}
                className="p-4 rounded-lg bg-card border border-border/50 flex gap-3"
                data-ocid={`landing.cons.item.${i + 1}`}
              >
                <div className="mt-0.5 text-alert-red flex-shrink-0">
                  {con.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{con.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {con.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Numéros d'urgence — section encadrée */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.emergency.section"
        >
          <div
            className="rounded-2xl p-6 sm:p-8"
            style={{
              border: "1px solid oklch(var(--alert-red) / 0.4)",
              background:
                "radial-gradient(ellipse at center, oklch(var(--alert-red) / 0.06) 0%, transparent 70%), oklch(var(--card))",
              boxShadow: "0 0 30px oklch(var(--alert-red) / 0.08)",
            }}
          >
            <div className="flex items-center gap-2 mb-5">
              <span
                className="section-label"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                ◆ numéros d'urgence
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              En cas de danger immédiat, appelez les secours directement.
              Disponibles 24h/24 — 7j/7.
            </p>
            <EmergencyBadges lang={lang} />
          </div>
        </motion.section>

        {/* Comment ça marche - 3 étapes */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.howto.section"
        >
          <h2 className="text-xl font-bold mb-6 text-center">
            Opérationnel en 3 étapes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Autoriser le GPS",
                desc: "Autorisez la géolocalisation dans votre navigateur. Votre position précise sera incluse dans chaque alerte.",
              },
              {
                step: "02",
                title: "Désigner un contact",
                desc: "Entrez le nom et le numéro WhatsApp de la personne qui doit vous localiser en cas d'urgence.",
              },
              {
                step: "03",
                title: "Appuyer en urgence",
                desc: "Un appui sur le bouton rouge. WhatsApp s'ouvre avec vos coordonnées GPS, votre adresse et un lien de suivi live.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex flex-col items-center text-center gap-3"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center neon-border font-black coords-text text-base"
                  style={{ color: "oklch(var(--alert-red))" }}
                >
                  {item.step}
                </div>
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* CTA final */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.5 }}
          className="mb-16"
          data-ocid="landing.beta_cta.section"
        >
          <div
            className="rounded-2xl p-8 sm:p-12 text-center neon-border"
            style={{
              background:
                "radial-gradient(ellipse at center, oklch(var(--alert-red) / 0.08) 0%, transparent 70%), oklch(var(--card))",
            }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-alert-red/40 text-xs mb-4"
              style={{ color: "oklch(var(--alert-red))" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Gratuit · 3 alertes d'essai · Aucune inscription
            </div>
            <h2 className="text-2xl sm:text-3xl font-black mb-3">
              Prêt en 30 secondes.
            </h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8">
              Aucun téléchargement. Aucune inscription. Configurez votre contact
              d'urgence et soyez protégé immédiatement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                data-ocid="landing.beta_access.primary_button"
                onClick={onEnterApp}
                size="lg"
                className="h-14 px-10 text-lg font-bold tracking-wide"
                style={{
                  background: "oklch(var(--alert-red))",
                  color: "white",
                  border: "1px solid oklch(var(--alert-red-glow) / 0.6)",
                  boxShadow:
                    "0 0 30px oklch(var(--alert-red) / 0.4), 0 4px 16px rgba(0,0,0,0.2)",
                }}
              >
                <Zap className="w-5 h-5 mr-2 fill-white stroke-white" />
                Accéder à l'application
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground/50">
              Aucune installation · Fonctionne sur mobile et desktop
            </p>
          </div>
        </motion.section>

        {/* Abonnements + Codes d'accès — section fusionnée */}
        <SubscriptionSection actor={null} />

        {/* Section QR code + partage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.92, duration: 0.5 }}
        >
          <QrShareSection />
        </motion.div>

        {/* Notes utilisateurs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
        >
          <StarRating />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center border-t border-border/30 space-y-1">
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} Alertes.App — Produit numérique français
          · Digital Agency, Évian-les-Bains, France
        </p>
        <p className="text-xs text-muted-foreground/40">
          🇫🇷 Conforme au droit français du numérique · RGPD ·{" "}
          {onOpenLegal && (
            <button
              type="button"
              onClick={onOpenLegal}
              className="underline hover:text-alert-red transition-colors"
              data-ocid="landing.legal.link"
            >
              Mentions légales & CGV
            </button>
          )}
        </p>
        <p className="text-xs text-muted-foreground/30">
          Conçu avec ♥ via{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-alert-red transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

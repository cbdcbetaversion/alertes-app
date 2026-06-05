import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowLeft,
  Lock,
  MapPin,
  MessageCircle,
  Settings,
  Shield,
  Smartphone,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { backendInterface } from "../backend.d";
import EmergencyBadges from "../components/EmergencyBadges";
import { useLanguage } from "../i18n/useLanguage";

interface AboutViewProps {
  onBack: () => void;
  actor: backendInterface | null;
}

const STATIC_ABOUT = `Alertes.App est un produit de sécurité personnelle conçu pour envoyer une alerte d'urgence en un geste. Votre position GPS, votre adresse et un lien de suivi en direct partent via WhatsApp — sans téléchargement, sans compte, depuis n'importe quel navigateur.`;

const HOW_IT_WORKS = [
  {
    icon: <Lock className="w-5 h-5 text-alert-red" />,
    title: "Géolocalisation de précision",
    desc: "L'application accède au GPS de votre appareil pour obtenir votre position au mètre près. Votre localisation ne quitte jamais votre appareil sauf au moment où vous envoyez une alerte.",
  },
  {
    icon: <MessageCircle className="w-5 h-5 text-alert-red" />,
    title: "Alerte WhatsApp instantanée",
    desc: "Appuyez sur ALERTE. Un message WhatsApp s'ouvre instantanément avec vos coordonnées GPS, votre adresse et un lien de suivi en direct. Un tap pour envoyer.",
  },
  {
    icon: <MapPin className="w-5 h-5 text-alert-red" />,
    title: "Suivi GPS en temps réel",
    desc: "Un lien unique généré à chaque alerte permet à votre contact de vous suivre sur la carte en direct, aussi longtemps que nécessaire.",
  },
];

const GUIDE_STEPS = [
  {
    step: "01",
    title: "Autoriser la géolocalisation",
    desc: "Acceptez la demande d'accès à votre position. Sans cette autorisation, l'application ne peut pas inclure votre localisation dans l'alerte.",
  },
  {
    step: "02",
    title: "Désigner votre contact",
    desc: "Entrez le nom et le numéro WhatsApp de la personne à prévenir en cas d'urgence. Ce contact recevra votre position exacte et un lien de suivi live.",
  },
  {
    step: "03",
    title: "Vous êtes prêt",
    desc: "L'interface principale affiche votre position GPS en temps réel. En cas de danger, appuyez sur le grand bouton rouge ALERTE.",
  },
  {
    step: "04",
    title: "Confirmation d'envoi",
    desc: "WhatsApp s'ouvre avec le message d'alerte pré-rempli. Précisez votre situation si possible, puis appuyez sur Envoyer pour transmettre votre position.",
  },
];

export default function AboutView({ onBack, actor }: AboutViewProps) {
  const { lang } = useLanguage();
  const [backendContent, setBackendContent] = useState<string | null>(null);

  useEffect(() => {
    if (!actor) return;
    type AboutActor = typeof actor & { getAboutContent: () => Promise<string> };
    (actor as AboutActor)
      .getAboutContent()
      .then((content) => {
        if (content && content.trim().length > 0) {
          setBackendContent(content);
        }
      })
      .catch(() => {
        // Use static content
      });
  }, [actor]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 sm:px-6 h-14 border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <Button
          data-ocid="about.back.button"
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-9 w-9 hover:text-alert-red hover:bg-alert-red/10 transition-colors flex-shrink-0"
          aria-label="Retour"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <span className="brand-title text-xl">Alertes.App</span>
          <span className="text-muted-foreground text-sm ml-2">— À propos</span>
        </div>
      </header>

      {/* Content */}
      <ScrollArea className="flex-1">
        <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-12">
          {/* Hero section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full neon-border mb-4"
              style={{
                background:
                  "radial-gradient(circle, oklch(var(--alert-red) / 0.2) 0%, transparent 70%)",
              }}
            >
              <Shield className="w-7 h-7 text-alert-red" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-3">
              À propos de <span className="brand-title">Alertes.App</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              {backendContent || STATIC_ABOUT}
            </p>
          </motion.section>

          {/* How it works */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
              <Zap className="w-4 h-4 text-alert-red" />
              Comment ça marche
            </h2>
            <div className="space-y-4">
              {HOW_IT_WORKS.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-4 rounded-lg neon-border bg-card"
                >
                  <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Guide */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <h2 className="text-lg font-bold mb-5 flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-alert-red" />
              Guide de démarrage
            </h2>
            <div className="space-y-4">
              {GUIDE_STEPS.map((step) => (
                <div key={step.step} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full neon-border flex items-center justify-center">
                    <span className="coords-text text-xs font-bold text-alert-red">
                      {step.step}
                    </span>
                  </div>
                  <div className="pt-1.5">
                    <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Technical info */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="p-5 rounded-lg neon-border bg-card"
          >
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4 text-alert-red" />
              Informations techniques
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-alert-red mt-0.5">▸</span>
                <span>
                  Géolocalisation via l'API Web Geolocation (GPS haute
                  précision, lecture en temps réel via{" "}
                  <code className="coords-text text-xs bg-muted/50 px-1 rounded">
                    watchPosition
                  </code>
                  )
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-alert-red mt-0.5">▸</span>
                <span>
                  Messages WhatsApp via le lien direct{" "}
                  <code className="coords-text text-xs bg-muted/50 px-1 rounded">
                    wa.me
                  </code>
                  , sans application supplémentaire
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-alert-red mt-0.5">▸</span>
                <span>
                  Contact d'urgence stocké localement sur l'appareil
                  (localStorage) — aucune donnée personnelle envoyée sans votre
                  action
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-alert-red mt-0.5">▸</span>
                <span>
                  Compatible avec tous les appareils modernes — mobile, tablette
                  et ordinateur. Aucun téléchargement requis.
                </span>
              </li>
            </ul>
          </motion.section>

          {/* Numéros d'urgence */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="text-center pb-4"
          >
            <p className="text-xs font-mono text-muted-foreground/60 tracking-widest uppercase mb-3">
              Numéros d'urgence
            </p>
            <EmergencyBadges lang={lang} />
          </motion.section>
        </main>
      </ScrollArea>

      {/* Footer */}
      <footer className="py-3 text-center border-t border-border/30">
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()}. Conçu avec ♥ via{" "}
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

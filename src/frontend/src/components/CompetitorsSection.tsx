import { ExternalLink, Shield, Star, Zap } from "lucide-react";
import { motion } from "motion/react";

interface Competitor {
  name: string;
  site: string;
  country: string;
  flag: string;
  tagline: string;
  features: string[];
  price: string;
  rating: number;
  highlight?: boolean;
  appLink?: string;
  landingLink?: string;
}

const COMPETITORS: Competitor[] = [
  {
    name: "Alertes.App",
    site: "betasecurity.app",
    landingLink: "https://betasecurity.app/",
    appLink: "https://betasecurity.app/",
    country: "France — Évian-les-Bains",
    flag: "🇫🇷",
    tagline: "Alerte GPS instantanée via WhatsApp — Produit numérique français",
    features: [
      "SOS 1 clic via WhatsApp",
      "GPS haute précision temps réel",
      "Carte OpenStreetMap intégrée",
      "Sans inscription obligatoire",
      "Application installable sur mobile",
      "Support prioritaire (formule Pro)",
      "Carte de visite agent (formule Pro)",
      "3 alertes gratuites pour tester",
    ],
    price: "Gratuit · 19,90€/an · 29,90€/an · 49,90€/an",
    rating: 5,
    highlight: true,
  },
  {
    name: "In-Signes",
    site: "in-signes.fr",
    country: "France",
    flag: "🇫🇷",
    tagline:
      "Alerte sourds et malentendants — signalement d'urgence silencieux",
    features: [
      "Alertes visuelles et vibrantes",
      "Conçu pour les personnes sourdes",
      "Signalement discret",
      "Compatibilité iOS & Android",
    ],
    price: "Gratuit",
    rating: 3,
  },
  {
    name: "Securitas On Call",
    site: "securitas.fr",
    country: "France",
    flag: "🇫🇷",
    tagline: "Télésurveillance et téléassistance par un acteur français majeur",
    features: [
      "Télésurveillance 24h/24",
      "Bouton d'urgence physique",
      "Intervention rapide sur site",
      "Offres particuliers & entreprises",
      "Assistance téléphonique dédiée",
    ],
    price: "Sur devis",
    rating: 4,
  },
  {
    name: "Médicall Center",
    site: "medicall.fr",
    country: "France",
    flag: "🇫🇷",
    tagline: "Téléassistance médicale pour personnes âgées et isolées",
    features: [
      "Médaillon SOS portable",
      "Centre d'appel francophone 24h/24",
      "Géolocalisation de l'abonné",
      "Appel des secours automatique",
      "Adapté aux personnes âgées",
    ],
    price: "À partir de ~25 €/mois",
    rating: 3,
  },
  {
    name: "Evinrude Rescue",
    site: "appstoreconnect.apple.com",
    country: "France",
    flag: "🇫🇷",
    tagline:
      "Application SOS française avec partage de position et alertes proches",
    features: [
      "Envoi SOS avec GPS",
      "Notification cercle de proches",
      "Mode hors-ligne partiel",
      "Interface simple",
    ],
    price: "Gratuit",
    rating: 3,
  },
  {
    name: "Mylaps Safety",
    site: "mylaps.com",
    country: "France / Europe",
    flag: "🇫🇷",
    tagline:
      "Suivi GPS et alertes de sécurité pour événements sportifs et professionnels",
    features: [
      "Suivi GPS temps réel",
      "Alertes de zone",
      "Tableau de bord opérateur",
      "Adapté aux événements sportifs",
      "API intégrable",
    ],
    price: "Sur devis",
    rating: 3,
  },
];

const STAR_KEYS = ["s1", "s2", "s3", "s4", "s5"];

function Stars({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {STAR_KEYS.slice(0, max).map((key, i) => (
        <Star
          key={key}
          className="w-3 h-3"
          fill={i < count ? "oklch(var(--alert-red))" : "transparent"}
          stroke={i < count ? "oklch(var(--alert-red))" : "currentColor"}
          style={{
            opacity: i < count ? 1 : 0.3,
          }}
        />
      ))}
    </div>
  );
}

export default function CompetitorsSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="mb-16"
      data-ocid="landing.competitors.section"
    >
      {/* Section header */}
      <div className="flex items-center gap-2 mb-2">
        <Shield
          className="w-5 h-5 flex-shrink-0"
          style={{ color: "oklch(var(--alert-red))" }}
        />
        <h2 className="text-xl font-bold">
          Applications de sécurité françaises
        </h2>
      </div>
      <p className="text-xs text-muted-foreground mb-6">
        Sélection de solutions françaises de sécurité personnelle — toutes les
        applications et sites disponibles en France.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {COMPETITORS.map((app, i) => (
          <motion.div
            key={app.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.06, duration: 0.4 }}
            className={`relative flex flex-col rounded-xl p-4 border transition-shadow ${
              app.highlight
                ? "border-alert-red/60 bg-gradient-to-br from-card to-alert-red/5"
                : "border-border/40 bg-card"
            }`}
            style={
              app.highlight
                ? {
                    boxShadow:
                      "0 0 30px oklch(var(--alert-red) / 0.12), 0 4px 16px rgba(0,0,0,0.2)",
                  }
                : {}
            }
          >
            {/* Badge recommandé */}
            {app.highlight && (
              <div
                className="absolute -top-2.5 left-4 px-2.5 py-0.5 rounded-full text-white font-bold text-xs tracking-widest"
                style={{
                  background: "oklch(var(--alert-red))",
                  boxShadow: "0 0 10px oklch(var(--alert-red) / 0.5)",
                  fontFamily: "monospace",
                }}
              >
                ★ NOTRE APP
              </div>
            )}

            {/* Header */}
            <div className="flex items-start justify-between gap-2 mb-3 mt-1">
              <div>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-sm">{app.flag}</span>
                  <h3
                    className={`font-bold text-sm ${
                      app.highlight ? "text-alert-red" : ""
                    }`}
                    style={
                      app.highlight ? { color: "oklch(var(--alert-red))" } : {}
                    }
                  >
                    {app.name}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground">{app.country}</p>
              </div>
              <Stars count={app.rating} />
            </div>

            {/* Tagline */}
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              {app.tagline}
            </p>

            {/* Features */}
            <ul className="space-y-1 mb-4 flex-1">
              {app.features.map((f) => (
                <li key={f} className="flex items-start gap-1.5 text-xs">
                  <span
                    className="mt-0.5 flex-shrink-0 font-bold"
                    style={{
                      color: app.highlight
                        ? "oklch(var(--alert-red))"
                        : "oklch(0.6 0.15 150)",
                    }}
                  >
                    ✓
                  </span>
                  <span className="text-foreground/80">{f}</span>
                </li>
              ))}
            </ul>

            {/* Price */}
            <div
              className="text-xs font-mono mb-3 px-2 py-1 rounded border"
              style={{
                background: "oklch(var(--background) / 0.5)",
                borderColor: app.highlight
                  ? "oklch(var(--alert-red) / 0.3)"
                  : "oklch(var(--border) / 0.5)",
                color: app.highlight ? "oklch(var(--alert-red))" : "inherit",
              }}
            >
              {app.price}
            </div>

            {/* Links */}
            <div className="flex flex-col gap-1.5">
              {app.highlight && app.landingLink ? (
                <>
                  <a
                    href={app.landingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold text-white transition-opacity hover:opacity-90"
                    style={{ background: "oklch(var(--alert-red))" }}
                  >
                    <Zap className="w-3.5 h-3.5 fill-white stroke-white" />
                    Page vitrine — betasecurity.app
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={app.appLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors hover:bg-alert-red/10"
                    style={{
                      borderColor: "oklch(var(--alert-red) / 0.5)",
                      color: "oklch(var(--alert-red))",
                    }}
                  >
                    Accéder à Alertes.App
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </>
              ) : (
                <a
                  href={`https://${app.site}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-muted-foreground border border-border/40 hover:border-border transition-colors"
                >
                  {app.site}
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-4 text-xs text-muted-foreground/40 text-center">
        Informations collectées à titre indicatif — tarifs et fonctionnalités
        susceptibles d'évoluer.
      </p>
    </motion.section>
  );
}

import { i as createLucideIcon, j as jsxRuntimeExports, B as Button, m as motion } from "./index-DK0SQ4gN.js";
import { A as ArrowLeft } from "./arrow-left-Db9H3144.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "7g6ntu" }],
  ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "ijws7r" }],
  ["path", { d: "M7 21h10", key: "1b0cd5" }],
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2", key: "3gwbw2" }]
];
const Scale = createLucideIcon("scale", __iconNode);
function LegalView({ onBack }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background text-foreground",
      style: { fontFamily: "Sora, sans-serif" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 backdrop-blur-sm border-b border-border/40 bg-background/80", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: onBack,
              className: "hover:text-alert-red hover:bg-alert-red/10 transition-colors",
              "data-ocid": "legal.back.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1.5" }),
                "Retour"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-muted-foreground", children: "Mentions légales & CGV" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Scale,
                  {
                    className: "w-7 h-7",
                    style: { color: "oklch(var(--alert-red))" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl sm:text-3xl font-black", children: "Mentions Légales & Conditions Générales de Vente" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 text-sm leading-relaxed", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "legal.editor.section", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-lg font-bold mb-3 pb-2 border-b border-border/40",
                      style: { color: "oklch(var(--alert-red))" },
                      children: "1. Éditeur du service"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Application :" }),
                      " ",
                      "Betasecurity.app — Produit numérique édité par Digital Agency"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Siège social :" }),
                      " ",
                      "Digital Agency, Évian-les-Bains, 74500, France"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Pays :" }),
                      " ",
                      "France"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Contact :" }),
                      " ",
                      "Via le bouton WhatsApp disponible sur la plateforme"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "legal.product.section", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-lg font-bold mb-3 pb-2 border-b border-border/40",
                      style: { color: "oklch(var(--alert-red))" },
                      children: "2. Nature du produit"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    "Alertes.App est un",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "produit numérique" }),
                    " ",
                    "(service web, application mobile installable). Conforme à la législation française relative aux produits numériques et aux droits des consommateurs (directive européenne 2019/770 transposée en droit français)."
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 text-xs font-medium",
                      style: { color: "oklch(0.65 0.15 250)" },
                      children: "🇫🇷 Label numérique français — Développé et hébergé selon les standards du numérique français"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "legal.retractation.section", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-lg font-bold mb-3 pb-2 border-b border-border/40",
                      style: { color: "oklch(var(--alert-red))" },
                      children: "3. Droit de rétractation"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    "Conformément à l'",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "article L221-28 du Code de la consommation" }),
                    ", le droit de rétractation ne s'applique pas aux contenus numériques fournis sur support immatériel dont l'exécution a commencé avec l'accord exprès du consommateur."
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: "L'accès au service débutant immédiatement après souscription, aucun remboursement ne peut être accordé." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "legal.subscription.section", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-lg font-bold mb-3 pb-2 border-b border-border/40",
                      style: { color: "oklch(var(--alert-red))" },
                      children: "4. Abonnement et facturation"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1 text-muted-foreground list-none", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Facturation annuelle — Paiement unique par an" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Résiliable à tout moment pour la période suivante" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Paiement sécurisé via PayPal" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Formules disponibles : Essentiel (19,90 €/an), Pro (29,90 €/an), Sécurité+ (49,90 €/an)" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "legal.hosting.section", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-lg font-bold mb-3 pb-2 border-b border-border/40",
                      style: { color: "oklch(var(--alert-red))" },
                      children: "5. Hébergement"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Hébergeur :" }),
                    " ",
                    "Internet Computer Protocol (ICP) — Infrastructure décentralisée distribuée mondialement."
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "legal.rgpd.section", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-lg font-bold mb-3 pb-2 border-b border-border/40",
                      style: { color: "oklch(var(--alert-red))" },
                      children: "6. Données personnelles & RGPD"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    "Application développée et hébergée conformément aux standards du numérique français. Les données sont traitées dans le strict respect du",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "Règlement Général sur la Protection des Données (RGPD)" }),
                    "."
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-1 text-muted-foreground mt-2 list-none", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Les coordonnées GPS ne sont utilisées qu'au moment de l'envoi d'une alerte" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Aucune collecte continue de données de localisation" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Les données de contact sont stockées localement sur votre appareil" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "• Aucune revente ni partage de données personnelles à des tiers" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "legal.ip.section", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "text-lg font-bold mb-3 pb-2 border-b border-border/40",
                      style: { color: "oklch(var(--alert-red))" },
                      children: "7. Propriété intellectuelle"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground", children: [
                    "Tous droits réservés",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "text-foreground", children: [
                      "© ",
                      (/* @__PURE__ */ new Date()).getFullYear(),
                      " Betasecurity.app / Digital Agency"
                    ] }),
                    ". Toute reproduction, distribution ou utilisation non autorisée du contenu de cette application est strictement interdite."
                  ] })
                ] })
              ] })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "py-6 text-center border-t border-border/30 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/50", children: [
            "© ",
            (/* @__PURE__ */ new Date()).getFullYear(),
            " Alertes.App — Produit numérique français · Digital Agency, Évian-les-Bains, France"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/40", children: "🇫🇷 Conforme au droit français du numérique · RGPD" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/30", children: [
            "Conçu avec ♥ via",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "hover:text-alert-red transition-colors underline",
                children: "caffeine.ai"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  LegalView as default
};

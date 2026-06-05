import { i as createLucideIcon, g as useLanguage, o as useAlertQuota, r as reactExports, p as PLANS, j as jsxRuntimeExports, B as Button, m as motion, H as Headphones, S as Shield, Z as Zap, E as EmergencyBadges } from "./index-DK0SQ4gN.js";
import { A as ArrowLeft } from "./arrow-left-Db9H3144.js";
import { M as MessageCircle } from "./message-circle-d93Ra4nA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
const FAQ = [
  {
    q: "Comment envoyer une alerte en urgence ?",
    a: "Depuis la page principale, appuyez sur le bouton rouge ALERTE. WhatsApp s'ouvre avec votre position GPS et un message pré-rempli. Ajoutez des précisions si possible, puis appuyez sur Envoyer."
  },
  {
    q: "Mon contact ne reçoit pas les alertes, que faire ?",
    a: "Vérifiez que le numéro WhatsApp de votre contact est correct avec l'indicatif international (ex : +33...). Votre contact doit avoir WhatsApp installé et actif sur son appareil."
  },
  {
    q: "L'application ne trouve pas ma position GPS ?",
    a: "Assurez-vous que la géolocalisation est autorisée pour votre navigateur dans les paramètres de votre téléphone. Essayez de recharger la page en extérieur pour un meilleur signal."
  },
  {
    q: "Comment modifier mon contact d'urgence ?",
    a: "Appuyez sur l'icône d'engrenage (paramètres) en haut à droite de la page principale. Vous pouvez modifier le nom et le numéro WhatsApp de votre contact à tout moment."
  },
  {
    q: "Puis-je utiliser l'application sur plusieurs appareils ?",
    a: "Oui. Alertes.App fonctionne sur n'importe quel appareil avec un navigateur — mobile, tablette ou ordinateur. Configurez votre contact sur chaque appareil que vous souhaitez utiliser."
  }
];
function SupportView({ onBack }) {
  var _a;
  const { lang } = useLanguage();
  const { planKey } = useAlertQuota();
  const [openFaq, setOpenFaq] = reactExports.useState(null);
  const planName = ((_a = PLANS.find((p) => p.key === planKey)) == null ? void 0 : _a.name) ?? planKey;
  const responseTime = planKey === "securite_plus" ? "30 minutes" : "2 heures";
  const waMessage = encodeURIComponent(
    `Bonjour, je suis utilisateur Alertes.App — Formule ${planName}. J'ai besoin d'un support prioritaire. Ma question : `
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background text-foreground",
      style: { fontFamily: "Sora, sans-serif" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 backdrop-blur-sm border-b border-border/40 bg-background/80", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: onBack,
              className: "hover:text-alert-red hover:bg-alert-red/10 transition-colors",
              "data-ocid": "support.back.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1.5" }),
                "Retour"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "brand-title text-lg", children: "Alertes.App" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-10 h-10 rounded-xl flex items-center justify-center",
                      style: { background: "oklch(var(--alert-red) / 0.1)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Headphones,
                        {
                          className: "w-5 h-5",
                          style: { color: "oklch(var(--alert-red))" }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h1",
                    {
                      className: "text-2xl font-black",
                      style: { fontFamily: "Bricolage Grotesque, sans-serif" },
                      children: "Support Prioritaire"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold",
                    style: {
                      background: "oklch(0.65 0.2 150 / 0.12)",
                      color: "oklch(0.65 0.2 150)",
                      border: "1px solid oklch(0.65 0.2 150 / 0.3)"
                    },
                    "data-ocid": "support.plan.success_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3 h-3" }),
                      "Formule ",
                      planName,
                      " active"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.1 },
                    className: "rounded-xl neon-border bg-card p-5 mb-6",
                    "data-ocid": "support.hours.panel",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Clock,
                          {
                            className: "w-4 h-4",
                            style: { color: "oklch(var(--alert-red))" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "section-label",
                            style: { color: "oklch(var(--alert-red))" },
                            children: "délais de réponse garantis"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 rounded-lg bg-background/60 border border-border/40 text-center", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Formule Pro" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-lg font-black",
                              style: {
                                fontFamily: "Bricolage Grotesque, sans-serif",
                                color: "oklch(var(--alert-red))"
                              },
                              children: "2h"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "de réponse garantie" })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "p-3 rounded-lg border text-center",
                            style: {
                              background: "oklch(0.65 0.2 150 / 0.05)",
                              borderColor: "oklch(0.65 0.2 150 / 0.3)"
                            },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Formule Sécurité+" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "p",
                                {
                                  className: "text-lg font-black",
                                  style: {
                                    fontFamily: "Bricolage Grotesque, sans-serif",
                                    color: "oklch(0.65 0.2 150)"
                                  },
                                  children: "30min"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "de réponse garantie" })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 text-xs text-muted-foreground text-center", children: [
                        "Votre formule : réponse sous",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: responseTime })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.15 },
                    className: "rounded-xl neon-border bg-card p-5 mb-6",
                    "data-ocid": "support.contact.panel",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          MessageCircle,
                          {
                            className: "w-4 h-4",
                            style: { color: "oklch(var(--alert-red))" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm", children: "Nous contacter" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Notre équipe est disponible via WhatsApp. Décrivez votre problème et nous vous répondons dans les délais garantis de votre formule." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href: `https://wa.me/33684242949?text=${waMessage}`,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          "data-ocid": "support.whatsapp.button",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              className: "w-full h-11 font-bold gap-2",
                              style: {
                                background: "oklch(var(--alert-red))",
                                color: "white",
                                border: "none",
                                boxShadow: "0 0 20px oklch(var(--alert-red) / 0.3)"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                                "Contacter le support via WhatsApp"
                              ]
                            }
                          )
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.2 },
                    "data-ocid": "support.faq.section",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          CircleHelp,
                          {
                            className: "w-4 h-4",
                            style: { color: "oklch(var(--alert-red))" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "section-label",
                            style: { color: "oklch(var(--alert-red))" },
                            children: "questions fréquentes"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: FAQ.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "rounded-xl border border-border/50 bg-card overflow-hidden",
                          "data-ocid": `support.faq.item.${i + 1}`,
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "button",
                              {
                                type: "button",
                                className: "w-full flex items-center justify-between px-4 py-3 text-left hover:bg-background/50 transition-colors",
                                onClick: () => setOpenFaq(openFaq === i ? null : i),
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold pr-3", children: item.q }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Zap,
                                    {
                                      className: "w-3.5 h-3.5 flex-shrink-0 transition-transform",
                                      style: {
                                        color: "oklch(var(--alert-red))",
                                        transform: openFaq === i ? "rotate(90deg)" : "none"
                                      }
                                    }
                                  )
                                ]
                              }
                            ),
                            openFaq === i && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: item.a }) })
                          ]
                        },
                        item.q
                      )) })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.3 },
              className: "mt-8 rounded-xl border border-border/40 bg-card/50 p-4 text-center",
              "data-ocid": "support.emergency.section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground/60 tracking-widest uppercase mb-3", children: "Numéros d'urgence" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(EmergencyBadges, { lang })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  SupportView as default
};

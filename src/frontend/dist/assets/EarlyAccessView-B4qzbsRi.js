import { i as createLucideIcon, j as jsxRuntimeExports, f as cn, g as useLanguage, r as reactExports, B as Button, m as motion, x as Sparkles, G as Globe, E as EmergencyBadges, k as ue } from "./index-DK0SQ4gN.js";
import { A as ArrowLeft } from "./arrow-left-Db9H3144.js";
import { S as Smartphone } from "./smartphone-DyEgsi4_.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
];
const Radio = createLucideIcon("radio", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const FEATURES = [
  {
    icon: Bell,
    name: "Alertes SMS",
    desc: "Envoi d'alertes par SMS en complément de WhatsApp — pour atteindre les contacts sans smartphone.",
    status: "EN DEV",
    color: "oklch(0.55 0.22 25)"
  },
  {
    icon: Radio,
    name: "Partage de position live",
    desc: "Partagez un lien de suivi GPS en temps réel avec plusieurs proches pendant une sortie ou un déplacement.",
    status: "EN DEV",
    color: "oklch(0.55 0.22 25)"
  },
  {
    icon: Smartphone,
    name: "Application mobile native",
    desc: "Application iOS et Android avec notifications push, mode hors-ligne et accès rapide depuis l'écran d'accueil.",
    status: "BIENTÔT",
    color: "oklch(0.6 0.18 60)"
  },
  {
    icon: Layers,
    name: "Notifications push",
    desc: "Recevez une notification immédiate si un de vos contacts envoie une alerte depuis Alertes.App.",
    status: "BIENTÔT",
    color: "oklch(0.6 0.18 60)"
  },
  {
    icon: Globe,
    name: "Multi-langues",
    desc: "Interface disponible en anglais, espagnol, arabe et portugais pour une adoption internationale.",
    status: "PLANIFIÉ",
    color: "oklch(0.55 0.15 250)"
  }
];
const STATUS_STYLES = {
  "EN DEV": {
    bg: "oklch(0.55 0.22 25 / 0.12)",
    color: "oklch(0.55 0.22 25)"
  },
  BIENTÔT: {
    bg: "oklch(0.6 0.18 60 / 0.12)",
    color: "oklch(0.7 0.18 60)"
  },
  PLANIFIÉ: {
    bg: "oklch(0.55 0.15 250 / 0.12)",
    color: "oklch(0.65 0.15 250)"
  }
};
function EarlyAccessView({ onBack }) {
  const { lang } = useLanguage();
  const [feedback, setFeedback] = reactExports.useState("");
  function handleSendFeedback() {
    if (!feedback.trim()) return;
    const msg = encodeURIComponent(
      `Alertes.App — Accès Anticipé — Retour utilisateur :

${feedback}`
    );
    window.open(`https://wa.me/33684242949?text=${msg}`, "_blank");
    ue.success("Merci pour votre retour !");
    setFeedback("");
  }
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
              "data-ocid": "early_access.back.button",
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
                        Sparkles,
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
                      children: "Accès Anticipé"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8 flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold",
                    style: {
                      background: "oklch(0.55 0.22 25 / 0.12)",
                      color: "oklch(var(--alert-red))",
                      border: "1px solid oklch(var(--alert-red) / 0.3)"
                    },
                    "data-ocid": "early_access.beta.success_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-current animate-pulse" }),
                      "BÊTES EXCLUSIF — Sécurité+"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-8 leading-relaxed", children: "En tant que membre Sécurité+, vous faites partie des premiers utilisateurs à tester les fonctionnalités en développement. Votre retour nous aide directement à améliorer le produit avant le lancement officiel." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "section-label",
                    style: { color: "oklch(var(--alert-red))" },
                    children: "◆ fonctionnalités en développement"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mb-10", children: FEATURES.map((feat, i) => {
                  const Icon = feat.icon;
                  const style = STATUS_STYLES[feat.status];
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, x: -10 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: 0.1 + i * 0.07 },
                      className: "flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-card hover:border-alert-red/30 transition-colors",
                      "data-ocid": `early_access.features.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5",
                            style: {
                              background: `${feat.color} / 0.1)`.replace(")", "").replace("/ 0.1)", "/ 0.1)")
                            },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4", style: { color: feat.color } })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1 flex-wrap", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: feat.name }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "text-xs font-bold px-2 py-0.5 rounded-full",
                                style: {
                                  background: style.bg,
                                  color: style.color
                                },
                                children: feat.status
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: feat.desc })
                        ] })
                      ]
                    },
                    feat.name
                  );
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.5 },
                    className: "rounded-xl neon-border bg-card p-5",
                    "data-ocid": "early_access.feedback.panel",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Sparkles,
                          {
                            className: "w-4 h-4",
                            style: { color: "oklch(var(--alert-red))" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-sm", children: "Votre avis compte" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "Suggérez une fonctionnalité ou partagez votre retour d'expérience. Chaque message est lu par l'équipe produit." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Textarea,
                        {
                          "data-ocid": "early_access.feedback.textarea",
                          value: feedback,
                          onChange: (e) => setFeedback(e.target.value),
                          placeholder: "Je suggère... / J'aimerais que... / J'ai remarqué que...",
                          className: "mb-3 min-h-[80px] text-sm"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          "data-ocid": "early_access.feedback.submit_button",
                          className: "w-full font-bold gap-2",
                          style: {
                            background: "oklch(var(--alert-red))",
                            color: "white",
                            border: "none"
                          },
                          onClick: handleSendFeedback,
                          disabled: !feedback.trim(),
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                            "Envoyer via WhatsApp"
                          ]
                        }
                      )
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
              transition: { delay: 0.6 },
              className: "mt-8 rounded-xl border border-border/40 bg-card/50 p-4 text-center",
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
  EarlyAccessView as default
};

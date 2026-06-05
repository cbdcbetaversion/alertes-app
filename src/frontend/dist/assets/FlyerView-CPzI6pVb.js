import { g as useLanguage, r as reactExports, j as jsxRuntimeExports, B as Button, v as CreditCard, m as motion, w as Label, I as Input, D as Download, E as EmergencyBadges, k as ue } from "./index-DK0SQ4gN.js";
import { A as ArrowLeft } from "./arrow-left-Db9H3144.js";
const EMPTY_FORM = {
  prenom: "",
  nom: "",
  rio: "",
  entreprise: "",
  whatsapp: "",
  pays: ""
};
const QR_URL = "https://betasecurity.app/";
const QR_API = (size) => `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(QR_URL)}&bgcolor=0a0a0a&color=ffffff&format=png&margin=4`;
function FlyerView({ onBack }) {
  const { lang } = useLanguage();
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [isDownloading, setIsDownloading] = reactExports.useState(false);
  const previewRef = reactExports.useRef(null);
  const fullName = [form.prenom, form.nom].filter(Boolean).join(" ") || "Jean Dupont";
  const rioDisplay = form.rio || "RIO-XXXXX";
  const companyDisplay = form.entreprise || "Nom de l'entreprise";
  const whatsappDisplay = form.whatsapp || "+33 6 XX XX XX XX";
  const paysDisplay = form.pays || "France";
  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };
  const downloadCard = async () => {
    setIsDownloading(true);
    try {
      const W = 1020;
      const H = 660;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas non disponible");
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, W, H);
      const bandW = Math.round(W * 0.28);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, 0, bandW, H);
      ctx.strokeStyle = "rgba(0,0,0,0.15)";
      ctx.lineWidth = 1;
      for (let y = 0; y < H; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(bandW, y);
        ctx.stroke();
      }
      ctx.save();
      ctx.translate(bandW / 2, H / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 52px 'Arial', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("ALERTES.APP", 0, 0);
      ctx.restore();
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(W, 0);
      ctx.lineTo(W - 80, 0);
      ctx.lineTo(W, 80);
      ctx.closePath();
      ctx.fill();
      const sepX = bandW + 24;
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(sepX, 40, 3, H - 80);
      const contentX = bandW + 52;
      const contentW = W - contentX - 24;
      ctx.fillStyle = "#dc2626";
      ctx.font = "600 22px 'Arial', sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("AGENT DE SÉCURITÉ", contentX, 48);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(contentX, 80, 320, 2);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 56px 'Arial', sans-serif";
      ctx.textBaseline = "top";
      const displayName = [form.prenom, form.nom].filter(Boolean).join(" ") || "Jean Dupont";
      ctx.fillText(displayName, contentX, 104, contentW - 200);
      ctx.fillStyle = "#aaaaaa";
      ctx.font = "32px 'Courier New', monospace";
      ctx.fillText(`RIO : ${form.rio || "RIO-XXXXX"}`, contentX, 178);
      ctx.fillStyle = "#dddddd";
      ctx.font = "28px 'Arial', sans-serif";
      ctx.fillText(form.entreprise || "Nom de l'entreprise", contentX, 224);
      ctx.fillStyle = "#25D366";
      ctx.font = "26px 'Arial', sans-serif";
      ctx.fillText(`📱 ${form.whatsapp || "+33 6 XX XX XX XX"}`, contentX, 268);
      ctx.fillStyle = "#aaaaaa";
      ctx.font = "24px 'Arial', sans-serif";
      ctx.fillText(`🌍 ${form.pays || "France"}`, contentX, 308);
      const barY = H - 90;
      ctx.fillStyle = "rgba(220,38,38,0.12)";
      ctx.fillRect(bandW + 1, barY, W - bandW - 1, 90);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(bandW + 1, barY, W - bandW - 1, 2);
      ctx.fillStyle = "#888888";
      ctx.font = "22px 'Arial', sans-serif";
      ctx.textBaseline = "middle";
      ctx.fillText("Scannez pour en savoir plus", contentX, barY + 45);
      const qrSize = 180;
      const qrX = W - qrSize - 32;
      const qrY = H - qrSize - 50;
      await new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          ctx.fillStyle = "#0a0a0a";
          ctx.fillRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16);
          ctx.strokeStyle = "#dc2626";
          ctx.lineWidth = 2;
          ctx.strokeRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16);
          ctx.drawImage(img, qrX, qrY, qrSize, qrSize);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = QR_API(200);
      });
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            ue.error("Erreur lors de la génération");
            return;
          }
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          const safeName = [form.prenom, form.nom].filter(Boolean).join("_") || "agent";
          a.download = `carte_alertes_${safeName}.png`;
          a.click();
          URL.revokeObjectURL(url);
          ue.success("Carte de visite téléchargée !");
        },
        "image/png",
        1
      );
    } catch (err) {
      console.error(err);
      ue.error("Erreur lors du téléchargement");
    } finally {
      setIsDownloading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#0a0a0a] text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "border-b border-red-900/40 px-4 py-3 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: onBack,
          "data-ocid": "flyer.cancel_button",
          className: "text-red-500 hover:text-red-400 hover:bg-red-950/30 gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            "Retour"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 ml-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-5 h-5 text-red-500" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm tracking-wide", children: "Générateur de carte de visite" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "max-w-4xl mx-auto px-4 py-6 md:py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          className: "grid md:grid-cols-2 gap-8 items-start",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold tracking-tight", children: "Carte de visite agent" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-gray-400 mt-1", children: "Remplissez vos informations pour générer votre carte personnalisée." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "prenom",
                        className: "text-gray-300 text-xs uppercase tracking-wider",
                        children: "Prénom"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "prenom",
                        "data-ocid": "flyer.prenom.input",
                        placeholder: "Jean",
                        value: form.prenom,
                        onChange: handleChange("prenom"),
                        className: "bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "nom",
                        className: "text-gray-300 text-xs uppercase tracking-wider",
                        children: "Nom"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "nom",
                        "data-ocid": "flyer.nom.input",
                        placeholder: "Dupont",
                        value: form.nom,
                        onChange: handleChange("nom"),
                        className: "bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "rio",
                      className: "text-gray-300 text-xs uppercase tracking-wider",
                      children: "Numéro RIO"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "rio",
                      "data-ocid": "flyer.rio.input",
                      placeholder: "RIO-12345",
                      value: form.rio,
                      onChange: handleChange("rio"),
                      className: "bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600 font-mono"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "entreprise",
                      className: "text-gray-300 text-xs uppercase tracking-wider",
                      children: "Entreprise"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "entreprise",
                      "data-ocid": "flyer.entreprise.input",
                      placeholder: "Sécurité Pro SAS",
                      value: form.entreprise,
                      onChange: handleChange("entreprise"),
                      className: "bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "whatsapp",
                      className: "text-gray-300 text-xs uppercase tracking-wider",
                      children: "Numéro WhatsApp"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "whatsapp",
                      "data-ocid": "flyer.whatsapp.input",
                      placeholder: "+33 6 12 34 56 78",
                      value: form.whatsapp,
                      onChange: handleChange("whatsapp"),
                      className: "bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-600", children: "Inclure l'indicatif pays (ex: +33 pour la France)" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "pays",
                      className: "text-gray-300 text-xs uppercase tracking-wider",
                      children: "Pays"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "pays",
                      "data-ocid": "flyer.pays.input",
                      placeholder: "France",
                      value: form.pays,
                      onChange: handleChange("pays"),
                      className: "bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: downloadCard,
                  disabled: isDownloading,
                  "data-ocid": "flyer.primary_button",
                  className: "w-full bg-red-600 hover:bg-red-500 text-white font-semibold tracking-wide gap-2 h-11",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                    isDownloading ? "Génération en cours…" : "Télécharger la carte de visite"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-600 text-center", children: "Format PNG haute résolution • 85×55mm" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-gray-500 uppercase tracking-wider text-center", children: "Aperçu en temps réel" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: previewRef, className: "w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": "flyer.card",
                  className: "relative w-full overflow-hidden rounded-sm shadow-2xl shadow-red-950/40",
                  style: { aspectRatio: "85/55" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[#0a0a0a]" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "absolute left-0 top-0 bottom-0 bg-red-600",
                        style: { width: "28%" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "absolute inset-0 opacity-20",
                              style: {
                                backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 18px, rgba(0,0,0,0.4) 18px, rgba(0,0,0,0.4) 19px)"
                              }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-white font-bold tracking-[0.25em] whitespace-nowrap",
                              style: {
                                writingMode: "vertical-rl",
                                transform: "rotate(180deg)",
                                fontSize: "clamp(8px, 2.2vw, 16px)"
                              },
                              children: "ALERTES.APP"
                            }
                          ) })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute top-0 right-0",
                        style: {
                          width: 0,
                          height: 0,
                          borderStyle: "solid",
                          borderWidth: "0 32px 32px 0",
                          borderColor: "transparent #dc2626 transparent transparent"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute top-[8%] bottom-[8%] bg-red-600",
                        style: { left: "29.5%", width: "0.3%" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "absolute top-0 right-0 bottom-0 flex flex-col justify-between py-[5%] pr-[3%]",
                        style: { left: "31%" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-[2%]", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  className: "text-red-500 font-semibold uppercase tracking-widest",
                                  style: { fontSize: "clamp(5px, 1.1vw, 8px)" },
                                  children: "Agent de sécurité"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "div",
                                {
                                  className: "bg-red-600 mt-[2%]",
                                  style: { height: "1.5px", width: "40%" }
                                }
                              )
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "text-white font-bold leading-tight truncate",
                                style: { fontSize: "clamp(9px, 2.6vw, 18px)" },
                                children: fullName
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "text-gray-400 font-mono",
                                style: { fontSize: "clamp(4px, 1.1vw, 8px)" },
                                children: rioDisplay
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "text-gray-300",
                                style: { fontSize: "clamp(4px, 1.1vw, 8px)" },
                                children: companyDisplay
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                className: "flex items-center gap-1",
                                style: { fontSize: "clamp(4px, 1vw, 7.5px)" },
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#25D366" }, children: "📱" }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-400", children: whatsappDisplay })
                                ]
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                className: "text-gray-500",
                                style: { fontSize: "clamp(4px, 1vw, 7.5px)" },
                                children: [
                                  "🌍 ",
                                  paysDisplay
                                ]
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "text-zinc-600",
                                style: { fontSize: "clamp(3px, 0.8vw, 6px)" },
                                children: "Scannez pour en savoir plus"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "border border-red-700/50 p-[1%] bg-[#0a0a0a]",
                                style: { width: "22%" },
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "img",
                                  {
                                    src: QR_API(120),
                                    alt: "QR Code betasecurity.app",
                                    className: "w-full h-auto block",
                                    style: { imageRendering: "pixelated" }
                                  }
                                )
                              }
                            )
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute left-[29%] right-0 bottom-0",
                        style: {
                          height: "18%",
                          background: "rgba(220,38,38,0.08)",
                          borderTop: "1px solid rgba(220,38,38,0.3)"
                        }
                      }
                    )
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-zinc-700 text-center", children: "85mm × 55mm — carte de visite standard" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 rounded-xl border border-border/40 bg-card/50 p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground/60 tracking-widest uppercase mb-3", children: "Numéros d'urgence" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(EmergencyBadges, { lang })
      ] })
    ] })
  ] });
}
export {
  FlyerView as default
};

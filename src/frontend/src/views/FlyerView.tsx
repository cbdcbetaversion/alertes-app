import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CreditCard, Download } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import EmergencyBadges from "../components/EmergencyBadges";
import { useLanguage } from "../i18n/useLanguage";

interface FlyerViewProps {
  onBack: () => void;
}

interface CardForm {
  prenom: string;
  nom: string;
  rio: string;
  entreprise: string;
  whatsapp: string;
  pays: string;
}

const EMPTY_FORM: CardForm = {
  prenom: "",
  nom: "",
  rio: "",
  entreprise: "",
  whatsapp: "",
  pays: "",
};

const QR_URL = "https://betasecurity.app/";
const QR_API = (size: number) =>
  `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(QR_URL)}&bgcolor=0a0a0a&color=ffffff&format=png&margin=4`;

export default function FlyerView({ onBack }: FlyerViewProps) {
  const { lang } = useLanguage();
  const [form, setForm] = useState<CardForm>(EMPTY_FORM);
  const [isDownloading, setIsDownloading] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const fullName =
    [form.prenom, form.nom].filter(Boolean).join(" ") || "Jean Dupont";
  const rioDisplay = form.rio || "RIO-XXXXX";
  const companyDisplay = form.entreprise || "Nom de l'entreprise";
  const whatsappDisplay = form.whatsapp || "+33 6 XX XX XX XX";
  const paysDisplay = form.pays || "France";

  const handleChange =
    (field: keyof CardForm) => (e: React.ChangeEvent<HTMLInputElement>) => {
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

      // Background
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(0, 0, W, H);

      // Red left accent band
      const bandW = Math.round(W * 0.28);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, 0, bandW, H);

      // Subtle grid pattern on red band
      ctx.strokeStyle = "rgba(0,0,0,0.15)";
      ctx.lineWidth = 1;
      for (let y = 0; y < H; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(bandW, y);
        ctx.stroke();
      }

      // App title on red band — vertical
      ctx.save();
      ctx.translate(bandW / 2, H / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 52px 'Arial', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("ALERTES.APP", 0, 0);
      ctx.restore();

      // Red accent top-right corner
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(W, 0);
      ctx.lineTo(W - 80, 0);
      ctx.lineTo(W, 80);
      ctx.closePath();
      ctx.fill();

      // Thin red separator line
      const sepX = bandW + 24;
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(sepX, 40, 3, H - 80);

      const contentX = bandW + 52;
      const contentW = W - contentX - 24;

      // Security badge label
      ctx.fillStyle = "#dc2626";
      ctx.font = "600 22px 'Arial', sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("AGENT DE SÉCURITÉ", contentX, 48);

      // Thin underline
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(contentX, 80, 320, 2);

      // Full name
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 56px 'Arial', sans-serif";
      ctx.textBaseline = "top";
      const displayName =
        [form.prenom, form.nom].filter(Boolean).join(" ") || "Jean Dupont";
      ctx.fillText(displayName, contentX, 104, contentW - 200);

      // RIO number
      ctx.fillStyle = "#aaaaaa";
      ctx.font = "32px 'Courier New', monospace";
      ctx.fillText(`RIO : ${form.rio || "RIO-XXXXX"}`, contentX, 178);

      // Company
      ctx.fillStyle = "#dddddd";
      ctx.font = "28px 'Arial', sans-serif";
      ctx.fillText(form.entreprise || "Nom de l'entreprise", contentX, 224);

      // WhatsApp number
      ctx.fillStyle = "#25D366";
      ctx.font = "26px 'Arial', sans-serif";
      ctx.fillText(`📱 ${form.whatsapp || "+33 6 XX XX XX XX"}`, contentX, 268);

      // Country
      ctx.fillStyle = "#aaaaaa";
      ctx.font = "24px 'Arial', sans-serif";
      ctx.fillText(`🌍 ${form.pays || "France"}`, contentX, 308);

      // Bottom info bar
      const barY = H - 90;
      ctx.fillStyle = "rgba(220,38,38,0.12)";
      ctx.fillRect(bandW + 1, barY, W - bandW - 1, 90);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(bandW + 1, barY, W - bandW - 1, 2);

      ctx.fillStyle = "#888888";
      ctx.font = "22px 'Arial', sans-serif";
      ctx.textBaseline = "middle";
      ctx.fillText("Scannez pour en savoir plus", contentX, barY + 45);

      // QR code
      const qrSize = 180;
      const qrX = W - qrSize - 32;
      const qrY = H - qrSize - 50;

      await new Promise<void>((resolve) => {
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
            toast.error("Erreur lors de la génération");
            return;
          }
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          const safeName =
            [form.prenom, form.nom].filter(Boolean).join("_") || "agent";
          a.download = `carte_alertes_${safeName}.png`;
          a.click();
          URL.revokeObjectURL(url);
          toast.success("Carte de visite téléchargée !");
        },
        "image/png",
        1.0,
      );
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors du téléchargement");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-red-900/40 px-4 py-3 flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          data-ocid="flyer.cancel_button"
          className="text-red-500 hover:text-red-400 hover:bg-red-950/30 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Button>
        <div className="flex items-center gap-2 ml-2">
          <CreditCard className="w-5 h-5 text-red-500" />
          <span className="font-semibold text-sm tracking-wide">
            Générateur de carte de visite
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 gap-8 items-start"
        >
          {/* Form */}
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Carte de visite agent
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Remplissez vos informations pour générer votre carte
                personnalisée.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="prenom"
                    className="text-gray-300 text-xs uppercase tracking-wider"
                  >
                    Prénom
                  </Label>
                  <Input
                    id="prenom"
                    data-ocid="flyer.prenom.input"
                    placeholder="Jean"
                    value={form.prenom}
                    onChange={handleChange("prenom")}
                    className="bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="nom"
                    className="text-gray-300 text-xs uppercase tracking-wider"
                  >
                    Nom
                  </Label>
                  <Input
                    id="nom"
                    data-ocid="flyer.nom.input"
                    placeholder="Dupont"
                    value={form.nom}
                    onChange={handleChange("nom")}
                    className="bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="rio"
                  className="text-gray-300 text-xs uppercase tracking-wider"
                >
                  Numéro RIO
                </Label>
                <Input
                  id="rio"
                  data-ocid="flyer.rio.input"
                  placeholder="RIO-12345"
                  value={form.rio}
                  onChange={handleChange("rio")}
                  className="bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="entreprise"
                  className="text-gray-300 text-xs uppercase tracking-wider"
                >
                  Entreprise
                </Label>
                <Input
                  id="entreprise"
                  data-ocid="flyer.entreprise.input"
                  placeholder="Sécurité Pro SAS"
                  value={form.entreprise}
                  onChange={handleChange("entreprise")}
                  className="bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="whatsapp"
                  className="text-gray-300 text-xs uppercase tracking-wider"
                >
                  Numéro WhatsApp
                </Label>
                <Input
                  id="whatsapp"
                  data-ocid="flyer.whatsapp.input"
                  placeholder="+33 6 12 34 56 78"
                  value={form.whatsapp}
                  onChange={handleChange("whatsapp")}
                  className="bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                />
                <p className="text-xs text-zinc-600">
                  Inclure l&apos;indicatif pays (ex: +33 pour la France)
                </p>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="pays"
                  className="text-gray-300 text-xs uppercase tracking-wider"
                >
                  Pays
                </Label>
                <Input
                  id="pays"
                  data-ocid="flyer.pays.input"
                  placeholder="France"
                  value={form.pays}
                  onChange={handleChange("pays")}
                  className="bg-zinc-900 border-zinc-700 focus:border-red-600 text-white placeholder:text-zinc-600"
                />
              </div>
            </div>

            <Button
              onClick={downloadCard}
              disabled={isDownloading}
              data-ocid="flyer.primary_button"
              className="w-full bg-red-600 hover:bg-red-500 text-white font-semibold tracking-wide gap-2 h-11"
            >
              <Download className="w-4 h-4" />
              {isDownloading
                ? "Génération en cours…"
                : "Télécharger la carte de visite"}
            </Button>

            <p className="text-xs text-zinc-600 text-center">
              Format PNG haute résolution &bull; 85&times;55mm
            </p>
          </div>

          {/* Live preview */}
          <div className="space-y-3">
            <p className="text-xs text-gray-500 uppercase tracking-wider text-center">
              Aperçu en temps réel
            </p>
            <div ref={previewRef} className="w-full">
              {/* Aspect ratio 85:55 */}
              <div
                data-ocid="flyer.card"
                className="relative w-full overflow-hidden rounded-sm shadow-2xl shadow-red-950/40"
                style={{ aspectRatio: "85/55" }}
              >
                {/* Background */}
                <div className="absolute inset-0 bg-[#0a0a0a]" />

                {/* Red left band */}
                <div
                  className="absolute left-0 top-0 bottom-0 bg-red-600"
                  style={{ width: "28%" }}
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 18px, rgba(0,0,0,0.4) 18px, rgba(0,0,0,0.4) 19px)",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className="text-white font-bold tracking-[0.25em] whitespace-nowrap"
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                        fontSize: "clamp(8px, 2.2vw, 16px)",
                      }}
                    >
                      ALERTES.APP
                    </span>
                  </div>
                </div>

                {/* Red corner accent top-right */}
                <div
                  className="absolute top-0 right-0"
                  style={{
                    width: 0,
                    height: 0,
                    borderStyle: "solid",
                    borderWidth: "0 32px 32px 0",
                    borderColor: "transparent #dc2626 transparent transparent",
                  }}
                />

                {/* Thin red separator */}
                <div
                  className="absolute top-[8%] bottom-[8%] bg-red-600"
                  style={{ left: "29.5%", width: "0.3%" }}
                />

                {/* Content area */}
                <div
                  className="absolute top-0 right-0 bottom-0 flex flex-col justify-between py-[5%] pr-[3%]"
                  style={{ left: "31%" }}
                >
                  <div className="space-y-[2%]">
                    {/* Badge */}
                    <div>
                      <span
                        className="text-red-500 font-semibold uppercase tracking-widest"
                        style={{ fontSize: "clamp(5px, 1.1vw, 8px)" }}
                      >
                        Agent de sécurité
                      </span>
                      <div
                        className="bg-red-600 mt-[2%]"
                        style={{ height: "1.5px", width: "40%" }}
                      />
                    </div>

                    {/* Name */}
                    <div
                      className="text-white font-bold leading-tight truncate"
                      style={{ fontSize: "clamp(9px, 2.6vw, 18px)" }}
                    >
                      {fullName}
                    </div>

                    {/* RIO */}
                    <div
                      className="text-gray-400 font-mono"
                      style={{ fontSize: "clamp(4px, 1.1vw, 8px)" }}
                    >
                      {rioDisplay}
                    </div>

                    {/* Company */}
                    <div
                      className="text-gray-300"
                      style={{ fontSize: "clamp(4px, 1.1vw, 8px)" }}
                    >
                      {companyDisplay}
                    </div>

                    {/* WhatsApp */}
                    <div
                      className="flex items-center gap-1"
                      style={{ fontSize: "clamp(4px, 1vw, 7.5px)" }}
                    >
                      <span style={{ color: "#25D366" }}>&#x1F4F1;</span>
                      <span className="text-green-400">{whatsappDisplay}</span>
                    </div>

                    {/* Country */}
                    <div
                      className="text-gray-500"
                      style={{ fontSize: "clamp(4px, 1vw, 7.5px)" }}
                    >
                      &#x1F30D; {paysDisplay}
                    </div>
                  </div>

                  {/* Bottom row: hint + QR */}
                  <div className="flex items-end justify-between">
                    <span
                      className="text-zinc-600"
                      style={{ fontSize: "clamp(3px, 0.8vw, 6px)" }}
                    >
                      Scannez pour en savoir plus
                    </span>
                    <div
                      className="border border-red-700/50 p-[1%] bg-[#0a0a0a]"
                      style={{ width: "22%" }}
                    >
                      <img
                        src={QR_API(120)}
                        alt="QR Code betasecurity.app"
                        className="w-full h-auto block"
                        style={{ imageRendering: "pixelated" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom bar overlay */}
                <div
                  className="absolute left-[29%] right-0 bottom-0"
                  style={{
                    height: "18%",
                    background: "rgba(220,38,38,0.08)",
                    borderTop: "1px solid rgba(220,38,38,0.3)",
                  }}
                />
              </div>
            </div>
            <p className="text-xs text-zinc-700 text-center">
              85mm &times; 55mm &mdash; carte de visite standard
            </p>
          </div>
        </motion.div>
        {/* Numéros d'urgence */}
        <div className="mt-6 rounded-xl border border-border/40 bg-card/50 p-4 text-center">
          <p className="text-xs font-mono text-muted-foreground/60 tracking-widest uppercase mb-3">
            Numéros d'urgence
          </p>
          <EmergencyBadges lang={lang} />
        </div>
      </main>
    </div>
  );
}

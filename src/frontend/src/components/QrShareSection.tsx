import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  Copy,
  Download,
  FileDown,
  QrCode,
  Share2,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const APP_URL = "https://betasecurity.app/";
const QR_IMG_URL = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(APP_URL)}&bgcolor=ffffff&color=1a1a1a&format=png&margin=4`;

const HINTS = [
  "Partagez le lien d'accès — l'application s'active en 30 secondes sur n'importe quel appareil.",
  "Envoyez le QR code à un proche pour qu'il puisse activer sa protection immédiatement.",
  "Aucun téléchargement requis — une simple ouverture dans le navigateur suffit.",
];

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const words = text.split(" ");
  let line = "";
  let currentY = y;
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export default function QrShareSection() {
  const [copied, setCopied] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(APP_URL).then(() => {
      setCopied(true);
      toast.success("Lien copié !");
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleDownload = async () => {
    try {
      const img = imgRef.current;
      if (!img) return;
      const canvas = document.createElement("canvas");
      canvas.width = 180;
      canvas.height = 180;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 180, 180);
      ctx.drawImage(img, 0, 0, 180, 180);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "alertes-app-qrcode.png";
        a.click();
        URL.revokeObjectURL(url);
        toast.success("QR code téléchargé !");
      }, "image/png");
    } catch {
      toast.error("Erreur lors du téléchargement");
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Alertes.App",
          text: "Protection personnelle GPS — Envoyez votre position en 1 appui via WhatsApp",
          url: APP_URL,
        });
      } catch {
        // user cancelled
      }
    } else {
      handleCopyLink();
    }
  };

  const handleDownloadPresentationCard = async () => {
    try {
      const qrImg = new Image();
      qrImg.crossOrigin = "anonymous";

      await new Promise<void>((resolve, reject) => {
        qrImg.onload = () => resolve();
        qrImg.onerror = reject;
        qrImg.src = QR_IMG_URL;
      });

      const canvas = document.createElement("canvas");
      canvas.width = 800;
      canvas.height = 500;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Background
      ctx.fillStyle = "#0d0d0f";
      ctx.fillRect(0, 0, 800, 500);

      // Subtle red gradient glow top-left
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 320);
      glow.addColorStop(0, "rgba(220,38,38,0.18)");
      glow.addColorStop(1, "rgba(220,38,38,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 800, 500);

      // Red top border line
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, 0, 800, 3);

      // Title "Alertes.App"
      ctx.fillStyle = "#ffffff";
      ctx.font =
        "bold 36px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      ctx.fillText("Alertes.App", 48, 72);

      // Badge produit numérique
      ctx.fillStyle = "#5eead4";
      ctx.font =
        "bold 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      ctx.fillText("PRODUIT NUMÉRIQUE FRANÇAIS 🇫🇷", 48, 100);

      // Description
      ctx.fillStyle = "#e5e7eb";
      ctx.font =
        "16px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      wrapText(
        ctx,
        "Envoyez votre position GPS exacte à vos proches en un seul geste, directement via WhatsApp.",
        48,
        140,
        420,
        26,
      );

      // Key points
      const points = [
        "Alerte GPS en 1 appui",
        "Fonctionne avec WhatsApp",
        "Sans inscription requise",
        "3 alertes gratuites d'essai",
        "Suivi GPS en temps réel inclus",
      ];
      ctx.font =
        "15px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      let pointY = 210;
      for (const pt of points) {
        // Checkmark
        ctx.fillStyle = "#22c55e";
        ctx.font =
          "bold 15px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.fillText("✓", 48, pointY);
        ctx.fillStyle = "#d1d5db";
        ctx.font =
          "15px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.fillText(pt, 70, pointY);
        pointY += 30;
      }

      // QR Code — right side, centered vertically
      const qrSize = 180;
      const qrX = 800 - qrSize - 60;
      const qrY = (500 - qrSize) / 2 - 20;

      // White background for QR
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      const radius = 12;
      const rx = qrX - 12;
      const ry = qrY - 12;
      const rw = qrSize + 24;
      const rh = qrSize + 24;
      ctx.moveTo(rx + radius, ry);
      ctx.lineTo(rx + rw - radius, ry);
      ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + radius);
      ctx.lineTo(rx + rw, ry + rh - radius);
      ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - radius, ry + rh);
      ctx.lineTo(rx + radius, ry + rh);
      ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - radius);
      ctx.lineTo(rx, ry + radius);
      ctx.quadraticCurveTo(rx, ry, rx + radius, ry);
      ctx.closePath();
      ctx.fill();

      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

      // "Scannez le QR code" label under QR
      ctx.fillStyle = "#9ca3af";
      ctx.font =
        "11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Scannez pour accéder", qrX + qrSize / 2, qrY + qrSize + 28);
      ctx.fillText("à l'application", qrX + qrSize / 2, qrY + qrSize + 43);
      ctx.textAlign = "left";

      // URL in red
      ctx.fillStyle = "#dc2626";
      ctx.font =
        "bold 15px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      ctx.fillText("betasecurity.app", 48, 420);

      // Divider line
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(48, 440, 700, 1);

      // Footer
      ctx.fillStyle = "#6b7280";
      ctx.font =
        "12px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      ctx.fillText(
        "Sécurité personnelle · Digital Agency, Évian-les-Bains",
        48,
        468,
      );

      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "alertes-app-presentation.png";
        a.click();
        URL.revokeObjectURL(url);
        toast.success("Fiche téléchargée !");
      }, "image/png");
    } catch {
      toast.error("Erreur lors du téléchargement de la fiche");
    }
  };

  return (
    <section className="mb-16" id="share" data-ocid="landing.share.section">
      <div className="flex items-center gap-2 mb-2">
        <QrCode className="w-5 h-5 text-alert-red flex-shrink-0" />
        <h2 className="text-xl font-bold">Partager l'application</h2>
      </div>
      <p className="text-sm text-muted-foreground mb-6">
        Partagez votre lien d'accès. L'application s'active en 30 secondes sur
        n'importe quel appareil, sans téléchargement.
      </p>

      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
        {/* QR Code */}
        <div
          className="flex-shrink-0 p-4 rounded-2xl neon-border bg-white"
          style={{
            boxShadow:
              "0 0 40px oklch(var(--alert-red) / 0.15), 0 8px 32px rgba(0,0,0,0.2)",
          }}
          data-ocid="landing.share.canvas_target"
        >
          <img
            ref={imgRef}
            src={QR_IMG_URL}
            alt="QR Code Alertes.App"
            width={180}
            height={180}
            crossOrigin="anonymous"
            style={{ display: "block", imageRendering: "pixelated" }}
          />
        </div>

        {/* Info + actions */}
        <div className="flex flex-col gap-4 flex-1 w-full">
          {/* URL display */}
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-card neon-border">
            <span
              className="coords-text text-xs flex-1 truncate"
              style={{ color: "oklch(var(--alert-red))" }}
            >
              {APP_URL}
            </span>
            <Button
              data-ocid="landing.share.copy.button"
              variant="ghost"
              size="sm"
              onClick={handleCopyLink}
              className="h-7 px-3 text-xs flex-shrink-0 hover:text-alert-red hover:bg-alert-red/10"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-3 h-3 mr-1.5" />
                  Copié !
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 mr-1.5" />
                  Copier
                </>
              )}
            </Button>
          </div>

          {/* Usage hints */}
          <ul className="space-y-2">
            {HINTS.map((hint, idx) => (
              <li
                key={hint}
                className="flex items-start gap-2 text-xs text-muted-foreground"
                data-ocid={`landing.share.hint.item.${idx + 1}`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0"
                  style={{ background: "oklch(var(--alert-red))" }}
                />
                {hint}
              </li>
            ))}
          </ul>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-2 mt-auto">
            <Button
              data-ocid="landing.share.download.button"
              onClick={handleDownload}
              variant="outline"
              size="sm"
              className="flex-1 h-9 text-xs font-semibold border-border/60 hover:border-alert-red/50 hover:bg-alert-red/5 hover:text-alert-red"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Télécharger le QR code
            </Button>
            <Button
              data-ocid="landing.share.share.button"
              onClick={handleNativeShare}
              size="sm"
              className="flex-1 h-9 text-xs font-bold"
              style={{
                background: "oklch(var(--alert-red))",
                color: "white",
                border: "1px solid oklch(var(--alert-red-glow) / 0.5)",
                boxShadow: "0 0 16px oklch(var(--alert-red) / 0.25)",
              }}
            >
              <Share2 className="w-3.5 h-3.5 mr-1.5" />
              Partager le lien
            </Button>
          </div>
          <Button
            data-ocid="landing.share.presentation.download.button"
            onClick={handleDownloadPresentationCard}
            variant="ghost"
            size="sm"
            className="w-full h-9 text-xs border border-border/40 hover:border-alert-red/40 hover:text-alert-red"
          >
            <FileDown className="w-3.5 h-3.5 mr-1.5" />
            Télécharger la fiche de présentation
          </Button>
        </div>
      </div>
    </section>
  );
}

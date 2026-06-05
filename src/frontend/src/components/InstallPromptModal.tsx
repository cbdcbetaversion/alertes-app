import { Button } from "@/components/ui/button";
import { Download, Smartphone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useInstallPrompt } from "../hooks/useInstallPrompt";

interface InstallPromptModalProps {
  open: boolean;
  onClose: () => void;
  trackingUrl?: string;
}

export default function InstallPromptModal({
  open,
  onClose,
  trackingUrl,
}: InstallPromptModalProps) {
  const { isInstallable, isInstalled, promptInstall } = useInstallPrompt();

  const handleInstall = async () => {
    const accepted = await promptInstall();
    if (accepted) {
      onClose();
    }
  };

  if (isInstalled) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="install-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-4 sm:pb-0"
          style={{ background: "rgba(0,0,0,0.75)" }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          data-ocid="install.modal"
        >
          <motion.div
            key="install-card"
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="w-full max-w-sm rounded-2xl neon-border bg-card p-5 relative"
            style={{ borderColor: "oklch(var(--alert-red) / 0.3)" }}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:bg-border/40 transition-colors"
              aria-label="Fermer"
              data-ocid="install.close_button"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "oklch(var(--alert-red) / 0.12)",
                  border: "1px solid oklch(var(--alert-red) / 0.3)",
                }}
              >
                <Smartphone
                  className="w-5 h-5"
                  style={{ color: "oklch(var(--alert-red))" }}
                />
              </div>
              <div>
                <p
                  className="section-label"
                  style={{ color: "oklch(var(--alert-red))" }}
                >
                  ◆ accès instantané
                </p>
                <h2 className="font-bold text-base text-foreground leading-tight">
                  Vous aimez Alertes.App ?
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
              Installez l'app sur votre écran d'accueil pour un accès{" "}
              <span className="font-semibold text-foreground">instantané</span>{" "}
              en cas d'urgence — sans passer par le navigateur.
            </p>

            {/* Suivi en cours button — only if trackingUrl is provided */}
            {trackingUrl && (
              <a
                href={trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="install.tracking.button"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border font-bold text-sm mb-4 transition-all hover:opacity-90"
                style={{
                  borderColor: "oklch(var(--alert-red) / 0.5)",
                  background: "oklch(var(--alert-red) / 0.08)",
                  color: "oklch(var(--alert-red))",
                }}
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ background: "oklch(var(--alert-red))" }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2 w-2"
                    style={{ background: "oklch(var(--alert-red))" }}
                  />
                </span>
                Voir le suivi en cours →
              </a>
            )}

            {/* Manual instructions */}
            <div
              className="rounded-xl p-4 mb-4 space-y-3"
              style={{
                background: "oklch(var(--alert-red) / 0.05)",
                border: "1px solid oklch(var(--alert-red) / 0.15)",
              }}
            >
              <p
                className="section-label"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                ◆ installation manuelle
              </p>

              <div className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    background: "oklch(0.4 0.05 240)",
                    color: "oklch(0.9 0 0)",
                  }}
                >
                  A
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Android (Chrome)
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Menu <span className="font-mono text-foreground">⋮</span> →
                    « Ajouter à l'écran d'accueil »
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    background: "oklch(0.55 0.05 30)",
                    color: "oklch(0.98 0 0)",
                  }}
                >
                  i
                </span>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    iOS (Safari)
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Bouton Partager{" "}
                    <span className="font-mono text-foreground">↑</span> → « Sur
                    l'écran d'accueil »
                  </p>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col gap-2">
              {isInstallable && (
                <Button
                  onClick={handleInstall}
                  className="w-full font-bold text-sm h-11"
                  style={{
                    background: "oklch(var(--alert-red))",
                    color: "white",
                    boxShadow: "0 0 20px oklch(var(--alert-red) / 0.35)",
                  }}
                  data-ocid="install.primary_button"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Installer maintenant
                </Button>
              )}
              <Button
                variant="ghost"
                onClick={onClose}
                className="w-full text-sm h-10 text-muted-foreground hover:text-foreground"
                data-ocid="install.cancel_button"
              >
                Plus tard
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

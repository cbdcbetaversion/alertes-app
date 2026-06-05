import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CheckCircle,
  Copy,
  Download,
  KeyRound,
  Lock,
  Trash2,
  Unlock,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { backendInterface } from "../backend.d";
import { useAlertQuota } from "../hooks/useAlertQuota";
import { PLANS, getPaypalUrl } from "../plans";

const STORAGE_KEY = "alertes_activated_code";

interface SavedCode {
  code: string;
  plan: string;
}

const BLURRED_CODES = ["ESNT-XXXX-2026", "PRO0-XXXX-2026", "SECU-XXXX-2026"];

interface Props {
  actor: backendInterface | null;
}

export default function CodeVaultSection({ actor }: Props) {
  const { validateCode } = useAlertQuota();
  const [inputCode, setInputCode] = useState("");
  const [isActivating, setIsActivating] = useState(false);
  const [savedCode, setSavedCode] = useState<SavedCode | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSavedCode(JSON.parse(raw) as SavedCode);
    } catch {
      /* ignore */
    }
  }, []);

  async function handleActivate() {
    const code = inputCode.trim().toUpperCase();
    if (!code) return;
    setIsActivating(true);
    try {
      const result = await validateCode(code, actor);
      if (result.ok) {
        const entry: SavedCode = { code, plan: result.plan };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
        setSavedCode(entry);
        setInputCode("");
        toast.success("Code activé avec succès !");
      } else {
        toast.error("Code invalide ou déjà utilisé.");
      }
    } catch {
      toast.error("Erreur lors de la vérification du code.");
    } finally {
      setIsActivating(false);
    }
  }

  function handleCopy() {
    if (!savedCode) return;
    navigator.clipboard.writeText(savedCode.code).then(() => {
      setCopied(true);
      toast.success("Code copié !");
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleDownload() {
    if (!savedCode) return;
    const content = `Alertes.App — Code d'activation

Code : ${savedCode.code}
Formule : ${savedCode.plan}
Date de téléchargement : ${new Date().toLocaleString("fr-FR")}

Conservez ce code précieusement. Il vous permet d'activer ou réactiver votre abonnement Alertes.App.
Site : https://betasecurity.app/`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `alertes-app-code-${savedCode.plan}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleClear() {
    localStorage.removeItem(STORAGE_KEY);
    setSavedCode(null);
    toast("Code supprimé.");
  }

  return (
    <section
      className="mb-8"
      data-ocid="codevault.section"
      style={{ fontFamily: "Sora, sans-serif" }}
    >
      {/* Titre */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <KeyRound
            className="w-4 h-4"
            style={{ color: "oklch(var(--alert-red))" }}
          />
          <h2 className="text-lg font-bold">Vos codes d'accès</h2>
        </div>
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-medium"
          style={{
            borderColor: "oklch(0.55 0.18 250 / 0.4)",
            color: "oklch(0.65 0.15 250)",
            background: "oklch(0.55 0.18 250 / 0.07)",
          }}
        >
          🔒 Paiement sécurisé PayPal
        </span>
      </div>

      {/* Cartes plans */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        {PLANS.map((plan, i) => {
          const Icon = plan.icon;
          const paypalUrl = getPaypalUrl(
            plan.amount,
            `Alertes.App — Formule ${plan.name} (1 an)`,
          );
          return (
            <div
              key={plan.key}
              className="relative rounded-xl neon-border bg-card p-4 flex flex-col gap-2"
              style={{
                boxShadow: plan.popular
                  ? "0 0 20px oklch(var(--alert-red) / 0.15)"
                  : undefined,
              }}
              data-ocid={`codevault.plan.item.${i + 1}`}
            >
              {plan.popular && (
                <span
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{
                    background: "oklch(var(--alert-red))",
                    color: "white",
                  }}
                >
                  Populaire
                </span>
              )}
              <div className="flex items-center gap-2">
                <Icon
                  className="w-4 h-4"
                  style={{ color: "oklch(var(--alert-red))" }}
                />
                <span className="font-bold text-sm">{plan.name}</span>
              </div>
              <div
                className="font-black text-lg"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                {plan.price} €
                <span className="text-xs font-normal text-muted-foreground">
                  /an
                </span>
              </div>
              {/* Code flouté */}
              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-background/60 border border-border/40">
                <Lock className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                <span
                  className="font-mono text-xs tracking-widest select-none text-foreground"
                  style={{ filter: "blur(5px)", userSelect: "none" }}
                  aria-hidden="true"
                >
                  {BLURRED_CODES[i]}
                </span>
              </div>
              <a
                href={paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid={`codevault.plan.button.${i + 1}`}
              >
                <Button
                  size="sm"
                  className="w-full h-8 text-xs font-bold mt-1"
                  style={{
                    background: "oklch(var(--alert-red))",
                    color: "white",
                    border: "none",
                  }}
                >
                  Payer {plan.price} € / an
                </Button>
              </a>
            </div>
          );
        })}
      </div>

      {/* Activation code */}
      {!savedCode ? (
        <div
          className="rounded-xl border border-border/50 bg-card/50 p-4"
          data-ocid="codevault.activate.panel"
        >
          <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1.5">
            <KeyRound className="w-3.5 h-3.5" />
            Vous avez reçu un code après paiement ?
          </p>
          <div className="flex gap-2">
            <Input
              data-ocid="codevault.code.input"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && handleActivate()}
              placeholder="Ex : ESNT-ABCD-2026"
              className="h-9 font-mono text-sm uppercase tracking-widest"
              maxLength={20}
            />
            <Button
              data-ocid="codevault.activate.button"
              size="sm"
              className="h-9 px-4 font-bold text-xs whitespace-nowrap"
              style={{
                background: "oklch(var(--alert-red))",
                color: "white",
                border: "none",
              }}
              onClick={handleActivate}
              disabled={isActivating || !inputCode.trim()}
            >
              {isActivating ? "Vérification..." : "Activer"}
            </Button>
          </div>
        </div>
      ) : (
        /* Code révélé */
        <div
          className="rounded-xl border neon-border bg-card p-4"
          data-ocid="codevault.revealed.panel"
          style={{ boxShadow: "0 0 20px oklch(var(--alert-red) / 0.1)" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Unlock
              className="w-4 h-4"
              style={{ color: "oklch(0.65 0.2 150)" }}
            />
            <span
              className="text-xs font-semibold"
              style={{ color: "oklch(0.65 0.2 150)" }}
            >
              Code activé — Formule{" "}
              <span className="capitalize">
                {savedCode.plan.replace("_", " ")}
              </span>
            </span>
            <CheckCircle
              className="w-3.5 h-3.5 ml-auto"
              style={{ color: "oklch(0.65 0.2 150)" }}
            />
          </div>
          <div
            className="font-mono text-base sm:text-lg font-black tracking-widest text-center py-3 px-4 rounded-lg bg-background/70 border border-border/50 mb-3"
            style={{ color: "oklch(var(--alert-red))" }}
            data-ocid="codevault.code.panel"
          >
            {savedCode.code}
          </div>
          <div className="flex gap-2">
            <Button
              data-ocid="codevault.copy.button"
              size="sm"
              variant="outline"
              className="flex-1 h-8 text-xs font-bold gap-1.5"
              onClick={handleCopy}
            >
              {copied ? (
                <CheckCircle className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copied ? "Copié !" : "Copier"}
            </Button>
            <Button
              data-ocid="codevault.download.button"
              size="sm"
              variant="outline"
              className="flex-1 h-8 text-xs font-bold gap-1.5"
              onClick={handleDownload}
            >
              <Download className="w-3.5 h-3.5" />
              Télécharger
            </Button>
            <Button
              data-ocid="codevault.delete.button"
              size="sm"
              variant="outline"
              className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
              onClick={handleClear}
              title="Supprimer le code sauvegardé"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

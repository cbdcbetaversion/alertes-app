import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CheckCircle,
  Copy,
  Crown,
  Download,
  KeyRound,
  Lock,
  Trash2,
  Unlock,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { backendInterface } from "../backend.d";
import { useAlertQuota } from "../hooks/useAlertQuota";
import { PLANS, getPaypalUrl } from "../plans";
import PlanDetailModal from "./PlanDetailModal";

const STORAGE_KEY = "alertes_activated_code";
const BLURRED_CODES = ["ESNT-XXXX-2026", "PRO0-XXXX-2026", "SECU-XXXX-2026"];

interface SavedCode {
  code: string;
  plan: string;
}

interface SubscriptionSectionProps {
  actor: backendInterface | null;
  onPlanClick?: (key: string) => void;
}

export default function SubscriptionSection({
  actor,
  onPlanClick,
}: SubscriptionSectionProps) {
  const { validateCode } = useAlertQuota();
  const [inputCode, setInputCode] = useState("");
  const [isActivating, setIsActivating] = useState(false);
  const [savedCode, setSavedCode] = useState<SavedCode | null>(null);
  const [copied, setCopied] = useState(false);
  const [selectedPlanKey, setSelectedPlanKey] = useState<string | null>(null);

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
    const content = `Alertes.App — Code d'activation\n\nCode : ${savedCode.code}\nFormule : ${savedCode.plan}\nDate : ${new Date().toLocaleString("fr-FR")}\n\nConservez ce code précieusement.\nSite : https://betasecurity.app/`;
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

  const handleCardClick = (planKey: string) => {
    if (onPlanClick) {
      onPlanClick(planKey);
    } else {
      setSelectedPlanKey(planKey);
    }
  };

  const selectedPlan = selectedPlanKey
    ? (PLANS.find((p) => p.key === selectedPlanKey) ?? null)
    : null;

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="mb-16"
        data-ocid="subscription.section"
      >
        {/* Outer container */}
        <div
          className="rounded-2xl neon-border bg-card overflow-hidden"
          style={{
            boxShadow:
              "0 0 40px oklch(var(--alert-red) / 0.1), 0 8px 32px rgba(0,0,0,0.15)",
          }}
        >
          {/* Header */}
          <div
            className="px-6 pt-8 pb-6"
            style={{
              background:
                "radial-gradient(ellipse at top, oklch(var(--alert-red) / 0.06) 0%, transparent 70%)",
            }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className="section-label"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                ◆ abonnements annuels
              </span>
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

            <h2
              className="text-2xl sm:text-3xl font-black mb-2"
              style={{ fontFamily: "Bricolage Grotesque, sans-serif" }}
            >
              Choisissez votre formule
            </h2>
            <p className="text-sm text-muted-foreground max-w-md">
              Démarrez gratuitement avec 3 alertes d'essai. Passez à un
              abonnement pour une protection sans limite.
            </p>
          </div>

          {/* Plan cards */}
          <div className="px-6 pb-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {PLANS.map((plan, i) => {
                const PlanIcon = plan.icon;
                return (
                  <motion.div
                    key={plan.key}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75 + i * 0.08, duration: 0.4 }}
                    className={`relative rounded-xl p-5 flex flex-col gap-3 cursor-pointer transition-all hover:scale-[1.03] ${
                      plan.popular
                        ? "neon-border"
                        : "border border-border/50 hover:border-alert-red/40"
                    }`}
                    style={{
                      background: plan.popular
                        ? "radial-gradient(ellipse at top, oklch(var(--alert-red) / 0.08) 0%, transparent 70%), oklch(var(--card))"
                        : "oklch(var(--card))",
                      boxShadow: plan.popular
                        ? "0 0 20px oklch(var(--alert-red) / 0.15)"
                        : undefined,
                    }}
                    onClick={() => handleCardClick(plan.key)}
                    data-ocid={`subscription.pricing.${plan.key}.card`}
                  >
                    {plan.popular && (
                      <span
                        className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-0.5 rounded-full whitespace-nowrap"
                        style={{
                          background: "oklch(var(--alert-red))",
                          color: "white",
                        }}
                      >
                        ⭐ Populaire
                      </span>
                    )}

                    <div
                      className="flex items-center gap-2"
                      style={{ color: "oklch(var(--alert-red))" }}
                    >
                      <PlanIcon className="w-4 h-4" />
                      <span
                        className="font-bold text-sm"
                        style={{
                          fontFamily: "Bricolage Grotesque, sans-serif",
                        }}
                      >
                        {plan.name}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-1">
                      <span
                        className="text-2xl font-black"
                        style={{
                          color: "oklch(var(--alert-red))",
                          fontFamily: "Bricolage Grotesque, sans-serif",
                        }}
                      >
                        {plan.price} €
                      </span>
                      <span className="text-xs text-muted-foreground">
                        / an
                      </span>
                    </div>

                    {/* Blurred code preview */}
                    <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-background/60 border border-border/40">
                      <Lock className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                      <span
                        className="font-mono text-xs tracking-widest select-none text-foreground"
                        style={{ filter: "blur(4px)", userSelect: "none" }}
                        aria-hidden="true"
                      >
                        {BLURRED_CODES[i]}
                      </span>
                    </div>

                    <ul className="flex flex-col gap-1.5 flex-1">
                      {plan.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-xs text-muted-foreground"
                        >
                          <CheckCircle
                            className="w-3.5 h-3.5 mt-0.5 flex-shrink-0"
                            style={{ color: "oklch(0.65 0.2 150)" }}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <a
                      href={getPaypalUrl(
                        plan.amount,
                        `Alertes.App — Formule ${plan.name} (1 an)`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      data-ocid={`subscription.pricing.${plan.key}.button`}
                    >
                      <Button
                        size="sm"
                        className="w-full h-8 text-xs font-bold mt-1"
                        style={{
                          background: plan.popular
                            ? "oklch(var(--alert-red))"
                            : "transparent",
                          color: plan.popular
                            ? "white"
                            : "oklch(var(--foreground))",
                          border: plan.popular
                            ? "none"
                            : "1px solid oklch(var(--alert-red) / 0.5)",
                        }}
                      >
                        Payer {plan.price} € / an
                      </Button>
                    </a>
                  </motion.div>
                );
              })}
            </div>

            {/* Trust badges */}
            <div className="flex flex-col items-center gap-2 text-center mb-6">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 text-sm font-medium"
                style={{ color: "oklch(0.65 0.15 250)" }}
              >
                🇫🇷 Produit numérique français — Conforme au droit français du
                numérique
              </div>
              <p className="text-xs text-muted-foreground/60">
                Paiement sécurisé via PayPal · Facturation annuelle · Résiliable
                à tout moment
              </p>
              <p className="text-xs text-muted-foreground/50">
                Siège social : Digital Agency — Évian-les-Bains, France
              </p>
            </div>

            {/* Separator */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-alert-red/30 to-transparent" />
              <div className="flex items-center gap-2">
                <KeyRound
                  className="w-3.5 h-3.5"
                  style={{ color: "oklch(var(--alert-red))" }}
                />
                <span
                  className="section-label"
                  style={{ color: "oklch(var(--alert-red))" }}
                >
                  vos clés d'accès
                </span>
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-alert-red/30 to-transparent" />
            </div>

            {/* Code activation */}
            {!savedCode ? (
              <div
                className="rounded-xl border border-border/50 bg-background/40 p-4"
                data-ocid="subscription.activate.panel"
              >
                <p className="text-xs text-muted-foreground mb-3 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5" />
                  Après paiement PayPal, saisissez votre code pour activer votre
                  abonnement immédiatement.
                </p>
                <div className="flex gap-2">
                  <Input
                    data-ocid="subscription.code.input"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                    onKeyDown={(e) => e.key === "Enter" && handleActivate()}
                    placeholder="Ex : ESNT-ABCD-2026"
                    className="h-9 font-mono text-sm uppercase tracking-widest"
                    maxLength={20}
                  />
                  <Button
                    data-ocid="subscription.activate.button"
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
                data-ocid="subscription.revealed.panel"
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
                    Code activé —{" "}
                    <span className="capitalize">
                      Formule {savedCode.plan.replace("_", " ")}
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
                  data-ocid="subscription.code.panel"
                >
                  {savedCode.code}
                </div>
                <div className="flex gap-2">
                  <Button
                    data-ocid="subscription.copy.button"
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
                    data-ocid="subscription.download.button"
                    size="sm"
                    variant="outline"
                    className="flex-1 h-8 text-xs font-bold gap-1.5"
                    onClick={handleDownload}
                  >
                    <Download className="w-3.5 h-3.5" />
                    Télécharger
                  </Button>
                  <Button
                    data-ocid="subscription.delete.button"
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
          </div>
        </div>
      </motion.section>

      {/* Plan Detail Modal (local if no onPlanClick prop) */}
      <PlanDetailModal
        plan={selectedPlan}
        onClose={() => setSelectedPlanKey(null)}
        onCodeActivated={() => setSelectedPlanKey(null)}
        actor={actor}
      />
    </>
  );
}

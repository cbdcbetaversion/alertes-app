import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { backendInterface } from "../backend.d";
import { useAlertQuota } from "../hooks/useAlertQuota";
import { type Plan, getPaypalUrl } from "../plans";

interface PlanDetailModalProps {
  plan: Plan | null;
  onClose: () => void;
  onCodeActivated: () => void;
  actor: backendInterface | null;
}

export default function PlanDetailModal({
  plan,
  onClose,
  onCodeActivated,
  actor,
}: PlanDetailModalProps) {
  const [step, setStep] = useState<"paypal" | "code">("paypal");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { validateCode } = useAlertQuota();

  const handleClose = () => {
    setStep("paypal");
    setCode("");
    setError("");
    onClose();
  };

  const handleActivate = async () => {
    if (!code.trim()) {
      setError("Veuillez saisir votre code d'activation.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await validateCode(code.trim(), actor);
      if (result.ok) {
        toast.success("Abonnement activé !", {
          description: `Plan ${plan?.name ?? result.plan} actif. Merci de votre confiance !`,
        });
        handleClose();
        onCodeActivated();
      } else {
        setError(
          "Code invalide ou déjà utilisé. Vérifiez votre code et réessayez.",
        );
      }
    } catch {
      setError("Erreur de connexion. Vérifiez votre connexion et réessayez.");
    } finally {
      setLoading(false);
    }
  };

  if (!plan) return null;

  const PlanIcon = plan.icon;
  const paypalUrl = getPaypalUrl(
    plan.amount,
    `Alertes.App - Abonnement ${plan.name}`,
  );

  return (
    <Dialog open={plan !== null} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent
        className="max-w-sm w-full"
        style={{
          background: "oklch(var(--card))",
          border: plan.popular
            ? "1px solid oklch(var(--alert-red) / 0.6)"
            : "1px solid oklch(var(--alert-red) / 0.3)",
          boxShadow: plan.popular
            ? "0 0 40px oklch(var(--alert-red) / 0.2)"
            : "0 0 30px oklch(var(--alert-red) / 0.12)",
        }}
        data-ocid="plan_detail.modal"
      >
        {/* Plan header */}
        <DialogHeader className="pb-0">
          <div
            className="flex items-center gap-2 mb-1"
            style={{ color: "oklch(var(--alert-red))" }}
          >
            <PlanIcon className="w-5 h-5" />
            <DialogTitle className="text-lg font-black">
              {plan.name}
            </DialogTitle>
            {plan.popular && (
              <span
                className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: "oklch(var(--alert-red))",
                  color: "white",
                }}
              >
                ⭐ Populaire
              </span>
            )}
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black">{plan.price} €</span>
            <span className="text-xs text-muted-foreground">/ an</span>
          </div>
        </DialogHeader>

        {/* Features */}
        <ul className="flex flex-col gap-2 my-2">
          {plan.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <CheckCircle
                className="w-4 h-4 mt-0.5 flex-shrink-0"
                style={{ color: "oklch(0.65 0.2 150)" }}
              />
              {f}
            </li>
          ))}
        </ul>

        <div className="border-t border-border/30 pt-4">
          {step === "paypal" ? (
            <div className="flex flex-col gap-3">
              <Button
                className="w-full font-bold"
                style={{
                  background: "#0070ba",
                  color: "white",
                  border: "none",
                }}
                onClick={() =>
                  window.open(paypalUrl, "_blank", "noopener,noreferrer")
                }
                data-ocid="plan_detail.paypal.button"
              >
                💳 Payer via PayPal — {plan.price} €/an
              </Button>
              <button
                type="button"
                className="text-xs text-center text-muted-foreground underline hover:text-foreground transition-colors"
                onClick={() => setStep("code")}
                data-ocid="plan_detail.code_step.link"
              >
                J'ai déjà un code d'activation
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <p className="text-sm text-muted-foreground">
                Saisissez le code d'activation reçu après votre paiement :
              </p>
              <Input
                placeholder="Ex : ABC123-XYZ"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError("");
                }}
                onKeyDown={(e) => e.key === "Enter" && handleActivate()}
                className="font-mono text-center tracking-widest uppercase"
                style={{
                  background: "oklch(var(--card))",
                  border: error
                    ? "1px solid oklch(var(--alert-red))"
                    : "1px solid oklch(var(--border))",
                }}
                data-ocid="plan_detail.code.input"
                autoFocus
              />
              {error && (
                <p
                  className="text-xs text-center"
                  style={{ color: "oklch(var(--alert-red))" }}
                  data-ocid="plan_detail.code.error_state"
                >
                  {error}
                </p>
              )}
              <Button
                className="w-full font-bold"
                style={{
                  background: "oklch(var(--alert-red))",
                  color: "white",
                  border: "none",
                }}
                onClick={handleActivate}
                disabled={loading}
                data-ocid="plan_detail.activate.submit_button"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                    Activation...
                  </>
                ) : (
                  "✓ Activer mon abonnement"
                )}
              </Button>
              <button
                type="button"
                className="text-xs text-center text-muted-foreground underline hover:text-foreground transition-colors"
                onClick={() => {
                  setStep("paypal");
                  setError("");
                }}
                data-ocid="plan_detail.back_paypal.link"
              >
                ← Retour au paiement
              </button>
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground/50 text-center">
          Paiement sécurisé · 🇫🇷 Produit numérique français
        </p>
      </DialogContent>
    </Dialog>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle, KeyRound } from "lucide-react";
import { useState } from "react";
import type { backendInterface } from "../backend.d";
import { PLANS, type Plan } from "../plans";
import CodeActivationModal from "./CodeActivationModal";
import PlanDetailModal from "./PlanDetailModal";

interface PricingModalProps {
  open: boolean;
  onClose: () => void;
  actor: backendInterface | null;
}

export default function PricingModal({
  open,
  onClose,
  actor,
}: PricingModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [codeModalOpen, setCodeModalOpen] = useState(false);

  return (
    <>
      <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
        <DialogContent
          className="max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          style={{
            background: "oklch(var(--card))",
            border: "1px solid oklch(var(--alert-red) / 0.3)",
            boxShadow: "0 0 40px oklch(var(--alert-red) / 0.15)",
          }}
          data-ocid="pricing.modal"
        >
          <DialogHeader className="pb-2">
            <DialogTitle className="text-2xl font-black text-center">
              Passez à l'abonnement
            </DialogTitle>
            <DialogDescription className="text-center text-sm">
              <span
                style={{ color: "oklch(var(--alert-red))" }}
                className="font-semibold"
              >
                3 alertes gratuites utilisées
              </span>{" "}
              — Choisissez votre formule annuelle
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
            {PLANS.map((plan) => {
              const PlanIcon = plan.icon;
              return (
                <button
                  key={plan.key}
                  type="button"
                  className={`relative rounded-xl p-4 flex flex-col gap-3 text-left transition-all cursor-pointer hover:scale-[1.02] w-full ${
                    plan.popular
                      ? "neon-border"
                      : "border border-border/50 hover:border-alert-red/40"
                  }`}
                  style={{
                    background: plan.popular
                      ? "radial-gradient(ellipse at top, oklch(var(--alert-red) / 0.08) 0%, transparent 70%), oklch(var(--card))"
                      : "oklch(var(--card))",
                  }}
                  onClick={() => setSelectedPlan(plan)}
                  data-ocid={`pricing.${plan.key}.card`}
                >
                  {plan.popular && (
                    <Badge
                      className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-xs font-bold px-3"
                      style={{
                        background: "oklch(var(--alert-red))",
                        color: "white",
                        border: "none",
                      }}
                    >
                      ⭐ Populaire
                    </Badge>
                  )}

                  <div
                    className="flex items-center gap-2"
                    style={{ color: "oklch(var(--alert-red))" }}
                  >
                    <PlanIcon className="w-5 h-5" />
                    <span className="font-bold text-sm">{plan.name}</span>
                  </div>

                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black">{plan.price} €</span>
                    <span className="text-xs text-muted-foreground">/ an</span>
                  </div>

                  <ul className="flex flex-col gap-1.5 flex-1">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-1.5 text-xs text-muted-foreground"
                      >
                        <CheckCircle
                          className="w-3.5 h-3.5 mt-0.5 flex-shrink-0"
                          style={{ color: "oklch(0.65 0.2 150)" }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    size="sm"
                    className="w-full font-bold mt-1 pointer-events-none"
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
                    data-ocid={`pricing.${plan.key}.button`}
                  >
                    Voir les détails
                  </Button>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-3 pt-2 border-t border-border/30">
            <button
              type="button"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors underline"
              onClick={() => setCodeModalOpen(true)}
              data-ocid="pricing.code_activation.button"
            >
              <KeyRound className="w-4 h-4" />
              J'ai déjà un code d'activation
            </button>
            <p className="text-xs text-muted-foreground/60 text-center">
              Paiement sécurisé via PayPal · Facturation annuelle · Résiliable à
              tout moment
            </p>
            <p className="text-xs text-muted-foreground/50">
              🇫🇷 Produit numérique français · Digital Agency, Evian-les-Bains,
              France
            </p>
          </div>
        </DialogContent>
      </Dialog>

      <PlanDetailModal
        plan={selectedPlan}
        onClose={() => setSelectedPlan(null)}
        onCodeActivated={() => {
          setSelectedPlan(null);
          onClose();
        }}
        actor={actor}
      />

      <CodeActivationModal
        open={codeModalOpen}
        onClose={() => setCodeModalOpen(false)}
        onCodeActivated={() => {
          setCodeModalOpen(false);
          onClose();
        }}
        actor={actor}
      />
    </>
  );
}

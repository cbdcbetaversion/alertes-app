import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { KeyRound, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { backendInterface } from "../backend.d";
import { useAlertQuota } from "../hooks/useAlertQuota";

interface CodeActivationModalProps {
  open: boolean;
  onClose: () => void;
  onCodeActivated: () => void;
  actor: backendInterface | null;
}

export default function CodeActivationModal({
  open,
  onClose,
  onCodeActivated,
  actor,
}: CodeActivationModalProps) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { validateCode } = useAlertQuota();

  const handleClose = () => {
    setCode("");
    setError("");
    onClose();
  };

  const handleActivate = async () => {
    if (!code.trim()) {
      setError("Veuillez saisir votre code d'activation.");
      return;
    }
    if (!actor) {
      setError("Service temporairement indisponible. Veuillez réessayer.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await validateCode(code.trim(), actor);
      if (result.ok) {
        toast.success("Abonnement activé !", {
          description: "Vos droits d'accès ont été mis à jour.",
        });
        handleClose();
        onCodeActivated();
      } else {
        setError(
          "Code invalide ou déjà utilisé. Vérifiez votre code et réessayez.",
        );
      }
    } catch {
      setError("Erreur de connexion. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent
        className="max-w-sm w-full"
        style={{
          background: "oklch(var(--card))",
          border: "1px solid oklch(var(--alert-red) / 0.3)",
          boxShadow: "0 0 30px oklch(var(--alert-red) / 0.12)",
        }}
        data-ocid="code_activation.modal"
      >
        <DialogHeader>
          <div
            className="flex items-center gap-2 mb-1"
            style={{ color: "oklch(var(--alert-red))" }}
          >
            <KeyRound className="w-5 h-5" />
            <DialogTitle className="text-lg font-black">
              Activer mon abonnement
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-muted-foreground">
            Saisissez le code d'activation reçu après votre paiement PayPal pour
            débloquer votre formule.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 pt-2">
          <Input
            placeholder="Ex : ABC123-XYZ"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase());
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && handleActivate()}
            className="font-mono text-center tracking-widest"
            style={{
              background: "oklch(var(--card))",
              border: error
                ? "1px solid oklch(var(--alert-red))"
                : "1px solid oklch(var(--border))",
            }}
            data-ocid="code_activation.code.input"
            autoFocus
          />
          {error && (
            <p
              className="text-xs text-center"
              style={{ color: "oklch(var(--alert-red))" }}
              data-ocid="code_activation.code.error_state"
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
            data-ocid="code_activation.activate.submit_button"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                Vérification...
              </>
            ) : (
              "✓ Activer"
            )}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground/50 text-center">
          Le code vous a été transmis après votre paiement par le vendeur.
        </p>
      </DialogContent>
    </Dialog>
  );
}

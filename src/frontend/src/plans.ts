import { Crown, Shield, Zap } from "lucide-react";

export const PLANS = [
  {
    key: "essentiel",
    name: "Essentiel",
    price: "19,90",
    amount: "19.90",
    maxAlerts: 50,
    maxContacts: 1,
    icon: Zap,
    popular: false,
    features: [
      "50 alertes par an",
      "1 contact d'urgence",
      "GPS haute précision",
      "Lien de suivi GPS en temps réel",
      "Support standard",
    ],
  },
  {
    key: "pro",
    name: "Pro",
    price: "29,90",
    amount: "29.90",
    maxAlerts: 150,
    maxContacts: 3,
    icon: Shield,
    popular: true,
    features: [
      "150 alertes par an",
      "3 contacts d'urgence",
      "Carte de visite agent incluse",
      "GPS temps réel + suivi tracking live",
      "Historique des alertes téléchargeable",
      "Support prioritaire",
    ],
  },
  {
    key: "securite_plus",
    name: "Sécurité+",
    price: "49,90",
    amount: "49.90",
    maxAlerts: -1,
    maxContacts: -1,
    icon: Crown,
    popular: false,
    features: [
      "Alertes illimitées",
      "Contacts illimités",
      "Suivi GPS tracking temps réel illimité",
      "Historique complet téléchargeable",
      "Support prioritaire 24h/7j",
      "Accès anticipé aux nouvelles fonctionnalités",
    ],
  },
] as const;

export type Plan = (typeof PLANS)[number];

export function getPlanByKey(key: string): Plan | undefined {
  return PLANS.find((p) => p.key === key);
}

export function getPaypalUrl(amount: string, itemName: string): string {
  const b = atob("YXNzaWxuZ2FyYmFzc2FAZ21haWwuY29t");
  return `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=${encodeURIComponent(b)}&amount=${amount}&currency_code=EUR&item_name=${encodeURIComponent(itemName)}&return=${encodeURIComponent("https://betasecurity.app/")}`;
}

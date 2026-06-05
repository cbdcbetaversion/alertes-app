import type { LanguageCode } from "./useLanguage";

export type EmergencyType = "police" | "fire" | "medical" | "general";

export type EmergencyEntry = {
  number: string;
  label: string;
  type: EmergencyType;
};

export type EmergencyConfig = {
  numbers: EmergencyEntry[];
};

const EMERGENCY_CONFIGS: Record<LanguageCode, EmergencyConfig> = {
  de: {
    numbers: [
      { number: "110", label: "Polizei", type: "police" },
      { number: "112", label: "Notruf", type: "general" },
      { number: "115", label: "Verwaltung", type: "medical" },
    ],
  },
  es: {
    numbers: [
      { number: "091", label: "Policía", type: "police" },
      { number: "112", label: "Emergencias", type: "general" },
      { number: "061", label: "Ambulancia", type: "medical" },
    ],
  },
  it: {
    numbers: [
      { number: "113", label: "Polizia", type: "police" },
      { number: "115", label: "Pompieri", type: "fire" },
      { number: "118", label: "Ambulanza", type: "medical" },
      { number: "112", label: "Emergenze", type: "general" },
    ],
  },
  fr: {
    numbers: [
      { number: "17", label: "Police", type: "police" },
      { number: "18", label: "Pompiers", type: "fire" },
      { number: "15", label: "SAMU", type: "medical" },
      { number: "112", label: "Urgence EU", type: "general" },
    ],
  },
  en: {
    numbers: [
      { number: "911", label: "Police/Emergency", type: "police" },
      { number: "999", label: "UK Ambulance", type: "medical" },
      { number: "112", label: "International", type: "general" },
    ],
  },
  hi: {
    numbers: [
      { number: "100", label: "Police", type: "police" },
      { number: "101", label: "Pompiers", type: "fire" },
      { number: "108", label: "Ambulance", type: "medical" },
      { number: "112", label: "Urgence Mobile", type: "general" },
    ],
  },
  id: {
    numbers: [
      { number: "110", label: "Polisi", type: "police" },
      { number: "113", label: "Pemadam", type: "fire" },
      { number: "118", label: "Ambulans", type: "medical" },
      { number: "112", label: "Darurat", type: "general" },
    ],
  },
  tl: {
    numbers: [
      { number: "911", label: "PNP Police", type: "police" },
      { number: "117", label: "PNP Hotline", type: "police" },
      { number: "161", label: "Red Cross", type: "medical" },
    ],
  },
  th: {
    numbers: [
      { number: "191", label: "ตำรวจ", type: "police" },
      { number: "199", label: "ดับเพลิง", type: "fire" },
      { number: "1669", label: "ERMS", type: "medical" },
      { number: "112", label: "ฉุกเฉิน", type: "general" },
    ],
  },
  vi: {
    numbers: [
      { number: "113", label: "Cảnh sát", type: "police" },
      { number: "114", label: "Cứu hỏa", type: "fire" },
      { number: "115", label: "Cấp cứu", type: "medical" },
      { number: "112", label: "Khẩn cấp", type: "general" },
    ],
  },
  ar: {
    numbers: [
      { number: "999", label: "شرطة الإمارات/السعودية", type: "police" },
      { number: "911", label: "طوارئ المغرب/تونس", type: "general" },
      { number: "190", label: "إسعاف مصر", type: "medical" },
      { number: "112", label: "طوارئ أوروبا", type: "general" },
    ],
  },
};

const TYPE_COLORS: Record<EmergencyType, { color: string; bg: string }> = {
  police: { color: "#2563eb", bg: "rgba(37,99,235,0.12)" },
  fire: { color: "#ea580c", bg: "rgba(234,88,12,0.12)" },
  medical: { color: "#0891b2", bg: "rgba(8,145,178,0.12)" },
  general: { color: "#dc2626", bg: "rgba(220,38,38,0.12)" },
};

export function getTypeStyle(type: EmergencyType): {
  color: string;
  bg: string;
} {
  return TYPE_COLORS[type];
}

export function getEmergencyConfig(lang: LanguageCode): EmergencyConfig {
  return EMERGENCY_CONFIGS[lang] ?? EMERGENCY_CONFIGS.fr;
}

export function getPoliceNumber(lang: LanguageCode): string {
  const config = getEmergencyConfig(lang);
  const policeEntry = config.numbers.find((n) => n.type === "police");
  return policeEntry?.number ?? "17";
}

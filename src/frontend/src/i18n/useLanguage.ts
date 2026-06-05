import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type LanguageCode =
  | "fr"
  | "en"
  | "de"
  | "es"
  | "it"
  | "hi"
  | "id"
  | "tl"
  | "th"
  | "vi"
  | "ar";

export const LANGUAGES: { code: LanguageCode; label: string; flag: string }[] =
  [
    { code: "fr", label: "Français", flag: "🇫🇷" },
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "de", label: "Deutsch", flag: "🇩🇪" },
    { code: "es", label: "Español", flag: "🇪🇸" },
    { code: "it", label: "Italiano", flag: "🇮🇹" },
    { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
    { code: "id", label: "Bahasa Indonesia", flag: "🇮🇩" },
    { code: "tl", label: "Filipino", flag: "🇵🇭" },
    { code: "th", label: "ภาษาไทย", flag: "🇹🇭" },
    { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
    { code: "ar", label: "العربية", flag: "🇸🇦" },
  ];

type Translations = {
  alertButton: string;
  callPolice: string;
  readyStatus: string;
  waitingGPS: string;
  alertSent: string;
  configureContact: string;
  whatsappMessage: (
    lat: number,
    lng: number,
    contactName: string,
    trackingUrl?: string,
    address?: string,
  ) => string;
  emergencyTitle: string;
  trackingLive: string;
};

const allTranslations: Record<LanguageCode, Translations> = {
  de: {
    alertButton: "ALARM",
    callPolice: "Polizei rufen",
    readyStatus: "Bereit",
    waitingGPS: "Warte auf GPS-Signal...",
    alertSent: "Alarm gesendet!",
    configureContact: "Notfallkontakt einrichten",
    emergencyTitle: "Notfall",
    trackingLive: "Live-Ortung",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("de-DE", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nEmpfänger: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ Live-GPS-Ortung: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 Adresse: ${address}` : "";
      return `🚨 ALARM - Alertes.App\n📅 ${dateStr}\n\n💬 Dies ist eine Notfallnachricht.\n\n✏️ BITTE BESCHREIBEN SIE IHRE SITUATION (ersetzen Sie diesen Text):\n→ [z.B.: Angriff, Unfall, medizinischer Notfall, brauche Hilfe…]\n\n📍 Koordinaten: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ Auf Karte ansehen: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ Gesendet von Alertes.App${recipient}`;
    },
  },
  es: {
    alertButton: "ALERTA",
    callPolice: "Llamar a la policía",
    readyStatus: "Listo",
    waitingGPS: "Esperando señal GPS...",
    alertSent: "¡Alerta enviada!",
    configureContact: "Configurar contacto de emergencia",
    emergencyTitle: "Emergencias",
    trackingLive: "Seguimiento en directo",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("es-ES", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nDestinatario: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ Seguimiento GPS en directo: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 Dirección: ${address}` : "";
      return `🚨 ALERTA - Alertes.App\n📅 ${dateStr}\n\n💬 Este es un mensaje de emergencia.\n\n✏️ POR FAVOR DESCRIBA SU SITUACIÓN (reemplace este texto):\n→ [Ej.: agresión, accidente, emergencia médica, necesito ayuda…]\n\n📍 Coordenadas: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ Ver en el mapa: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ Enviado desde Alertes.App${recipient}`;
    },
  },
  it: {
    alertButton: "ALLARME",
    callPolice: "Chiamare la polizia",
    readyStatus: "Pronto",
    waitingGPS: "In attesa del segnale GPS...",
    alertSent: "Allarme inviato!",
    configureContact: "Configura contatto di emergenza",
    emergencyTitle: "Emergenze",
    trackingLive: "Tracciamento in tempo reale",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("it-IT", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nDestinatario: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ Tracciamento GPS in tempo reale: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 Indirizzo: ${address}` : "";
      return `🚨 ALLARME - Alertes.App\n📅 ${dateStr}\n\n💬 Questo è un messaggio di emergenza.\n\n✏️ DESCRIVI LA TUA SITUAZIONE (sostituisci questo testo):\n→ [Es.: aggressione, incidente, emergenza medica, ho bisogno di aiuto…]\n\n📍 Coordinate: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ Vedi sulla mappa: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ Inviato da Alertes.App${recipient}`;
    },
  },
  fr: {
    alertButton: "ALERTE",
    callPolice: "Appeler la police",
    readyStatus: "Prêt",
    waitingGPS: "En attente du signal GPS...",
    alertSent: "Alerte envoyée !",
    configureContact: "Configurer un contact d'urgence",
    emergencyTitle: "Urgences",
    trackingLive: "Suivi en temps réel",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("fr-FR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const destinataire = contactName ? `\nDestinataire : ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ Suivi GPS en temps réel : ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 Adresse : ${address}` : "";
      return `🚨 ALERTE - Alertes.App\n📅 ${dateStr}\n\n💬 Ceci est un message d'alerte.\n\n✏️ VEUILLEZ PRÉCISER VOTRE SITUATION (remplacez ce texte) :\n→ [Ex : agression, accident, malaise, besoin d'aide…]\n\n📍 Coordonnées : ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ Voir sur la carte : ${mapsUrl}${trackingLine}${addressLine}\n⚠️ Envoyé depuis Alertes.App${destinataire}`;
    },
  },
  en: {
    alertButton: "ALERT",
    callPolice: "Call Police",
    readyStatus: "Ready",
    waitingGPS: "Waiting for GPS...",
    alertSent: "Alert sent!",
    configureContact: "Configure emergency contact",
    emergencyTitle: "Emergency",
    trackingLive: "Live tracking",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("en-GB", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nRecipient: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ Live GPS tracking: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 Address: ${address}` : "";
      return `🚨 ALERT - Alertes.App\n📅 ${dateStr}\n\n💬 This is an emergency alert.\n\n✏️ PLEASE DESCRIBE YOUR SITUATION (replace this text):\n→ [e.g. assault, accident, medical emergency, need help…]\n\n📍 Coordinates: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ View on map: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ Sent from Alertes.App${recipient}`;
    },
  },
  hi: {
    alertButton: "अलर्ट",
    callPolice: "पुलिस बुलाएं",
    readyStatus: "तैयार",
    waitingGPS: "GPS सिग्नल की प्रतीक्षा...",
    alertSent: "अलर्ट भेजा!",
    configureContact: "आपातकालीन संपर्क सेट करें",
    emergencyTitle: "आपातकाल",
    trackingLive: "लाइव ट्रैकिंग",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("hi-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nप्राप्तकर्ता: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ लाइव GPS ट्रैकिंग: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 पता: ${address}` : "";
      return `🚨 अलर्ट - Alertes.App\n📅 ${dateStr}\n\n💬 यह एक आपातकालीन संदेश है।\n\n✏️ कृपया अपनी स्थिति बताएं (यह टेक्स्ट बदलें):\n→ [जैसे: हमला, दुर्घटना, बीमारी, मदद चाहिए…]\n\n📍 निर्देशांक: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ मानचित्र पर देखें: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ Alertes.App से भेजा गया${recipient}`;
    },
  },
  id: {
    alertButton: "WASPADA",
    callPolice: "Hubungi Polisi",
    readyStatus: "Siap",
    waitingGPS: "Menunggu GPS...",
    alertSent: "Waspada terkirim!",
    configureContact: "Atur kontak darurat",
    emergencyTitle: "Darurat",
    trackingLive: "Pelacakan langsung",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nPenerima: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ Pelacakan GPS langsung: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 Alamat: ${address}` : "";
      return `🚨 WASPADA - Alertes.App\n📅 ${dateStr}\n\n💬 Ini adalah pesan darurat.\n\n✏️ JELASKAN SITUASI ANDA (ganti teks ini):\n→ [Mis: serangan, kecelakaan, darurat medis, butuh bantuan…]\n\n📍 Koordinat: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ Lihat di peta: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ Dikirim dari Alertes.App${recipient}`;
    },
  },
  tl: {
    alertButton: "ALERTO",
    callPolice: "Tumawag sa Pulis",
    readyStatus: "Handa",
    waitingGPS: "Naghihintay ng GPS...",
    alertSent: "Alerto naipadala!",
    configureContact: "I-set ang emergency contact",
    emergencyTitle: "Emerhensya",
    trackingLive: "Live tracking",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("fil-PH", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nTatanggap: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ Live GPS tracking: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 Address: ${address}` : "";
      return `🚨 ALERTO - Alertes.App\n📅 ${dateStr}\n\n💬 Ito ay isang emergency na mensahe.\n\n✏️ ILARAWAN ANG IYONG SITWASYON (palitan ang tekstong ito):\n→ [Hal: atake, aksidente, medikal na emergency, kailangan ng tulong…]\n\n📍 Coordinates: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ Tingnan sa mapa: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ Ipinadala mula sa Alertes.App${recipient}`;
    },
  },
  th: {
    alertButton: "แจ้งเตือน",
    callPolice: "โทรหาตำรวจ",
    readyStatus: "พร้อม",
    waitingGPS: "รอสัญญาณ GPS...",
    alertSent: "ส่งการแจ้งเตือนแล้ว!",
    configureContact: "ตั้งค่าผู้ติดต่อฉุกเฉิน",
    emergencyTitle: "ฉุกเฉิน",
    trackingLive: "ติดตามสด",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("th-TH", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nผู้รับ: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ ติดตาม GPS สด: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 ที่อยู่: ${address}` : "";
      return `🚨 แจ้งเตือน - Alertes.App\n📅 ${dateStr}\n\n💬 นี่คือข้อความฉุกเฉิน\n\n✏️ กรุณาอธิบายสถานการณ์ของคุณ (แทนที่ข้อความนี้):\n→ [เช่น: ถูกทำร้าย, อุบัติเหตุ, เจ็บป่วย, ต้องการความช่วยเหลือ…]\n\n📍 พิกัด: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ ดูบนแผนที่: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ ส่งจาก Alertes.App${recipient}`;
    },
  },
  vi: {
    alertButton: "CẢNH BÁO",
    callPolice: "Gọi Cảnh sát",
    readyStatus: "Sẵn sàng",
    waitingGPS: "Đang chờ GPS...",
    alertSent: "Đã gửi cảnh báo!",
    configureContact: "Cài đặt liên hệ khẩn cấp",
    emergencyTitle: "Khẩn cấp",
    trackingLive: "Theo dõi trực tiếp",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("vi-VN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nNgười nhận: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ Theo dõi GPS trực tiếp: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 Địa chỉ: ${address}` : "";
      return `🚨 CẢNH BÁO - Alertes.App\n📅 ${dateStr}\n\n💬 Đây là tin nhắn khẩn cấp.\n\n✏️ VUI LÒNG MÔ TẢ TÌNH HUỐNG CỦA BẠN (thay thế văn bản này):\n→ [Ví dụ: tấn công, tai nạn, cấp cứu y tế, cần giúp đỡ…]\n\n📍 Tọa độ: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ Xem trên bản đồ: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ Gửi từ Alertes.App${recipient}`;
    },
  },
  ar: {
    alertButton: "تنبيه",
    callPolice: "اتصل بالشرطة",
    readyStatus: "جاهز",
    waitingGPS: "في انتظار إشارة GPS...",
    alertSent: "تم إرسال التنبيه!",
    configureContact: "إعداد جهة اتصال الطوارئ",
    emergencyTitle: "طوارئ",
    trackingLive: "تتبع مباشر",
    whatsappMessage: (lat, lng, contactName, trackingUrl, address) => {
      const now = new Date();
      const dateStr = now.toLocaleString("ar-SA", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
      const recipient = contactName ? `\nالمستلم: ${contactName}` : "";
      const trackingLine = trackingUrl
        ? `\n\n🗺️ تتبع GPS المباشر: ${trackingUrl}`
        : "";
      const addressLine = address ? `\n📍 العنوان: ${address}` : "";
      return `🚨 تنبيه - Alertes.App\n📅 ${dateStr}\n\n💬 هذه رسالة طوارئ.\n\n✏️ يرجى وصف وضعك (استبدل هذا النص):\n→ [مثال: اعتداء، حادث، طوارئ طبية، أحتاج مساعدة…]\n\n📍 الإحداثيات: ${lat.toFixed(6)}, ${lng.toFixed(6)}\n🗺️ عرض على الخريطة: ${mapsUrl}${trackingLine}${addressLine}\n⚠️ أُرسل من Alertes.App${recipient}`;
    },
  },
};

export function getTranslations(lang: LanguageCode): Translations {
  return allTranslations[lang] ?? allTranslations.fr;
}

type LanguageContextType = {
  lang: LanguageCode;
  setLanguage: (code: LanguageCode) => void;
  t: Translations;
};

import { createElement } from "react";

export const LanguageContext = createContext<LanguageContextType>({
  lang: "fr",
  setLanguage: () => {},
  t: allTranslations.fr,
});

function detectBrowserLanguage(): LanguageCode {
  const nav = navigator.language || "fr";
  const base = nav.split("-")[0].toLowerCase();
  const mapBrowserToCode: Record<string, LanguageCode> = {
    fr: "fr",
    en: "en",
    de: "de",
    es: "es",
    it: "it",
    hi: "hi",
    id: "id",
    tl: "tl",
    fil: "tl",
    th: "th",
    vi: "vi",
    ar: "ar",
  };
  // Also handle full locale codes like ar-SA, ar-EG, ar-MA etc.
  const full = nav.toLowerCase();
  if (full.startsWith("ar")) return "ar";
  return mapBrowserToCode[base] ?? "fr";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    const stored = localStorage.getItem("alertes_lang") as LanguageCode | null;
    if (stored && LANGUAGES.some((l) => l.code === stored)) return stored;
    const detected = detectBrowserLanguage();
    localStorage.setItem("alertes_lang", detected);
    return detected;
  });

  const setLanguage = useCallback((code: LanguageCode) => {
    localStorage.setItem("alertes_lang", code);
    setLangState(code);
    // Force full re-render of all translated content
    window.location.reload();
  }, []);

  const t = getTranslations(lang);

  return createElement(
    LanguageContext.Provider,
    { value: { lang, setLanguage, t } },
    children,
  );
}

export function useLanguage(): LanguageContextType {
  return useContext(LanguageContext);
}

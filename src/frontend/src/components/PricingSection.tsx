import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../i18n/useLanguage";
import { PLANS } from "../plans";

type LanguageCode =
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

type CurrencyInfo = {
  symbol: string;
  code: string;
  prices: [string, string, string]; // essentiel, pro, securite_plus
  amounts: [string, string, string];
  separator: string; // decimal separator for display
};

const CURRENCY_MAP: Record<LanguageCode, CurrencyInfo> = {
  fr: {
    symbol: "€",
    code: "EUR",
    prices: ["19,90", "29,90", "49,90"],
    amounts: ["19.90", "29.90", "49.90"],
    separator: ",",
  },
  de: {
    symbol: "€",
    code: "EUR",
    prices: ["19,90", "29,90", "49,90"],
    amounts: ["19.90", "29.90", "49.90"],
    separator: ",",
  },
  es: {
    symbol: "€",
    code: "EUR",
    prices: ["19,90", "29,90", "49,90"],
    amounts: ["19.90", "29.90", "49.90"],
    separator: ",",
  },
  it: {
    symbol: "€",
    code: "EUR",
    prices: ["19,90", "29,90", "49,90"],
    amounts: ["19.90", "29.90", "49.90"],
    separator: ",",
  },
  en: {
    symbol: "$",
    code: "USD",
    prices: ["21.99", "32.99", "54.99"],
    amounts: ["21.99", "32.99", "54.99"],
    separator: ".",
  },
  hi: {
    symbol: "₹",
    code: "INR",
    prices: ["1,799", "2,699", "4,499"],
    amounts: ["1799", "2699", "4499"],
    separator: ",",
  },
  id: {
    symbol: "Rp",
    code: "IDR",
    prices: ["329.000", "499.000", "829.000"],
    amounts: ["329000", "499000", "829000"],
    separator: ".",
  },
  tl: {
    symbol: "₱",
    code: "PHP",
    prices: ["1,249", "1,849", "3,099"],
    amounts: ["1249", "1849", "3099"],
    separator: ",",
  },
  th: {
    symbol: "฿",
    code: "THB",
    prices: ["799", "1,199", "1,999"],
    amounts: ["799", "1199", "1999"],
    separator: ",",
  },
  vi: {
    symbol: "₫",
    code: "VND",
    prices: ["549.000", "829.000", "1.379.000"],
    amounts: ["549000", "829000", "1379000"],
    separator: ".",
  },
  ar: {
    symbol: "€",
    code: "EUR",
    prices: ["19,90", "29,90", "49,90"],
    amounts: ["19.90", "29.90", "49.90"],
    separator: ",",
  },
};

const PLAN_ORDER = ["essentiel", "pro", "securite_plus"] as const;

interface PricingSectionProps {
  onPlanClick?: (planKey: string) => void;
}

export default function PricingSection({ onPlanClick }: PricingSectionProps) {
  const { lang } = useLanguage();
  const currency = CURRENCY_MAP[lang as LanguageCode] ?? CURRENCY_MAP.fr;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.5 }}
      className="mb-16"
      data-ocid="landing.pricing.section"
    >
      <div className="text-center mb-8">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-alert-red/40 text-xs mb-3"
          style={{ color: "oklch(var(--alert-red))" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          {lang === "de"
            ? "Jahresabonnements"
            : lang === "es"
              ? "Suscripciones anuales"
              : lang === "it"
                ? "Abbonamenti annuali"
                : lang === "en"
                  ? "Annual subscriptions"
                  : lang === "hi"
                    ? "वार्षिक सदस्यता"
                    : lang === "id"
                      ? "Langganan tahunan"
                      : lang === "tl"
                        ? "Taunang subscription"
                        : lang === "th"
                          ? "สมาชิกรายปี"
                          : lang === "vi"
                            ? "Gói hàng năm"
                            : lang === "ar"
                              ? "اشتراكات سنوية"
                              : "Abonnements annuels"}
        </div>
        <h2 className="text-2xl sm:text-3xl font-black mb-2">
          {lang === "de"
            ? "Wählen Sie Ihren Plan"
            : lang === "es"
              ? "Elige tu plan"
              : lang === "it"
                ? "Scegli il tuo piano"
                : lang === "en"
                  ? "Choose your plan"
                  : lang === "hi"
                    ? "अपनी योजना चुनें"
                    : lang === "id"
                      ? "Pilih paket Anda"
                      : lang === "tl"
                        ? "Piliin ang iyong plano"
                        : lang === "th"
                          ? "เลือกแผนของคุณ"
                          : lang === "vi"
                            ? "Chọn gói của bạn"
                            : lang === "ar"
                              ? "اختر خطتك"
                              : "Choisissez votre formule"}
        </h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          {lang === "de"
            ? "Starten Sie kostenlos mit 3 Alarmen, dann wechseln Sie zu einem Abonnement."
            : lang === "es"
              ? "Empieza gratis con 3 alertas, luego pasa a una suscripción."
              : lang === "it"
                ? "Inizia gratuitamente con 3 allarmi, poi passa a un abbonamento."
                : lang === "en"
                  ? "Start free with 3 alerts, then upgrade to continue protecting your loved ones."
                  : lang === "hi"
                    ? "3 अलर्ट से निःशुल्क शुरू करें, फिर सदस्यता लें।"
                    : lang === "id"
                      ? "Mulai gratis dengan 3 peringatan, lalu tingkatkan ke langganan."
                      : lang === "tl"
                        ? "Magsimula nang libre sa 3 alerto, pagkatapos mag-subscribe."
                        : lang === "th"
                          ? "เริ่มฟรีด้วย 3 การแจ้งเตือน จากนั้นอัปเกรด"
                          : lang === "vi"
                            ? "Bắt đầu miễn phí với 3 cảnh báo, sau đó nâng cấp."
                            : lang === "ar"
                              ? "ابدأ مجاناً بـ 3 تنبيهات، ثم اشترك للاستمرار في حماية أحبائك."
                              : "Commencez gratuitement avec 3 alertes, puis passez à un abonnement pour continuer à protéger vos proches sans limite."}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        {PLANS.map((plan, i) => {
          const PlanIcon = plan.icon;
          const planIdx = PLAN_ORDER.indexOf(
            plan.key as (typeof PLAN_ORDER)[number],
          );
          const localPrice =
            planIdx >= 0 ? currency.prices[planIdx] : plan.price;
          const _localAmount =
            planIdx >= 0 ? currency.amounts[planIdx] : plan.amount;
          void _localAmount;
          const perYearLabel =
            lang === "de"
              ? "/ Jahr"
              : lang === "es"
                ? "/ año"
                : lang === "it"
                  ? "/ anno"
                  : lang === "en"
                    ? "/ yr"
                    : lang === "hi"
                      ? "/ वर्ष"
                      : lang === "id"
                        ? "/ thn"
                        : lang === "tl"
                          ? "/ taon"
                          : lang === "th"
                            ? "/ ปี"
                            : lang === "vi"
                              ? "/ năm"
                              : lang === "ar"
                                ? "/ سنة"
                                : "/ an";
          const popularLabel =
            lang === "de"
              ? "⭐ Beliebt"
              : lang === "es"
                ? "⭐ Popular"
                : lang === "it"
                  ? "⭐ Popolare"
                  : lang === "en"
                    ? "⭐ Popular"
                    : lang === "hi"
                      ? "⭐ लोकप्रिय"
                      : lang === "id"
                        ? "⭐ Populer"
                        : lang === "tl"
                          ? "⭐ Popular"
                          : lang === "th"
                            ? "⭐ ยอดนิยม"
                            : lang === "vi"
                              ? "⭐ Phổ biến"
                              : lang === "ar"
                                ? "⭐ الأكثر شعبية"
                                : "⭐ Populaire";
          const detailsLabel =
            lang === "de"
              ? "Details ansehen"
              : lang === "es"
                ? "Ver detalles"
                : lang === "it"
                  ? "Vedi dettagli"
                  : lang === "en"
                    ? "View details"
                    : lang === "hi"
                      ? "विवरण देखें"
                      : lang === "id"
                        ? "Lihat detail"
                        : lang === "tl"
                          ? "Tingnan ang detalye"
                          : lang === "th"
                            ? "ดูรายละเอียด"
                            : lang === "vi"
                              ? "Xem chi tiết"
                              : lang === "ar"
                                ? "عرض التفاصيل"
                                : "Voir les détails";
          return (
            <motion.div
              key={plan.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 + i * 0.08, duration: 0.4 }}
              className={`relative rounded-xl p-5 flex flex-col gap-4 cursor-pointer hover:scale-[1.02] transition-transform ${
                plan.popular
                  ? "neon-border"
                  : "border border-border/50 hover:border-alert-red/40"
              }`}
              style={{
                background: plan.popular
                  ? "radial-gradient(ellipse at top, oklch(var(--alert-red) / 0.08) 0%, transparent 70%), oklch(var(--card))"
                  : "oklch(var(--card))",
              }}
              onClick={() => onPlanClick?.(plan.key)}
              data-ocid={`landing.pricing.${plan.key}.card`}
            >
              {plan.popular && (
                <Badge
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-3 py-1"
                  style={{
                    background: "oklch(var(--alert-red))",
                    color: "white",
                    border: "none",
                  }}
                >
                  {popularLabel}
                </Badge>
              )}

              <div
                className="flex items-center gap-2"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                <PlanIcon className="w-5 h-5" />
                <span className="font-bold">{plan.name}</span>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black">
                  {currency.symbol}
                  {localPrice}
                </span>
                <span className="text-xs text-muted-foreground">
                  {perYearLabel}
                </span>
              </div>

              <ul className="flex flex-col gap-2 flex-1">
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

              <Button
                className="w-full font-bold pointer-events-none"
                style={{
                  background: plan.popular
                    ? "oklch(var(--alert-red))"
                    : "transparent",
                  color: plan.popular ? "white" : "oklch(var(--foreground))",
                  border: plan.popular
                    ? "none"
                    : "1px solid oklch(var(--alert-red) / 0.5)",
                }}
                data-ocid={`landing.pricing.${plan.key}.button`}
              >
                {detailsLabel}
              </Button>
            </motion.div>
          );
        })}
      </div>

      {/* Legal / trust info */}
      <div className="flex flex-col items-center gap-2 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/5 text-sm font-medium"
          style={{ color: "oklch(0.65 0.15 250)" }}
        >
          🇫🇷{" "}
          {lang === "de"
            ? "Französisches digitales Produkt — Konform mit französischem Digitalrecht"
            : lang === "es"
              ? "Producto digital francés — Conforme al derecho digital francés"
              : lang === "it"
                ? "Prodotto digitale francese — Conforme al diritto digitale francese"
                : lang === "en"
                  ? "French digital product — Compliant with French digital law"
                  : lang === "hi"
                    ? "फ्रांसीसी डिजिटल उत्पाद — फ्रांसीसी डिजिटल कानून के अनुरूप"
                    : lang === "id"
                      ? "Produk digital Prancis — Sesuai hukum digital Prancis"
                      : lang === "tl"
                        ? "French digital product — Alinsunod sa French digital law"
                        : lang === "th"
                          ? "ผลิตภัณฑ์ดิจิทัลฝรั่งเศส — เป็นไปตามกฎหมายดิจิทัลฝรั่งเศส"
                          : lang === "vi"
                            ? "Sản phẩm kỹ thuật số Pháp — Tuân thủ luật kỹ thuật số Pháp"
                            : lang === "ar"
                              ? "منتج رقمي فرنسي — متوافق مع القانون الرقمي الفرنسي"
                              : "Produit numérique français — Conforme au droit français du numérique"}
        </div>
        <p className="text-xs text-muted-foreground/60">
          {lang === "de"
            ? "Sichere Zahlung über PayPal · Jährliche Abrechnung · Jederzeit kündbar"
            : lang === "es"
              ? "Pago seguro vía PayPal · Facturación anual · Cancelable en cualquier momento"
              : lang === "it"
                ? "Pagamento sicuro tramite PayPal · Fatturazione annuale · Cancellabile in qualsiasi momento"
                : lang === "en"
                  ? "Secure payment via PayPal · Annual billing · Cancel anytime"
                  : lang === "hi"
                    ? "PayPal के माध्यम से सुरक्षित भुगतान · वार्षिक बिलिंग · कभी भी रद्द करें"
                    : lang === "id"
                      ? "Pembayaran aman via PayPal · Penagihan tahunan · Bisa dibatalkan kapan saja"
                      : lang === "tl"
                        ? "Ligtas na pagbabayad via PayPal · Taunang billing · Maaaring i-cancel anumang oras"
                        : lang === "th"
                          ? "ชำระเงินปลอดภัยผ่าน PayPal · เรียกเก็บเงินรายปี · ยกเลิกได้ตลอดเวลา"
                          : lang === "vi"
                            ? "Thanh toán bảo mật qua PayPal · Thanh toán hàng năm · Hủy bất cứ lúc nào"
                            : lang === "ar"
                              ? "دفع آمن عبر PayPal · فوترة سنوية · إلغاء في أي وقت"
                              : "Paiement sécurisé via PayPal · Facturation annuelle · Résiliable à tout moment"}
        </p>
        <p className="text-xs text-muted-foreground/50">
          {lang === "de"
            ? "Hauptsitz: Digital Agency — Evian-les-Bains, Frankreich"
            : lang === "es"
              ? "Sede: Digital Agency — Evian-les-Bains, Francia"
              : lang === "it"
                ? "Sede: Digital Agency — Evian-les-Bains, Francia"
                : lang === "en"
                  ? "Registered office: Digital Agency — Evian-les-Bains, France"
                  : lang === "hi"
                    ? "मुख्यालय: Digital Agency — Evian-les-Bains, फ्रांस"
                    : lang === "id"
                      ? "Kantor pusat: Digital Agency — Evian-les-Bains, Prancis"
                      : lang === "tl"
                        ? "Registered office: Digital Agency — Evian-les-Bains, France"
                        : lang === "th"
                          ? "สำนักงานใหญ่: Digital Agency — Evian-les-Bains, ฝรั่งเศส"
                          : lang === "vi"
                            ? "Trụ sở: Digital Agency — Evian-les-Bains, Pháp"
                            : lang === "ar"
                              ? "المقر الاجتماعي: Digital Agency — إيفيان-ليه-بان، فرنسا"
                              : "Siège social : Digital Agency — Evian-les-Bains, France"}
        </p>
      </div>
    </motion.section>
  );
}

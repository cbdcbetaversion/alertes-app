import { getEmergencyConfig, getTypeStyle } from "../i18n/emergencyNumbers";
import type { LanguageCode } from "../i18n/useLanguage";

interface EmergencyBadgesProps {
  lang?: LanguageCode;
}

export default function EmergencyBadges({ lang = "fr" }: EmergencyBadgesProps) {
  const { numbers } = getEmergencyConfig(lang);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {numbers.map(({ number, label, type }) => {
        const { color, bg } = getTypeStyle(type);
        return (
          <a
            key={`${number}-${type}`}
            href={`tel:${number}`}
            aria-label={`Appeler le ${number} — ${label}`}
            title={`${label} — ${number}`}
            data-ocid={`emergency.badge.${type}.${number}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-mono font-semibold transition-all hover:scale-105 hover:shadow-md active:scale-95 no-underline"
            style={{
              borderColor: `${color}55`,
              backgroundColor: bg,
              color: color,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: color }}
            />
            <span>{number}</span>
            <span
              className="text-[9px] font-normal tracking-wide uppercase opacity-70"
              style={{ fontFamily: "inherit" }}
            >
              {label}
            </span>
          </a>
        );
      })}
    </div>
  );
}

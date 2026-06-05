import { Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LANGUAGES, type LanguageCode, useLanguage } from "../i18n/useLanguage";

export default function LanguageSelector() {
  const { lang, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative" data-ocid="lang.selector">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-ocid="lang.selector.toggle"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choisir la langue"
        className="flex items-center gap-1 h-9 px-2 rounded-md text-xs font-mono font-semibold transition-all hover:bg-alert-red/10 hover:text-alert-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alert-red/50 max-w-[80px] sm:max-w-none"
        style={{
          color: open
            ? "oklch(var(--alert-red))"
            : "oklch(var(--muted-foreground))",
          background: open ? "oklch(var(--alert-red) / 0.08)" : "transparent",
        }}
      >
        <Globe className="w-3.5 h-3.5 flex-shrink-0" aria-hidden />
        <span className="hidden sm:inline">{current.flag}</span>
        <span className="uppercase tracking-wide">{current.code}</span>
      </button>

      {open && (
        <div
          aria-label="Langues disponibles"
          className={`absolute top-full mt-1 z-50 min-w-[160px] max-h-[70vh] overflow-y-auto rounded-xl border py-1 shadow-xl ${lang === "ar" ? "left-0" : "right-0"}`}
          style={{
            background: "oklch(var(--card))",
            borderColor: "oklch(var(--alert-red) / 0.25)",
            boxShadow:
              "0 8px 32px oklch(var(--alert-red) / 0.12), 0 2px 8px rgba(0,0,0,0.4)",
          }}
        >
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              aria-selected={l.code === lang}
              data-ocid={`lang.option.${l.code}`}
              onClick={() => handleSelect(l.code)}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-mono transition-colors text-left"
              style={{
                color:
                  l.code === lang
                    ? "oklch(var(--alert-red))"
                    : "oklch(var(--foreground) / 0.85)",
                background:
                  l.code === lang
                    ? "oklch(var(--alert-red) / 0.08)"
                    : "transparent",
              }}
              onMouseEnter={(e) => {
                if (l.code !== lang)
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "oklch(var(--muted) / 0.5)";
              }}
              onMouseLeave={(e) => {
                if (l.code !== lang)
                  (e.currentTarget as HTMLButtonElement).style.background =
                    "transparent";
              }}
            >
              <span className="text-base leading-none flex-shrink-0">
                {l.flag}
              </span>
              <span className="flex flex-col gap-0">
                <span
                  className={`uppercase tracking-wider text-[10px] ${l.code === lang ? "font-bold" : "font-medium"}`}
                >
                  {l.code}
                </span>
                <span className="text-[9px] opacity-60 tracking-wide normal-case">
                  {l.label}
                </span>
              </span>
              {l.code === lang && (
                <span
                  className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "oklch(var(--alert-red))" }}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

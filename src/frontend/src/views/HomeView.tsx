import { Button } from "@/components/ui/button";
import {
  CreditCard,
  Download,
  ExternalLink,
  HeadphonesIcon,
  Info,
  KeyRound,
  MapPin,
  MonitorOff,
  Moon,
  Phone,
  Settings,
  Sparkles,
  Sun,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { backendInterface } from "../backend.d";

// Extended actor type for tracking methods (not yet in generated bindings)
type TrackingActor = backendInterface & {
  stopTracking: (id: string) => Promise<void>;
  isTrackingOpened: (id: string) => Promise<boolean>;
  startTracking: (id: string, lat: number, lng: number) => Promise<void>;
  updateTracking: (id: string, lat: number, lng: number) => Promise<void>;
  markTrackingOpened: (id: string) => Promise<void>;
  getTracking: (id: string) => Promise<{
    lat: number;
    lng: number;
    active: boolean;
    startedAt: bigint;
  } | null>;
};
import CodeActivationModal from "../components/CodeActivationModal";
import EmergencyBadges from "../components/EmergencyBadges";
import LanguageSelector from "../components/LanguageSelector";
import MapView from "../components/MapView";
import PricingModal from "../components/PricingModal";
import SettingsModal from "../components/SettingsModal";
import { useAlertQuota } from "../hooks/useAlertQuota";
import type { ContactConfig } from "../hooks/useContactConfig";
import type { GeolocationState } from "../hooks/useGeolocation";
import { useReverseGeocode } from "../hooks/useReverseGeocode";
import type { Theme } from "../hooks/useTheme";
import { useWakeLock } from "../hooks/useWakeLock";
import { getPoliceNumber } from "../i18n/emergencyNumbers";
import { useLanguage } from "../i18n/useLanguage";
import { PLANS } from "../plans";

function generateTrackingId(): string {
  return Math.random().toString(36).substring(2, 8);
}

function getTrackingUrl(id: string): string {
  return `${window.location.origin}${window.location.pathname}#tracking/${id}`;
}

interface HomeViewProps {
  geo: GeolocationState;
  config: ContactConfig;
  theme: Theme;
  actor: backendInterface | null;
  onToggleTheme: () => void;
  onNavigateAbout: () => void;
  onNavigateLanding: () => void;
  onNavigateLegal?: () => void;
  onSettingsSave: (name: string, phone: string, theme: string) => Promise<void>;
  onLogout?: () => void;
  onReset?: () => void;
  onNavigateFlyer?: () => void;
  onNavigateSupport?: () => void;
  onNavigateEarlyAccess?: () => void;
}

// buildWhatsAppMessage is now handled by the translation system (t.whatsappMessage)

function formatPhone(phone: string): string {
  return phone.replace(/[\s\-()]/g, "");
}

export default function HomeView({
  geo,
  config,
  theme,
  actor,
  onToggleTheme,
  onNavigateAbout,
  onNavigateLanding,
  onNavigateLegal,
  onSettingsSave,
  onLogout,
  onReset,
  onNavigateFlyer,
  onNavigateSupport,
  onNavigateEarlyAccess,
}: HomeViewProps) {
  // Cast to extended actor type for tracking methods (not yet in generated bindings)
  const trackingActor = actor as TrackingActor | null;
  const { lang, t } = useLanguage();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [codeModalOpen, setCodeModalOpen] = useState(false);

  type AlertHistoryEntry = {
    id: string;
    sentAt: number;
    lat: number;
    lng: number;
    mapsUrl: string;
    trackingUrl: string;
  };
  const [alertHistory, setAlertHistory] = useState<AlertHistoryEntry[]>(() => {
    try {
      const stored = localStorage.getItem("alertes_history");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [trackingId, setTrackingId] = useState<string | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [_trackingStartedAt, setTrackingStartedAt] = useState<number | null>(
    null,
  );
  // Whether the recipient has opened the tracking link
  const [trackingOpened, setTrackingOpened] = useState<boolean>(false);

  const trackingIntervalRef = useRef<number | null>(null);
  const openedPollRef = useRef<number | null>(null);
  const wakeLock = useWakeLock();
  const {
    alertsRemaining,
    isLimitReached,
    consumeAlert,
    subscriptionActive,
    planKey,
  } = useAlertQuota();

  const activePlanName = subscriptionActive
    ? (PLANS.find((p) => p.key === planKey)?.name ?? planKey)
    : null;

  useEffect(() => {
    if (wakeLock.isSupported) {
      wakeLock.request();
    }
  }, [wakeLock.isSupported, wakeLock.request]);

  const _stopTracking = useCallback(() => {
    if (trackingIntervalRef.current !== null) {
      navigator.geolocation.clearWatch(trackingIntervalRef.current);
      trackingIntervalRef.current = null;
    }
    if (openedPollRef.current !== null) {
      clearInterval(openedPollRef.current);
      openedPollRef.current = null;
    }
    if (trackingId) {
      const stored = localStorage.getItem(`tracking_${trackingId}`);
      const parsed = stored ? JSON.parse(stored) : {};
      localStorage.setItem(
        `tracking_${trackingId}`,
        JSON.stringify({ ...parsed, active: false }),
      );
      trackingActor?.stopTracking(trackingId).catch(() => {});
    }
    setIsTracking(false);
  }, [trackingId, trackingActor]);

  // Poll backend every 3s to check if recipient opened the tracking link
  // biome-ignore lint/correctness/useExhaustiveDependencies: actor is stable, trackingActor used inside
  useEffect(() => {
    if (!trackingId || !isTracking || !actor) return;
    if (trackingOpened) return; // Already opened, no need to poll

    openedPollRef.current = window.setInterval(async () => {
      try {
        const opened = await trackingActor!.isTrackingOpened(trackingId);
        if (opened) {
          setTrackingOpened(true);
          if (openedPollRef.current !== null) {
            clearInterval(openedPollRef.current);
            openedPollRef.current = null;
          }
        }
      } catch {
        // ignore
      }
    }, 3000);

    return () => {
      if (openedPollRef.current !== null) {
        clearInterval(openedPollRef.current);
        openedPollRef.current = null;
      }
    };
  }, [trackingId, isTracking, trackingActor, trackingOpened]);

  const downloadAlertHistory = () => {
    if (alertHistory.length === 0) return;
    const lines = ["Alertes.App — Historique des alertes", ""];
    alertHistory.forEach((entry, i) => {
      const d = new Date(entry.sentAt);
      const dateStr = d.toLocaleDateString("fr-FR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      const timeStr = d.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      lines.push(`#${i + 1} - ${dateStr}`);
      lines.push(`Heure d'envoi : ${timeStr}`);
      lines.push(
        `Coordonnées : ${entry.lat.toFixed(6)}, ${entry.lng.toFixed(6)}`,
      );
      lines.push(`Lien Google Maps : ${entry.mapsUrl}`);
      lines.push(`Lien de suivi tracking : ${entry.trackingUrl}`);
      lines.push("---");
      lines.push("");
    });
    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "alertes-historique.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (trackingIntervalRef.current !== null) {
        navigator.geolocation.clearWatch(trackingIntervalRef.current);
      }
      if (openedPollRef.current !== null) {
        clearInterval(openedPollRef.current);
      }
    };
  }, []);

  const lat = geo.position?.coords.latitude;
  const lng = geo.position?.coords.longitude;
  const accuracy = geo.position?.coords.accuracy;
  const canAlert = !!lat && !!lng && !!config.name && !!config.phone;
  const geoAddress = useReverseGeocode(lat, lng);

  const geoAddressRef = useRef<string | null>(null);
  useEffect(() => {
    geoAddressRef.current = geoAddress;
  }, [geoAddress]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: t is a stable locale object
  const handleAlert = useCallback(() => {
    if (isLimitReached) {
      setPricingOpen(true);
      return;
    }

    const currentLat = geo.position?.coords.latitude;
    const currentLng = geo.position?.coords.longitude;
    if (!currentLat || !currentLng) return;
    if (!config.name || !config.phone) return;

    const newId = generateTrackingId();
    const startedAt = Date.now();

    // Start backend tracking
    trackingActor?.startTracking(newId, currentLat, currentLng).catch(() => {});

    // Save to localStorage
    localStorage.setItem(
      `tracking_${newId}`,
      JSON.stringify({
        lat: currentLat,
        lng: currentLng,
        active: true,
        startedAt,
      }),
    );

    // Stop any existing watch
    if (trackingIntervalRef.current !== null) {
      navigator.geolocation.clearWatch(trackingIntervalRef.current);
    }
    if (openedPollRef.current !== null) {
      clearInterval(openedPollRef.current);
      openedPollRef.current = null;
    }

    // Use watchPosition for precise real-time GPS tracking
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const newLat = pos.coords.latitude;
        const newLng = pos.coords.longitude;
        trackingActor?.updateTracking(newId, newLat, newLng).catch(() => {});
        const stored = localStorage.getItem(`tracking_${newId}`);
        const parsed = stored ? JSON.parse(stored) : {};
        localStorage.setItem(
          `tracking_${newId}`,
          JSON.stringify({ ...parsed, lat: newLat, lng: newLng }),
        );
      },
      () => {},
      { enableHighAccuracy: true, maximumAge: 0, timeout: 5000 },
    );
    trackingIntervalRef.current = watchId;

    setTrackingId(newId);
    setIsTracking(true);
    setTrackingStartedAt(startedAt);
    setTrackingOpened(false);
    consumeAlert();

    // Save alert to history
    const mapsUrl = `https://maps.google.com/?q=${currentLat},${currentLng}`;
    const trackingUrl = getTrackingUrl(newId);
    const newEntry = {
      id: newId,
      sentAt: startedAt,
      lat: currentLat,
      lng: currentLng,
      mapsUrl,
      trackingUrl,
    };
    setAlertHistory((prev) => {
      const updated = [...prev, newEntry];
      localStorage.setItem("alertes_history", JSON.stringify(updated));
      return updated;
    });

    const msg = t.whatsappMessage(
      currentLat,
      currentLng,
      config.name,
      getTrackingUrl(newId),
      geoAddressRef.current ?? undefined,
    );
    window.location.href = `https://wa.me/${formatPhone(config.phone)}?text=${encodeURIComponent(msg)}`;
  }, [isLimitReached, geo.position, config, trackingActor, consumeAlert]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 sm:px-6 h-14 border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <button
          type="button"
          data-ocid="home.landing.button"
          onClick={onNavigateLanding}
          className="brand-title text-xl sm:text-2xl hover:opacity-80 transition-opacity flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0"
          aria-label="Voir la page de présentation"
        >
          Alertes.App
          <ExternalLink
            className="w-3 h-3 opacity-40 hover:opacity-80 mt-0.5"
            style={{
              WebkitTextFillColor: "unset",
              color: "oklch(var(--alert-red))",
            }}
          />
        </button>

        <div className="flex items-center gap-1">
          <LanguageSelector />
          <Button
            data-ocid="home.about.button"
            variant="ghost"
            size="sm"
            onClick={onNavigateAbout}
            className="text-sm font-medium hover:text-alert-red hover:bg-alert-red/10 transition-colors h-9 px-3"
          >
            <Info className="w-3.5 h-3.5 mr-1.5" />
            <span className="hidden sm:inline">À propos</span>
          </Button>

          <Button
            data-ocid="home.settings.open_modal_button"
            variant="ghost"
            size="icon"
            onClick={() => setSettingsOpen(true)}
            className="h-9 w-9 hover:text-alert-red hover:bg-alert-red/10 transition-colors"
            aria-label="Paramètres"
          >
            <Settings className="w-4 h-4" />
          </Button>

          {wakeLock.isSupported && (
            <Button
              data-ocid="home.wakelock.toggle"
              variant="ghost"
              size="icon"
              onClick={() =>
                wakeLock.isActive ? wakeLock.release() : wakeLock.request()
              }
              className={`h-9 w-9 transition-colors ${
                wakeLock.isActive
                  ? "text-alert-red bg-alert-red/10"
                  : "hover:text-alert-red hover:bg-alert-red/10"
              }`}
              aria-label={
                wakeLock.isActive
                  ? "Désactiver le maintien de l'écran allumé"
                  : "Maintenir l'écran allumé"
              }
            >
              {wakeLock.isActive ? (
                <span className="relative flex items-center justify-center w-4 h-4">
                  <span className="absolute inset-0 rounded-full bg-alert-red/20 animate-ping" />
                  <MonitorOff className="w-4 h-4 relative z-10" />
                </span>
              ) : (
                <MonitorOff className="w-4 h-4 opacity-40" />
              )}
            </Button>
          )}

          <Button
            data-ocid="home.theme.toggle"
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            className="h-9 w-9 hover:text-alert-red hover:bg-alert-red/10 transition-colors"
            aria-label={
              theme === "dark" ? "Passer en mode jour" : "Passer en mode nuit"
            }
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-4 h-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-4 h-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center px-4 py-8 relative">
        {/* Background glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="w-[400px] h-[400px] rounded-full opacity-10"
            style={{
              background:
                "radial-gradient(circle, oklch(var(--alert-red)) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* GPS Status */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full max-w-sm mb-4 text-center"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full neon-border bg-card/80 backdrop-blur-sm"
            data-ocid="home.gps.panel"
          >
            <MapPin className="w-3.5 h-3.5 text-alert-red flex-shrink-0" />
            {geo.isLoading && !geo.position ? (
              <span className="coords-text text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full border border-muted-foreground border-t-transparent animate-spin" />
                Localisation en cours...
              </span>
            ) : geo.position ? (
              <span className="coords-text text-xs">
                <span className="status-dot inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5" />
                <span className="text-muted-foreground">LAT </span>
                <span className="font-medium">{lat?.toFixed(6)}°</span>
                <span className="text-muted-foreground mx-1.5">LNG </span>
                <span className="font-medium">{lng?.toFixed(6)}°</span>
                {accuracy && (
                  <span className="text-muted-foreground ml-1.5">
                    ±{Math.round(accuracy)}m
                  </span>
                )}
              </span>
            ) : (
              <span className="coords-text text-xs text-muted-foreground">
                {geo.error || "Position indisponible"}
              </span>
            )}
          </div>

          {config.name && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-2 text-xs text-muted-foreground"
            >
              Contact d'urgence :{" "}
              <span className="font-semibold text-foreground">
                {config.name}
              </span>
            </motion.p>
          )}

          {/* Reverse geocoded address */}
          {geoAddress && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-1 text-xs font-mono text-center px-2"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              📍 {geoAddress}
            </motion.p>
          )}

          {/* Quota / Plan badge */}
          <div
            className="mt-2 text-xs text-center"
            data-ocid="home.quota.panel"
          >
            {subscriptionActive && activePlanName ? (
              <span
                className="font-semibold"
                style={{ color: "oklch(0.65 0.2 150)" }}
                data-ocid="home.plan.success_state"
              >
                ✓ Plan {activePlanName} actif
              </span>
            ) : (
              <span
                className="text-muted-foreground"
                data-ocid="home.quota.success_state"
              >
                {alertsRemaining} alerte{alertsRemaining > 1 ? "s" : ""}{" "}
                gratuite{alertsRemaining > 1 ? "s" : ""} restante
                {alertsRemaining > 1 ? "s" : ""}
              </span>
            )}
          </div>
        </motion.div>

        {/* Big Red ALERTE Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, type: "spring", stiffness: 200 }}
          className="w-full max-w-sm mb-6 flex flex-col items-center gap-3"
        >
          <div className="relative flex-shrink-0">
            {/* Pulsing ring */}
            {canAlert && !isTracking && (
              <span
                className="absolute inset-0 rounded-full animate-ping opacity-20"
                style={{ background: "oklch(var(--alert-red))" }}
              />
            )}
            <button
              type="button"
              onClick={handleAlert}
              disabled={!canAlert}
              data-ocid="home.alert.primary_button"
              className="relative w-40 h-40 rounded-full font-bold text-white text-2xl tracking-widest transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed shadow-2xl"
              style={{
                background: canAlert
                  ? "oklch(var(--alert-red))"
                  : "oklch(var(--muted))",
                boxShadow: canAlert
                  ? "0 0 40px oklch(var(--alert-red) / 0.5), 0 0 80px oklch(var(--alert-red) / 0.2)"
                  : "none",
              }}
              aria-label="Envoyer une alerte"
            >
              <span className="flex flex-col items-center gap-1">
                <svg
                  viewBox="0 0 24 24"
                  fill="white"
                  className="w-10 h-10"
                  aria-hidden="true"
                >
                  <path d="M13 2L4.5 13.5H11L10 22L19.5 10.5H13L13 2Z" />
                </svg>
                <span className="text-base font-black tracking-[0.2em]">
                  {t.alertButton}
                </span>
              </span>
            </button>
          </div>

          {/* Police call button */}
          <a
            href={`tel:${getPoliceNumber(lang)}`}
            data-ocid="home.call_police.button"
            aria-label={`${t.callPolice} — ${getPoliceNumber(lang)}`}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold font-mono transition-all hover:scale-105 active:scale-95 no-underline"
            style={{
              borderColor: "oklch(var(--alert-red) / 0.5)",
              color: "oklch(var(--alert-red))",
              background: "oklch(var(--alert-red) / 0.07)",
            }}
          >
            <Phone className="w-4 h-4 flex-shrink-0" />
            <span>{t.callPolice}</span>
            <span
              className="px-1.5 py-0.5 rounded text-[10px] tracking-widest"
              style={{
                background: "oklch(var(--alert-red) / 0.15)",
                color: "oklch(var(--alert-red))",
              }}
            >
              {getPoliceNumber(lang)}
            </span>
          </a>

          {/* État du bouton ALERTE */}
          {canAlert ? (
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-green-500" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: "oklch(0.65 0.2 150)" }}
                >
                  {t.readyStatus} — Appuyez en cas d'urgence
                </span>
              </div>
              <p className="text-xs text-muted-foreground/70 max-w-xs">
                WhatsApp s'ouvre avec votre position. Précisez votre situation
                avant d'envoyer.
              </p>
            </div>
          ) : !geo.position ? (
            <p className="text-xs text-muted-foreground text-center max-w-xs">
              {t.waitingGPS}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="text-xs underline text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.configureContact}
            </button>
          )}
        </motion.div>

        {/* OpenStreetMap */}
        {lat !== undefined && lng !== undefined && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-sm mb-6"
          >
            <MapView lat={lat} lng={lng} />
          </motion.div>
        )}

        {/* Indicateur d'ouverture du lien de suivi — discret, lecture seule */}
        {trackingId && isTracking && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-sm mb-4"
            data-ocid="home.tracking.opened_indicator"
          >
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono"
              style={{
                borderColor: trackingOpened
                  ? "oklch(0.65 0.2 150 / 0.4)"
                  : "oklch(var(--border) / 0.35)",
                background: trackingOpened
                  ? "oklch(0.65 0.2 150 / 0.06)"
                  : "oklch(var(--card) / 0.4)",
                color: trackingOpened
                  ? "oklch(0.65 0.2 150)"
                  : "oklch(var(--muted-foreground) / 0.7)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{
                  background: trackingOpened
                    ? "oklch(0.65 0.2 150)"
                    : "oklch(var(--muted-foreground) / 0.4)",
                }}
              />
              {trackingOpened
                ? "Lien de suivi ouvert par le destinataire"
                : "En attente d'ouverture du lien par le destinataire"}
            </div>
          </motion.div>
        )}

        {/* Numéros d'urgence */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="w-full max-w-sm mb-4"
        >
          <div className="rounded-xl border border-border/40 bg-card/50 p-3">
            <p className="text-center text-[10px] font-mono text-muted-foreground/60 tracking-widest uppercase mb-2">
              {t.emergencyTitle}
            </p>
            <EmergencyBadges lang={lang} />
          </div>
        </motion.div>

        {/* "J'ai un code" button */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="w-full max-w-sm mb-4"
        >
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-border/50 text-sm text-muted-foreground hover:text-foreground hover:border-alert-red/40 transition-colors"
            onClick={() => setCodeModalOpen(true)}
            data-ocid="home.code_activation.button"
          >
            <KeyRound className="w-4 h-4" />
            J'ai un code d'activation
          </button>
        </motion.div>

        {/* Télécharger l'historique — abonnés seulement */}
        {subscriptionActive && alertHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="w-full max-w-sm mb-4"
          >
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-border/50 text-sm text-muted-foreground hover:text-foreground hover:border-alert-red/40 transition-colors"
              onClick={downloadAlertHistory}
              data-ocid="home.history.download_button"
            >
              <Download className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">
                Historique ({alertHistory.length} alerte
                {alertHistory.length > 1 ? "s" : ""})
              </span>
            </button>
          </motion.div>
        )}

        {/* Mes fonctionnalités (abonnés seulement) */}
        {subscriptionActive && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="w-full max-w-sm mb-4"
            data-ocid="home.features.section"
          >
            <div
              className="section-label text-center mb-3"
              style={{ color: "oklch(var(--alert-red))" }}
            >
              ◆ mes fonctionnalités
            </div>
            <div className="grid grid-cols-2 gap-2">
              {(planKey === "pro" || planKey === "securite_plus") &&
                onNavigateFlyer && (
                  <button
                    type="button"
                    onClick={onNavigateFlyer}
                    className="min-w-0 flex flex-col items-center gap-1.5 p-3 rounded-xl neon-border bg-card hover:scale-[1.03] transition-transform text-center"
                    data-ocid="home.flyer.button"
                  >
                    <CreditCard
                      className="w-5 h-5 flex-shrink-0"
                      style={{ color: "oklch(var(--alert-red))" }}
                    />
                    <span className="text-xs font-semibold leading-tight truncate w-full text-center">
                      Carte de visite
                    </span>
                  </button>
                )}
              {(planKey === "pro" || planKey === "securite_plus") &&
                onNavigateSupport && (
                  <button
                    type="button"
                    onClick={onNavigateSupport}
                    className="min-w-0 flex flex-col items-center gap-1.5 p-3 rounded-xl neon-border bg-card hover:scale-[1.03] transition-transform text-center"
                    data-ocid="home.support.button"
                  >
                    <HeadphonesIcon
                      className="w-5 h-5 flex-shrink-0"
                      style={{ color: "oklch(var(--alert-red))" }}
                    />
                    <span className="text-xs font-semibold leading-tight truncate w-full text-center">
                      Support prioritaire
                    </span>
                  </button>
                )}
              {planKey === "securite_plus" && onNavigateEarlyAccess && (
                <button
                  type="button"
                  onClick={onNavigateEarlyAccess}
                  className="min-w-0 flex flex-col items-center gap-1.5 p-3 rounded-xl neon-border bg-card hover:scale-[1.03] transition-transform text-center col-span-2 sm:col-span-1"
                  data-ocid="home.early_access.button"
                >
                  <Sparkles
                    className="w-5 h-5 flex-shrink-0"
                    style={{ color: "oklch(var(--alert-red))" }}
                  />
                  <span className="text-xs font-semibold leading-tight truncate w-full text-center">
                    Accès anticipé
                  </span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center border-t border-border/30 space-y-1">
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} Alertes.App — Produit numérique français
          · Digital Agency, Évian-les-Bains, France
        </p>
        <p className="text-xs text-muted-foreground/40">
          🇫🇷 Conforme au droit français du numérique · RGPD ·{" "}
          {onNavigateLegal && (
            <button
              type="button"
              onClick={onNavigateLegal}
              className="underline hover:text-alert-red transition-colors"
              data-ocid="home.legal.link"
            >
              Mentions légales & CGV
            </button>
          )}
        </p>
        <p className="text-xs text-muted-foreground/30">
          Conçu avec ♥ via{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-alert-red transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Settings Modal */}
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        config={config}
        theme={theme}
        onSave={onSettingsSave}
        onLogout={onLogout}
        onReset={onReset}
      />

      {/* Pricing Modal */}
      <PricingModal
        open={pricingOpen}
        onClose={() => setPricingOpen(false)}
        actor={actor}
      />

      {/* Code Activation Modal */}
      <CodeActivationModal
        open={codeModalOpen}
        onClose={() => setCodeModalOpen(false)}
        onCodeActivated={() => setCodeModalOpen(false)}
        actor={actor}
      />
    </div>
  );
}

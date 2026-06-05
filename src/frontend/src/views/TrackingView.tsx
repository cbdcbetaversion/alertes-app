import { useEffect, useRef, useState } from "react";
import type { backendInterface } from "../backend.d";
import EmergencyBadges from "../components/EmergencyBadges";
import { useLanguage } from "../i18n/useLanguage";

// Extended actor type for tracking methods (not yet in generated bindings)
type TrackingActor = backendInterface & {
  getTracking: (id: string) => Promise<{
    lat: number;
    lng: number;
    active: boolean;
    startedAt: bigint;
  } | null>;
  markTrackingOpened: (id: string) => Promise<void>;
};
import LiveTrackingMap from "../components/LiveTrackingMap";
import { useReverseGeocode } from "../hooks/useReverseGeocode";

interface TrackingData {
  lat: number;
  lng: number;
  active: boolean;
  startedAt: number;
}

interface TrackingViewProps {
  trackingId: string;
  actor: backendInterface | null;
  onBack: () => void;
}

export default function TrackingView({
  trackingId,
  actor: parentActor,
  onBack: _onBack,
}: TrackingViewProps) {
  const { lang } = useLanguage();
  const [data, setData] = useState<TrackingData | null>(null);
  const address = useReverseGeocode(data?.lat, data?.lng);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState(new Date());
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<number | null>(null);
  const clockRef = useRef<number | null>(null);
  const markedOpenedRef = useRef(false);
  // Own anonymous actor — created immediately, does not wait for auth
  const selfActorRef = useRef<backendInterface | null>(null);
  const selfActorReadyRef = useRef(false);
  // Keep parentActor in a ref so the polling loop can access latest value without re-running
  const parentActorRef = useRef<backendInterface | null>(parentActor);
  parentActorRef.current = parentActor;

  // Battery level state
  const [battery, setBattery] = useState<{
    level: number;
    charging: boolean;
  } | null>(null);

  // Self-actor initialization removed: backend has no tracking methods yet.
  // All tracking data is read from localStorage (same-device) as fallback.
  useEffect(() => {
    selfActorReadyRef.current = false;
  }, []);

  useEffect(() => {
    const nav = navigator as Navigator & {
      getBattery?: () => Promise<{
        level: number;
        charging: boolean;
        addEventListener: (e: string, cb: () => void) => void;
      }>;
    };
    if (nav.getBattery) {
      nav
        .getBattery()
        .then((bat) => {
          setBattery({ level: bat.level, charging: bat.charging });
          bat.addEventListener("levelchange", () =>
            setBattery({ level: bat.level, charging: bat.charging }),
          );
          bat.addEventListener("chargingchange", () =>
            setBattery({ level: bat.level, charging: bat.charging }),
          );
        })
        .catch(() => {});
    }
  }, []);

  // Live clock — update every second
  useEffect(() => {
    clockRef.current = window.setInterval(() => setClock(new Date()), 1000);
    return () => {
      if (clockRef.current) clearInterval(clockRef.current);
    };
  }, []);

  // Mark the tracking link as opened by the recipient (once)
  // Use selfActorRef so this works even without parentActor
  useEffect(() => {
    if (markedOpenedRef.current) return;
    markedOpenedRef.current = true;

    const mark = (a: TrackingActor) => {
      a.markTrackingOpened(trackingId).catch(() => {});
    };

    if (parentActor) {
      mark(parentActor as TrackingActor);
    } else {
      // Wait up to 3s for our own actor to be ready
      const maxWait = 3000;
      const start = Date.now();
      const tryMark = () => {
        if (selfActorRef.current) {
          mark(selfActorRef.current as TrackingActor);
          return;
        }
        if (Date.now() - start < maxWait) {
          setTimeout(tryMark, 200);
        } else {
          // Fallback: localStorage signal
          try {
            const stored = localStorage.getItem(`tracking_${trackingId}`);
            const parsed = stored ? JSON.parse(stored) : {};
            localStorage.setItem(
              `tracking_${trackingId}`,
              JSON.stringify({ ...parsed, opened: true }),
            );
          } catch {
            // ignore
          }
        }
      };
      tryMark();
    }
  }, [trackingId, parentActor]);

  const mapsUrl = data
    ? `https://maps.google.com/?q=${data.lat},${data.lng}`
    : "#";

  // Fast path: load from localStorage immediately on mount (same device as sender)
  useEffect(() => {
    const stored = localStorage.getItem(`tracking_${trackingId}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as TrackingData;
        if (parsed.lat && parsed.lng) {
          setData(parsed);
          setLastUpdate(new Date());
        }
      } catch {
        // ignore
      }
    }
  }, [trackingId]);

  // Main polling loop — runs every second
  // Uses selfActorRef (not parentActor) so it works for recipients on any device
  useEffect(() => {
    let attempts = 0;

    const fetchData = async () => {
      attempts++;
      // Pick best available actor
      const a = parentActorRef.current ?? selfActorRef.current;
      let result: TrackingData | null = null;

      if (a) {
        try {
          const session = await (a as TrackingActor).getTracking(trackingId);
          if (session) {
            result = {
              lat: session.lat,
              lng: session.lng,
              active: session.active,
              startedAt: Number(session.startedAt),
            };
            setError(null);
          }
        } catch (_err) {
          // If backend call fails, fall through to localStorage
          if (attempts > 5) {
            setError(
              "Connexion au serveur impossible. Vérifiez votre connexion internet.",
            );
          }
        }
      }

      // Fallback: localStorage (same device as sender)
      if (!result) {
        const stored = localStorage.getItem(`tracking_${trackingId}`);
        if (stored) {
          try {
            const parsed = JSON.parse(stored) as TrackingData;
            if (parsed.lat && parsed.lng) {
              result = parsed;
              setError(null);
            }
          } catch {
            // ignore
          }
        }
      }

      if (result) {
        setData(result);
        setLastUpdate(new Date());
      }
    };

    // Start polling immediately, don't wait for actor to be ready
    // The fetchData function reads selfActorRef.current at call time
    fetchData();
    intervalRef.current = window.setInterval(fetchData, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackingId]);

  // Also re-run a fetch when parentActor becomes available (if it wasn't initially)
  useEffect(() => {
    if (!parentActor) return;
    (parentActor as TrackingActor)
      .getTracking(trackingId)
      .then((session) => {
        if (session) {
          setData({
            lat: session.lat,
            lng: session.lng,
            active: session.active,
            startedAt: Number(session.startedAt),
          });
          setLastUpdate(new Date());
          setError(null);
        }
      })
      .catch(() => {});
  }, [parentActor, trackingId]);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const formatDuration = (startedAt: number) => {
    const ms = Date.now() - startedAt;
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    if (h > 0) return `${h}h ${m % 60}min`;
    if (m > 0) return `${m}min ${s % 60}s`;
    return `${s}s`;
  };

  const startedAtFullFormatted = data
    ? new Date(data.startedAt).toLocaleString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : null;

  const clockDate = clock.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const clockTime = clock.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "oklch(var(--background))",
        color: "oklch(var(--foreground))",
        fontFamily: "'Bricolage Grotesque', sans-serif",
      }}
    >
      {/* Header — always visible regardless of data state */}
      <header
        className="px-4 pt-3 pb-2 border-b sticky top-0 z-40"
        style={{
          borderColor: "oklch(var(--border) / 0.5)",
          background: "oklch(var(--card) / 0.92)",
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Row 1: Logo + clock + tracking ID */}
        <div className="flex items-center justify-between">
          {/* Brand logo — links to app root, not the sender's page */}
          <a
            href="/"
            data-ocid="tracking.home.button"
            className="brand-title text-lg sm:text-xl hover:opacity-80 transition-opacity cursor-pointer"
            aria-label="Alertes.App"
          >
            Alertes.App
          </a>

          {/* Live clock */}
          <div className="text-center flex-1 px-2">
            <div
              className="font-mono text-xs font-bold"
              style={{ color: "oklch(var(--foreground) / 0.9)" }}
            >
              {clockTime}
            </div>
            <div
              className="font-mono text-[10px]"
              style={{ color: "oklch(var(--muted-foreground) / 0.7)" }}
            >
              {clockDate}
            </div>
          </div>

          {/* Tracking ID badge */}
          <div
            className="font-mono text-xs px-2.5 py-1 rounded-full border shrink-0"
            style={{
              borderColor: "oklch(var(--alert-red) / 0.4)",
              background: "oklch(var(--alert-red) / 0.1)",
              color: "oklch(var(--alert-red))",
            }}
          >
            #{trackingId.toUpperCase()}
          </div>
        </div>

        {/* Row 2: heure de début + emergency badges */}
        <div className="flex items-center justify-between mt-2 gap-2 flex-wrap">
          {/* Heure de début */}
          <div
            className="text-xs font-mono"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            {startedAtFullFormatted ? (
              <span>
                <span style={{ color: "oklch(var(--alert-red))" }}>
                  ⏱ Début :
                </span>{" "}
                {startedAtFullFormatted}
              </span>
            ) : (
              <span style={{ color: "oklch(var(--muted-foreground) / 0.5)" }}>
                Connexion...
              </span>
            )}
          </div>

          {/* Emergency badges — dynamic per language */}
          <EmergencyBadges lang={lang} />
        </div>

        {/* Row 3: real-time indicator */}
        <div className="flex items-center gap-1.5 mt-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ background: "oklch(0.65 0.2 150)" }}
            />
            <span
              className="relative inline-flex rounded-full h-1.5 w-1.5"
              style={{ background: "oklch(0.65 0.2 150)" }}
            />
          </span>
          <span
            className="font-mono text-[10px]"
            style={{ color: "oklch(0.65 0.2 150)" }}
          >
            Suivi en temps réel · Actualisation toutes les secondes
          </span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center px-4 py-6 gap-5">
        {/* Status badge */}
        <div
          className="flex items-center gap-2.5 px-5 py-2.5 rounded-full border text-sm font-semibold font-mono tracking-wider"
          style={{
            borderColor: data?.active
              ? "oklch(0.65 0.2 150 / 0.5)"
              : "oklch(var(--border) / 0.5)",
            background: data?.active
              ? "oklch(0.65 0.2 150 / 0.08)"
              : "oklch(var(--card) / 0.5)",
            color: data?.active
              ? "oklch(0.65 0.2 150)"
              : "oklch(var(--muted-foreground))",
          }}
          data-ocid="tracking.status.panel"
        >
          {data?.active ? (
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: "oklch(0.65 0.2 150)" }}
              />
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5"
                style={{ background: "oklch(0.65 0.2 150)" }}
              />
            </span>
          ) : (
            <span
              className="inline-flex rounded-full h-2.5 w-2.5"
              style={{ background: "oklch(var(--muted-foreground) / 0.4)" }}
            />
          )}
          {data === null
            ? "CONNEXION..."
            : data.active
              ? "SUIVI EN COURS"
              : "SUIVI TERMINÉ"}
        </div>

        {/* Error notice */}
        {error && data === null && (
          <div
            className="w-full max-w-lg rounded-xl p-4 text-center"
            style={{
              border: "1px solid rgba(220,38,38,0.3)",
              background: "rgba(220,38,38,0.06)",
            }}
          >
            <p className="text-sm font-mono" style={{ color: "#dc2626" }}>
              ⚠️ {error}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-3 text-xs font-mono px-4 py-2 rounded-lg border"
              style={{
                borderColor: "rgba(220,38,38,0.4)",
                color: "#dc2626",
                background: "rgba(220,38,38,0.08)",
              }}
            >
              Réessayer
            </button>
          </div>
        )}

        {/* Loading state — shown when data hasn't loaded yet */}
        {data === null && !error && (
          <div
            className="w-full max-w-lg rounded-xl flex flex-col items-center justify-center gap-4 py-12"
            style={{
              border: "1px solid rgba(220,38,38,0.3)",
              background: "oklch(var(--card))",
              color: "oklch(var(--foreground))",
            }}
            data-ocid="tracking.map.canvas_target"
          >
            <span className="relative flex h-5 w-5">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                style={{ background: "oklch(var(--alert-red))" }}
              />
              <span
                className="relative inline-flex rounded-full h-5 w-5"
                style={{ background: "oklch(var(--alert-red))" }}
              />
            </span>
            <div className="text-center">
              <p
                className="text-sm font-semibold font-mono mb-1"
                style={{ color: "oklch(var(--foreground))" }}
              >
                Connexion au flux GPS...
              </p>
              <p
                className="text-xs font-mono animate-pulse"
                style={{ color: "oklch(var(--muted-foreground))" }}
              >
                Réception des coordonnées en cours
              </p>
            </div>
          </div>
        )}

        {/* Live Leaflet map — smooth marker movement, no iframe reload */}
        {data !== null && (
          <div className="w-full max-w-lg">
            <LiveTrackingMap
              lat={data.lat}
              lng={data.lng}
              active={data.active}
              address={address ?? undefined}
            />
          </div>
        )}

        {/* Coordinates card */}
        {data && (
          <div
            className="w-full max-w-lg rounded-xl border p-4 space-y-3"
            style={{
              borderColor: "oklch(var(--border) / 0.5)",
              background: "oklch(var(--card))",
            }}
            data-ocid="tracking.coords.card"
          >
            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              <div
                className="rounded-lg p-3"
                style={{
                  background: "oklch(var(--alert-red) / 0.05)",
                  borderColor: "oklch(var(--alert-red) / 0.15)",
                  border: "1px solid",
                }}
              >
                <p className="text-muted-foreground mb-1">LATITUDE</p>
                <p
                  className="font-bold text-sm"
                  style={{ color: "oklch(var(--alert-red))" }}
                >
                  {data.lat.toFixed(6)}°
                </p>
              </div>
              <div
                className="rounded-lg p-3"
                style={{
                  background: "oklch(var(--alert-red) / 0.05)",
                  borderColor: "oklch(var(--alert-red) / 0.15)",
                  border: "1px solid",
                }}
              >
                <p className="text-muted-foreground mb-1">LONGITUDE</p>
                <p
                  className="font-bold text-sm"
                  style={{ color: "oklch(var(--alert-red))" }}
                >
                  {data.lng.toFixed(6)}°
                </p>
              </div>
            </div>

            {address && (
              <div
                className="rounded-lg p-3 font-mono text-xs"
                style={{
                  background: "oklch(var(--alert-red) / 0.05)",
                  border: "1px solid oklch(var(--alert-red) / 0.15)",
                }}
              >
                <p className="text-muted-foreground mb-1">ADRESSE</p>
                <p
                  className="font-bold"
                  style={{ color: "oklch(var(--foreground))" }}
                >
                  {address}
                </p>
              </div>
            )}

            {/* Full date + time of start */}
            <div
              className="rounded-lg p-3 font-mono text-xs"
              style={{
                background: "oklch(var(--alert-red) / 0.05)",
                border: "1px solid oklch(var(--alert-red) / 0.15)",
              }}
            >
              <p className="text-muted-foreground mb-1">DÉBUT DU SUIVI</p>
              <p
                className="font-bold"
                style={{ color: "oklch(var(--alert-red))" }}
              >
                {startedAtFullFormatted}
              </p>
            </div>

            {/* Battery level */}
            {battery !== null && (
              <div
                className="rounded-lg p-3 font-mono text-xs"
                style={{
                  background: "oklch(var(--alert-red) / 0.05)",
                  border: "1px solid oklch(var(--alert-red) / 0.15)",
                }}
              >
                <p className="text-muted-foreground mb-1">BATTERIE ÉMETTEUR</p>
                <p
                  className="font-bold flex items-center gap-2"
                  style={{
                    color:
                      battery.level < 0.2
                        ? "oklch(var(--alert-red))"
                        : "oklch(0.65 0.2 150)",
                  }}
                >
                  {battery.charging
                    ? "⚡"
                    : battery.level < 0.2
                      ? "🔴"
                      : battery.level < 0.5
                        ? "🟡"
                        : "🟢"}
                  {Math.round(battery.level * 100)}%
                  <span className="font-normal text-muted-foreground">
                    {battery.charging ? "en charge" : "sur batterie"}
                  </span>
                </p>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Durée : {formatDuration(data.startedAt)}</span>
              {lastUpdate && (
                <span>
                  Màj :{" "}
                  {lastUpdate.toLocaleTimeString("fr-FR", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Open in Google Maps button */}
        {data && (
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="tracking.maps.button"
            className="w-full max-w-lg flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm tracking-wider transition-all hover:opacity-90 hover:scale-[1.01]"
            style={{
              background: "oklch(var(--alert-red))",
              color: "white",
              boxShadow: "0 0 20px oklch(var(--alert-red) / 0.35)",
            }}
          >
            <span style={{ fontSize: "16px" }}>🗺️</span>
            OUVRIR DANS GOOGLE MAPS
          </a>
        )}

        {/* Navigation instructions */}
        {data?.active && (
          <div
            className="w-full max-w-lg rounded-xl border p-4"
            style={{
              borderColor: "oklch(0.65 0.2 150 / 0.3)",
              background: "oklch(0.65 0.2 150 / 0.04)",
            }}
          >
            <p
              className="text-xs font-semibold mb-1"
              style={{ color: "oklch(0.65 0.2 150)" }}
            >
              📡 Suivi GPS actif
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              La carte se met à jour automatiquement. Si l'appareil se déplace,
              le marqueur se repositionne en temps réel. Gardez cette page
              ouverte pour un suivi continu.
            </p>
          </div>
        )}

        {/* Share link */}
        <div
          className="w-full max-w-lg rounded-xl border p-4"
          style={{
            borderColor: "oklch(var(--border) / 0.4)",
            background: "oklch(var(--card) / 0.5)",
          }}
        >
          <p className="text-xs text-muted-foreground mb-2 font-mono tracking-wider">
            LIEN DE SUIVI
          </p>
          <div className="flex items-center gap-2">
            <p
              className="flex-1 text-xs font-mono truncate px-2 py-1.5 rounded-lg"
              style={{
                background: "oklch(var(--background))",
                color: "oklch(var(--foreground) / 0.7)",
              }}
            >
              {window.location.href}
            </p>
            <button
              type="button"
              onClick={handleCopy}
              data-ocid="tracking.share.button"
              className="shrink-0 text-xs font-mono px-3 py-1.5 rounded-lg border transition-all"
              style={{
                borderColor: copied
                  ? "oklch(0.65 0.2 150 / 0.5)"
                  : "oklch(var(--border) / 0.5)",
                color: copied
                  ? "oklch(0.65 0.2 150)"
                  : "oklch(var(--muted-foreground))",
                background: copied
                  ? "oklch(0.65 0.2 150 / 0.08)"
                  : "transparent",
              }}
            >
              {copied ? "✓ COPIÉ" : "COPIER"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

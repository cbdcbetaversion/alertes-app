import { Toaster } from "@/components/ui/sonner";
import { useActor } from "@caffeineai/core-infrastructure";
import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { createActor } from "./backend";
import LanguageSelector from "./components/LanguageSelector";
import WhatsAppFloatingButton from "./components/WhatsAppFloatingButton";
import { useContactConfig } from "./hooks/useContactConfig";
import { useGeolocation } from "./hooks/useGeolocation";
import { useTheme } from "./hooks/useTheme";
import { LanguageProvider, useLanguage } from "./i18n/useLanguage";

const AboutView = lazy(() => import("./views/AboutView"));
const LandingView = lazy(() => import("./views/LandingView"));
const FlyerView = lazy(() => import("./views/FlyerView"));
const LegalView = lazy(() => import("./views/LegalView"));
const SupportView = lazy(() => import("./views/SupportView"));
const EarlyAccessView = lazy(() => import("./views/EarlyAccessView"));
const TrackingView = lazy(() => import("./views/TrackingView"));

import GeoPermissionView from "./views/GeoPermissionView";
import HomeView from "./views/HomeView";
import SetupView from "./views/SetupView";

type AppView =
  | "landing"
  | "geo_permission"
  | "setup"
  | "home"
  | "about"
  | "flyer"
  | "legal"
  | "support"
  | "early_access"
  | "tracking";

function AppInner() {
  const { lang } = useLanguage();

  useEffect(() => {
    const isRtl = lang === "ar";
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const geo = useGeolocation();
  const { config, saveConfig, clearConfig } = useContactConfig(null);
  const { actor: rawActor } = useActor(createActor);
  const actor = rawActor ?? null;

  const [view, setView] = useState<AppView>("landing");
  const [trackingViewId, setTrackingViewId] = useState<string>("");

  // Detect tracking hash on load
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith("#tracking/")) {
      const id = hash.slice("#tracking/".length);
      if (id) {
        setTrackingViewId(id);
        setView("tracking");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const navigateAfterPermission = useCallback(() => {
    const hasContact = !!(config.name && config.phone);
    if (hasContact) {
      setView("home");
    } else {
      setView("setup");
    }
  }, [config.name, config.phone]);

  const handleEnterApp = useCallback(() => {
    if (geo.permissionState === "granted") {
      const hasContact = !!(config.name && config.phone);
      if (hasContact) {
        setView("home");
      } else {
        setView("setup");
      }
    } else {
      setView("geo_permission");
    }
  }, [geo.permissionState, config.name, config.phone]);

  const handleSetupComplete = useCallback(
    async (name: string, phone: string) => {
      await saveConfig(name, phone, theme);
      setView("home");
    },
    [saveConfig, theme],
  );

  const handleSettingsSave = useCallback(
    async (name: string, phone: string, currentTheme: string) => {
      await saveConfig(name, phone, currentTheme);
    },
    [saveConfig],
  );

  const handleReset = useCallback(() => {
    clearConfig();
    setView("setup");
  }, [clearConfig]);

  return (
    <LanguageProvider>
      <AppInner />
      <div
        className="min-h-screen bg-background text-foreground"
        style={{ fontFamily: "Sora, sans-serif" }}
      >
        {view === "landing" && (
          <Suspense fallback={null}>
            <LandingView
              onEnterApp={handleEnterApp}
              onOpenFlyer={() => setView("flyer")}
              onOpenLegal={() => setView("legal")}
            />
          </Suspense>
        )}

        {view === "geo_permission" && (
          <div className="grid-bg scanlines min-h-screen">
            <GeoPermissionView
              geo={geo}
              onPermissionGranted={navigateAfterPermission}
            />
          </div>
        )}

        {view === "setup" && (
          <div className="grid-bg scanlines min-h-screen">
            <SetupView onComplete={handleSetupComplete} geo={geo} />
          </div>
        )}

        {view === "home" && (
          <div className="grid-bg scanlines min-h-screen">
            <HomeView
              geo={geo}
              config={config}
              theme={theme}
              actor={actor}
              onToggleTheme={toggleTheme}
              onNavigateAbout={() => setView("about")}
              onNavigateLanding={() => setView("landing")}
              onNavigateLegal={() => setView("legal")}
              onNavigateFlyer={() => setView("flyer")}
              onNavigateSupport={() => setView("support")}
              onNavigateEarlyAccess={() => setView("early_access")}
              onSettingsSave={handleSettingsSave}
              onLogout={undefined}
              onReset={handleReset}
            />
          </div>
        )}

        {view === "about" && (
          <div className="grid-bg scanlines min-h-screen">
            <Suspense fallback={null}>
              <AboutView onBack={() => setView("home")} actor={actor} />
            </Suspense>
          </div>
        )}

        {view === "flyer" && (
          <div className="min-h-screen bg-background">
            <Suspense fallback={null}>
              <FlyerView onBack={() => setView("landing")} />
            </Suspense>
          </div>
        )}

        {view === "legal" && (
          <div className="min-h-screen bg-background">
            <Suspense fallback={null}>
              <LegalView onBack={() => setView("landing")} />
            </Suspense>
          </div>
        )}

        {view === "support" && (
          <div className="grid-bg scanlines min-h-screen">
            <Suspense fallback={null}>
              <SupportView onBack={() => setView("home")} />
            </Suspense>
          </div>
        )}

        {view === "tracking" && (
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center">
                <span className="text-muted-foreground text-sm animate-pulse">
                  Chargement du suivi...
                </span>
              </div>
            }
          >
            <TrackingView
              trackingId={trackingViewId}
              actor={actor}
              onBack={() => {
                window.location.hash = "";
                setView("landing");
              }}
            />
          </Suspense>
        )}

        {view === "early_access" && (
          <div className="grid-bg scanlines min-h-screen">
            <Suspense fallback={null}>
              <EarlyAccessView onBack={() => setView("home")} />
            </Suspense>
          </div>
        )}

        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "oklch(var(--card))",
              color: "oklch(var(--foreground))",
              border: "1px solid oklch(var(--alert-red) / 0.4)",
            },
          }}
        />

        <WhatsAppFloatingButton />
      </div>
    </LanguageProvider>
  );
}

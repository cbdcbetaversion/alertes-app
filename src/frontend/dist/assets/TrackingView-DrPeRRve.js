import { r as reactExports, j as jsxRuntimeExports, g as useLanguage, y as useReverseGeocode, E as EmergencyBadges } from "./index-DK0SQ4gN.js";
function loadLeaflet() {
  return new Promise((resolve, reject) => {
    if (window.L) {
      resolve(window.L);
      return;
    }
    if (!document.querySelector('link[href*="leaflet"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => resolve(window.L);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}
function LiveTrackingMap({
  lat,
  lng,
  active,
  address
}) {
  const containerRef = reactExports.useRef(null);
  const mapRef = reactExports.useRef(null);
  const markerRef = reactExports.useRef(null);
  const circleRef = reactExports.useRef(null);
  const initLatRef = reactExports.useRef(lat);
  const initLngRef = reactExports.useRef(lng);
  const initAddressRef = reactExports.useRef(address);
  reactExports.useEffect(() => {
    let cancelled = false;
    loadLeaflet().then((L) => {
      const Leaflet = L;
      if (cancelled || !containerRef.current || mapRef.current) return;
      const map = Leaflet.map(containerRef.current, {
        center: [initLatRef.current, initLngRef.current],
        zoom: 17,
        zoomControl: true,
        attributionControl: false
      });
      Leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 20
      }).addTo(map);
      const pulsingHtml = `<style>@keyframes alertPulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(2);opacity:0}}</style><div style="position:relative;width:32px;height:32px"><div style="position:absolute;inset:0;border-radius:50%;background:rgba(220,38,38,.4);animation:alertPulse 1.5s ease-out infinite"></div><div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:16px;height:16px;border-radius:50%;background:#dc2626;border:2.5px solid white;box-shadow:0 0 8px rgba(220,38,38,.6)"></div></div>`;
      const alertIcon = Leaflet.divIcon({
        className: "",
        html: pulsingHtml,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });
      const marker = Leaflet.marker([initLatRef.current, initLngRef.current], {
        icon: alertIcon
      }).addTo(map);
      if (initAddressRef.current) {
        marker.bindPopup(initAddressRef.current).openPopup();
      }
      const circle = Leaflet.circle([initLatRef.current, initLngRef.current], {
        radius: 15,
        color: "#dc2626",
        fillColor: "#dc2626",
        fillOpacity: 0.1,
        weight: 1
      }).addTo(map);
      mapRef.current = map;
      markerRef.current = marker;
      circleRef.current = circle;
    });
    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
        circleRef.current = null;
      }
    };
  }, []);
  reactExports.useEffect(() => {
    if (!mapRef.current || !markerRef.current || !circleRef.current) return;
    const newLatLng = [lat, lng];
    markerRef.current.setLatLng(newLatLng);
    circleRef.current.setLatLng(newLatLng);
    mapRef.current.panTo(newLatLng, { animate: true, duration: 0.8 });
  }, [lat, lng]);
  reactExports.useEffect(() => {
    if (!markerRef.current || !address) return;
    const popup = markerRef.current.getPopup();
    if (popup) {
      popup.setContent(address);
    } else {
      markerRef.current.bindPopup(address).openPopup();
    }
  }, [address]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref: containerRef,
      style: {
        width: "100%",
        height: "320px",
        borderRadius: "12px",
        overflow: "hidden",
        border: active ? "1px solid rgba(220,38,38,0.4)" : "1px solid rgba(220,38,38,0.2)",
        boxShadow: active ? "0 0 30px rgba(220,38,38,0.15)" : "0 0 10px rgba(220,38,38,0.05)"
      },
      "data-ocid": "tracking.map.canvas_target"
    }
  );
}
function TrackingView({
  trackingId,
  actor: parentActor,
  onBack: _onBack
}) {
  const { lang } = useLanguage();
  const [data, setData] = reactExports.useState(null);
  const address = useReverseGeocode(data == null ? void 0 : data.lat, data == null ? void 0 : data.lng);
  const [lastUpdate, setLastUpdate] = reactExports.useState(null);
  const [copied, setCopied] = reactExports.useState(false);
  const [clock, setClock] = reactExports.useState(/* @__PURE__ */ new Date());
  const [error, setError] = reactExports.useState(null);
  const intervalRef = reactExports.useRef(null);
  const clockRef = reactExports.useRef(null);
  const markedOpenedRef = reactExports.useRef(false);
  const selfActorRef = reactExports.useRef(null);
  const selfActorReadyRef = reactExports.useRef(false);
  const parentActorRef = reactExports.useRef(parentActor);
  parentActorRef.current = parentActor;
  const [battery, setBattery] = reactExports.useState(null);
  reactExports.useEffect(() => {
    selfActorReadyRef.current = false;
  }, []);
  reactExports.useEffect(() => {
    const nav = navigator;
    if (nav.getBattery) {
      nav.getBattery().then((bat) => {
        setBattery({ level: bat.level, charging: bat.charging });
        bat.addEventListener(
          "levelchange",
          () => setBattery({ level: bat.level, charging: bat.charging })
        );
        bat.addEventListener(
          "chargingchange",
          () => setBattery({ level: bat.level, charging: bat.charging })
        );
      }).catch(() => {
      });
    }
  }, []);
  reactExports.useEffect(() => {
    clockRef.current = window.setInterval(() => setClock(/* @__PURE__ */ new Date()), 1e3);
    return () => {
      if (clockRef.current) clearInterval(clockRef.current);
    };
  }, []);
  reactExports.useEffect(() => {
    if (markedOpenedRef.current) return;
    markedOpenedRef.current = true;
    const mark = (a) => {
      a.markTrackingOpened(trackingId).catch(() => {
      });
    };
    if (parentActor) {
      mark(parentActor);
    } else {
      const maxWait = 3e3;
      const start = Date.now();
      const tryMark = () => {
        if (selfActorRef.current) {
          mark(selfActorRef.current);
          return;
        }
        if (Date.now() - start < maxWait) {
          setTimeout(tryMark, 200);
        } else {
          try {
            const stored = localStorage.getItem(`tracking_${trackingId}`);
            const parsed = stored ? JSON.parse(stored) : {};
            localStorage.setItem(
              `tracking_${trackingId}`,
              JSON.stringify({ ...parsed, opened: true })
            );
          } catch {
          }
        }
      };
      tryMark();
    }
  }, [trackingId, parentActor]);
  const mapsUrl = data ? `https://maps.google.com/?q=${data.lat},${data.lng}` : "#";
  reactExports.useEffect(() => {
    const stored = localStorage.getItem(`tracking_${trackingId}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.lat && parsed.lng) {
          setData(parsed);
          setLastUpdate(/* @__PURE__ */ new Date());
        }
      } catch {
      }
    }
  }, [trackingId]);
  reactExports.useEffect(() => {
    let attempts = 0;
    const fetchData = async () => {
      attempts++;
      const a = parentActorRef.current ?? selfActorRef.current;
      let result = null;
      if (a) {
        try {
          const session = await a.getTracking(trackingId);
          if (session) {
            result = {
              lat: session.lat,
              lng: session.lng,
              active: session.active,
              startedAt: Number(session.startedAt)
            };
            setError(null);
          }
        } catch (_err) {
          if (attempts > 5) {
            setError(
              "Connexion au serveur impossible. Vérifiez votre connexion internet."
            );
          }
        }
      }
      if (!result) {
        const stored = localStorage.getItem(`tracking_${trackingId}`);
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            if (parsed.lat && parsed.lng) {
              result = parsed;
              setError(null);
            }
          } catch {
          }
        }
      }
      if (result) {
        setData(result);
        setLastUpdate(/* @__PURE__ */ new Date());
      }
    };
    fetchData();
    intervalRef.current = window.setInterval(fetchData, 1e3);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [trackingId]);
  reactExports.useEffect(() => {
    if (!parentActor) return;
    parentActor.getTracking(trackingId).then((session) => {
      if (session) {
        setData({
          lat: session.lat,
          lng: session.lng,
          active: session.active,
          startedAt: Number(session.startedAt)
        });
        setLastUpdate(/* @__PURE__ */ new Date());
        setError(null);
      }
    }).catch(() => {
    });
  }, [parentActor, trackingId]);
  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    });
  };
  const formatDuration = (startedAt) => {
    const ms = Date.now() - startedAt;
    const s = Math.floor(ms / 1e3);
    const m = Math.floor(s / 60);
    const h = Math.floor(m / 60);
    if (h > 0) return `${h}h ${m % 60}min`;
    if (m > 0) return `${m}min ${s % 60}s`;
    return `${s}s`;
  };
  const startedAtFullFormatted = data ? new Date(data.startedAt).toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }) : null;
  const clockDate = clock.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
  const clockTime = clock.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex flex-col",
      style: {
        background: "oklch(var(--background))",
        color: "oklch(var(--foreground))",
        fontFamily: "'Bricolage Grotesque', sans-serif"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "header",
          {
            className: "px-4 pt-3 pb-2 border-b sticky top-0 z-40",
            style: {
              borderColor: "oklch(var(--border) / 0.5)",
              background: "oklch(var(--card) / 0.92)",
              backdropFilter: "blur(8px)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "/",
                    "data-ocid": "tracking.home.button",
                    className: "brand-title text-lg sm:text-xl hover:opacity-80 transition-opacity cursor-pointer",
                    "aria-label": "Alertes.App",
                    children: "Alertes.App"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center flex-1 px-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "font-mono text-xs font-bold",
                      style: { color: "oklch(var(--foreground) / 0.9)" },
                      children: clockTime
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "font-mono text-[10px]",
                      style: { color: "oklch(var(--muted-foreground) / 0.7)" },
                      children: clockDate
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "font-mono text-xs px-2.5 py-1 rounded-full border shrink-0",
                    style: {
                      borderColor: "oklch(var(--alert-red) / 0.4)",
                      background: "oklch(var(--alert-red) / 0.1)",
                      color: "oklch(var(--alert-red))"
                    },
                    children: [
                      "#",
                      trackingId.toUpperCase()
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2 gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "text-xs font-mono",
                    style: { color: "oklch(var(--muted-foreground))" },
                    children: startedAtFullFormatted ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(var(--alert-red))" }, children: "⏱ Début :" }),
                      " ",
                      startedAtFullFormatted
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(var(--muted-foreground) / 0.5)" }, children: "Connexion..." })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(EmergencyBadges, { lang })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-1.5 w-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                      style: { background: "oklch(0.65 0.2 150)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "relative inline-flex rounded-full h-1.5 w-1.5",
                      style: { background: "oklch(0.65 0.2 150)" }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-mono text-[10px]",
                    style: { color: "oklch(0.65 0.2 150)" },
                    children: "Suivi en temps réel · Actualisation toutes les secondes"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 flex flex-col items-center px-4 py-6 gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2.5 px-5 py-2.5 rounded-full border text-sm font-semibold font-mono tracking-wider",
              style: {
                borderColor: (data == null ? void 0 : data.active) ? "oklch(0.65 0.2 150 / 0.5)" : "oklch(var(--border) / 0.5)",
                background: (data == null ? void 0 : data.active) ? "oklch(0.65 0.2 150 / 0.08)" : "oklch(var(--card) / 0.5)",
                color: (data == null ? void 0 : data.active) ? "oklch(0.65 0.2 150)" : "oklch(var(--muted-foreground))"
              },
              "data-ocid": "tracking.status.panel",
              children: [
                (data == null ? void 0 : data.active) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2.5 w-2.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                      style: { background: "oklch(0.65 0.2 150)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "relative inline-flex rounded-full h-2.5 w-2.5",
                      style: { background: "oklch(0.65 0.2 150)" }
                    }
                  )
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "inline-flex rounded-full h-2.5 w-2.5",
                    style: { background: "oklch(var(--muted-foreground) / 0.4)" }
                  }
                ),
                data === null ? "CONNEXION..." : data.active ? "SUIVI EN COURS" : "SUIVI TERMINÉ"
              ]
            }
          ),
          error && data === null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full max-w-lg rounded-xl p-4 text-center",
              style: {
                border: "1px solid rgba(220,38,38,0.3)",
                background: "rgba(220,38,38,0.06)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono", style: { color: "#dc2626" }, children: [
                  "⚠️ ",
                  error
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => window.location.reload(),
                    className: "mt-3 text-xs font-mono px-4 py-2 rounded-lg border",
                    style: {
                      borderColor: "rgba(220,38,38,0.4)",
                      color: "#dc2626",
                      background: "rgba(220,38,38,0.08)"
                    },
                    children: "Réessayer"
                  }
                )
              ]
            }
          ),
          data === null && !error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full max-w-lg rounded-xl flex flex-col items-center justify-center gap-4 py-12",
              style: {
                border: "1px solid rgba(220,38,38,0.3)",
                background: "oklch(var(--card))",
                color: "oklch(var(--foreground))"
              },
              "data-ocid": "tracking.map.canvas_target",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-5 w-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "animate-ping absolute inline-flex h-full w-full rounded-full opacity-60",
                      style: { background: "oklch(var(--alert-red))" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "relative inline-flex rounded-full h-5 w-5",
                      style: { background: "oklch(var(--alert-red))" }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm font-semibold font-mono mb-1",
                      style: { color: "oklch(var(--foreground))" },
                      children: "Connexion au flux GPS..."
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs font-mono animate-pulse",
                      style: { color: "oklch(var(--muted-foreground))" },
                      children: "Réception des coordonnées en cours"
                    }
                  )
                ] })
              ]
            }
          ),
          data !== null && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            LiveTrackingMap,
            {
              lat: data.lat,
              lng: data.lng,
              active: data.active,
              address: address ?? void 0
            }
          ) }),
          data && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full max-w-lg rounded-xl border p-4 space-y-3",
              style: {
                borderColor: "oklch(var(--border) / 0.5)",
                background: "oklch(var(--card))"
              },
              "data-ocid": "tracking.coords.card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 font-mono text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-lg p-3",
                      style: {
                        background: "oklch(var(--alert-red) / 0.05)",
                        borderColor: "oklch(var(--alert-red) / 0.15)",
                        border: "1px solid"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-1", children: "LATITUDE" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "font-bold text-sm",
                            style: { color: "oklch(var(--alert-red))" },
                            children: [
                              data.lat.toFixed(6),
                              "°"
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-lg p-3",
                      style: {
                        background: "oklch(var(--alert-red) / 0.05)",
                        borderColor: "oklch(var(--alert-red) / 0.15)",
                        border: "1px solid"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-1", children: "LONGITUDE" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: "font-bold text-sm",
                            style: { color: "oklch(var(--alert-red))" },
                            children: [
                              data.lng.toFixed(6),
                              "°"
                            ]
                          }
                        )
                      ]
                    }
                  )
                ] }),
                address && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-lg p-3 font-mono text-xs",
                    style: {
                      background: "oklch(var(--alert-red) / 0.05)",
                      border: "1px solid oklch(var(--alert-red) / 0.15)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-1", children: "ADRESSE" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-bold",
                          style: { color: "oklch(var(--foreground))" },
                          children: address
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-lg p-3 font-mono text-xs",
                    style: {
                      background: "oklch(var(--alert-red) / 0.05)",
                      border: "1px solid oklch(var(--alert-red) / 0.15)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-1", children: "DÉBUT DU SUIVI" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-bold",
                          style: { color: "oklch(var(--alert-red))" },
                          children: startedAtFullFormatted
                        }
                      )
                    ]
                  }
                ),
                battery !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-lg p-3 font-mono text-xs",
                    style: {
                      background: "oklch(var(--alert-red) / 0.05)",
                      border: "1px solid oklch(var(--alert-red) / 0.15)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-1", children: "BATTERIE ÉMETTEUR" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "font-bold flex items-center gap-2",
                          style: {
                            color: battery.level < 0.2 ? "oklch(var(--alert-red))" : "oklch(0.65 0.2 150)"
                          },
                          children: [
                            battery.charging ? "⚡" : battery.level < 0.2 ? "🔴" : battery.level < 0.5 ? "🟡" : "🟢",
                            Math.round(battery.level * 100),
                            "%",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-normal text-muted-foreground", children: battery.charging ? "en charge" : "sur batterie" })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "Durée : ",
                    formatDuration(data.startedAt)
                  ] }),
                  lastUpdate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    "Màj :",
                    " ",
                    lastUpdate.toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  ] })
                ] })
              ]
            }
          ),
          data && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: mapsUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              "data-ocid": "tracking.maps.button",
              className: "w-full max-w-lg flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm tracking-wider transition-all hover:opacity-90 hover:scale-[1.01]",
              style: {
                background: "oklch(var(--alert-red))",
                color: "white",
                boxShadow: "0 0 20px oklch(var(--alert-red) / 0.35)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: "16px" }, children: "🗺️" }),
                "OUVRIR DANS GOOGLE MAPS"
              ]
            }
          ),
          (data == null ? void 0 : data.active) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full max-w-lg rounded-xl border p-4",
              style: {
                borderColor: "oklch(0.65 0.2 150 / 0.3)",
                background: "oklch(0.65 0.2 150 / 0.04)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-semibold mb-1",
                    style: { color: "oklch(0.65 0.2 150)" },
                    children: "📡 Suivi GPS actif"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "La carte se met à jour automatiquement. Si l'appareil se déplace, le marqueur se repositionne en temps réel. Gardez cette page ouverte pour un suivi continu." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full max-w-lg rounded-xl border p-4",
              style: {
                borderColor: "oklch(var(--border) / 0.4)",
                background: "oklch(var(--card) / 0.5)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2 font-mono tracking-wider", children: "LIEN DE SUIVI" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "flex-1 text-xs font-mono truncate px-2 py-1.5 rounded-lg",
                      style: {
                        background: "oklch(var(--background))",
                        color: "oklch(var(--foreground) / 0.7)"
                      },
                      children: window.location.href
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: handleCopy,
                      "data-ocid": "tracking.share.button",
                      className: "shrink-0 text-xs font-mono px-3 py-1.5 rounded-lg border transition-all",
                      style: {
                        borderColor: copied ? "oklch(0.65 0.2 150 / 0.5)" : "oklch(var(--border) / 0.5)",
                        color: copied ? "oklch(0.65 0.2 150)" : "oklch(var(--muted-foreground))",
                        background: copied ? "oklch(0.65 0.2 150 / 0.08)" : "transparent"
                      },
                      children: copied ? "✓ COPIÉ" : "COPIER"
                    }
                  )
                ] })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  TrackingView as default
};

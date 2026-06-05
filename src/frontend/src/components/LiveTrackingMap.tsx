import { useEffect, useRef } from "react";

interface LiveTrackingMapProps {
  lat: number;
  lng: number;
  active: boolean;
  address?: string;
}

declare global {
  interface Window {
    L?: unknown;
  }
}

function loadLeaflet(): Promise<unknown> {
  return new Promise((resolve, reject) => {
    if (window.L) {
      resolve(window.L);
      return;
    }
    // Load CSS
    if (!document.querySelector('link[href*="leaflet"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }
    // Load JS
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => resolve(window.L);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export default function LiveTrackingMap({
  lat,
  lng,
  active,
  address,
}: LiveTrackingMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const circleRef = useRef<any>(null);
  const initLatRef = useRef(lat);
  const initLngRef = useRef(lng);
  const initAddressRef = useRef(address);

  // Initialize map once after leaflet loads
  useEffect(() => {
    let cancelled = false;
    loadLeaflet().then((L) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const Leaflet = L as any;
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = Leaflet.map(containerRef.current, {
        center: [initLatRef.current, initLngRef.current],
        zoom: 17,
        zoomControl: true,
        attributionControl: false,
      });

      Leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 20,
      }).addTo(map);

      const pulsingHtml = `<style>@keyframes alertPulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(2);opacity:0}}</style><div style="position:relative;width:32px;height:32px"><div style="position:absolute;inset:0;border-radius:50%;background:rgba(220,38,38,.4);animation:alertPulse 1.5s ease-out infinite"></div><div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:16px;height:16px;border-radius:50%;background:#dc2626;border:2.5px solid white;box-shadow:0 0 8px rgba(220,38,38,.6)"></div></div>`;

      const alertIcon = Leaflet.divIcon({
        className: "",
        html: pulsingHtml,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = Leaflet.marker([initLatRef.current, initLngRef.current], {
        icon: alertIcon,
      }).addTo(map);

      if (initAddressRef.current) {
        marker.bindPopup(initAddressRef.current).openPopup();
      }

      const circle = Leaflet.circle([initLatRef.current, initLngRef.current], {
        radius: 15,
        color: "#dc2626",
        fillColor: "#dc2626",
        fillOpacity: 0.1,
        weight: 1,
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // intentional: map initializes once

  // Smooth pan + move marker on coordinate change
  useEffect(() => {
    if (!mapRef.current || !markerRef.current || !circleRef.current) return;
    const newLatLng = [lat, lng] as [number, number];
    markerRef.current.setLatLng(newLatLng);
    circleRef.current.setLatLng(newLatLng);
    mapRef.current.panTo(newLatLng, { animate: true, duration: 0.8 });
  }, [lat, lng]);

  // Update popup when address changes
  useEffect(() => {
    if (!markerRef.current || !address) return;
    const popup = markerRef.current.getPopup();
    if (popup) {
      popup.setContent(address);
    } else {
      markerRef.current.bindPopup(address).openPopup();
    }
  }, [address]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "320px",
        borderRadius: "12px",
        overflow: "hidden",
        border: active
          ? "1px solid rgba(220,38,38,0.4)"
          : "1px solid rgba(220,38,38,0.2)",
        boxShadow: active
          ? "0 0 30px rgba(220,38,38,0.15)"
          : "0 0 10px rgba(220,38,38,0.05)",
      }}
      data-ocid="tracking.map.canvas_target"
    />
  );
}

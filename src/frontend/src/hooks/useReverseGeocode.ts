import { useEffect, useRef, useState } from "react";

export function useReverseGeocode(
  lat: number | undefined,
  lng: number | undefined,
) {
  const [address, setAddress] = useState<string | null>(null);
  const lastFetchRef = useRef<{
    lat: number;
    lng: number;
    time: number;
  } | null>(null);

  useEffect(() => {
    if (lat == null || lng == null) return;
    const now = Date.now();
    const last = lastFetchRef.current;
    // Throttle: only fetch if moved >10m or 15s elapsed
    if (last) {
      const dist =
        Math.sqrt((lat - last.lat) ** 2 + (lng - last.lng) ** 2) * 111000;
      if (dist < 10 && now - last.time < 15000) return;
    }
    lastFetchRef.current = { lat, lng, time: now };

    const controller = new AbortController();
    fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      {
        signal: controller.signal,
        headers: { "Accept-Language": "fr" },
      },
    )
      .then((r) => r.json())
      .then((data) => {
        if (data?.display_name) {
          // Shorten: take first 3 comma-separated parts
          const parts = data.display_name
            .split(",")
            .slice(0, 3)
            .map((s: string) => s.trim());
          setAddress(parts.join(", "));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [lat, lng]);

  return address;
}

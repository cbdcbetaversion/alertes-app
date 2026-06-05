interface MapViewProps {
  lat: number;
  lng: number;
}

export default function MapView({ lat, lng }: MapViewProps) {
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.002},${lat - 0.002},${lng + 0.002},${lat + 0.002}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <div
      className="w-full rounded-xl overflow-hidden neon-border"
      style={{ height: "220px" }}
      data-ocid="home.map.canvas_target"
    >
      <iframe
        title="Position GPS en temps réel"
        src={src}
        width="100%"
        height="100%"
        style={{ border: 0, display: "block" }}
        loading="lazy"
        allowFullScreen
      />
    </div>
  );
}

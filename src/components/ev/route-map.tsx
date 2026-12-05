import { MapPin, Navigation } from "lucide-react";
export function RouteMap({
  expanded = false,
  alternate = false,
  destination = "Sarawak Cultural Village",
}: {
  expanded?: boolean;
  alternate?: boolean;
  destination?: string;
}) {
  return (
    <div
      className={`route-map ${expanded ? "map-expanded" : ""} ${alternate ? "map-alternate" : ""}`}
    >
      <svg
        viewBox="0 0 400 460"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Illustrative sample route from Kuching to Sarawak Cultural Village"
      >
        <defs>
          <pattern
            id="blocks"
            width="72"
            height="62"
            patternTransform="rotate(-25)"
            patternUnits="userSpaceOnUse"
          >
            <rect x="6" y="6" width="58" height="48" rx="5" className="map-block" />
            <path d="M0 0H72M0 0V62" className="map-street" />
          </pattern>
          <filter id="route-glow">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <rect width="400" height="460" className="map-land" />
        <rect width="400" height="460" fill="url(#blocks)" />
        <path d="M-30 280 Q90 180 170 240 T420 200" className="map-river" />
        <path
          d="M10 460L110 335 155 315 210 215 280 175 335 30M-20 130L400 340M30 -10L370 480"
          className="map-road-outline"
        />
        <path
          d="M10 460L110 335 155 315 210 215 280 175 335 30M-20 130L400 340M30 -10L370 480"
          className="map-road"
        />
        <path
          d="M118 357L155 315 210 215 280 175 301 117"
          className="map-route-blur"
          filter="url(#route-glow)"
        />
        <path d="M118 357L155 315 210 215 280 175 301 117" className="map-route" />
        <circle cx="118" cy="357" r="18" className="map-location-halo" />
        <circle cx="118" cy="357" r="7" className="map-location" />
        <text x="34" y="390" className="map-label">
          KUCHING
        </text>
        <text x="55" y="178" className="map-label small">
          SANTUBONG
        </text>
        <text x="252" y="320" className="map-label small">
          PETRA JAYA
        </text>
        <text x="220" y="239" className="map-river-label" transform="rotate(-12 220 239)">
          Sarawak River
        </text>
      </svg>
      <div className="map-destination">
        <MapPin size={17} />
        <span>{destination}</span>
      </div>
      <div className="map-you">
        <Navigation size={12} fill="currentColor" /> You are here
      </div>
      <span className="map-scale">
        1 km <i />
      </span>
    </div>
  );
}

import { WORLD_LAND, WORLD_BORDERS, MAP_POINTS } from '../data/worldMapPaths.js';

const OFFICE_ADDRESS = '#604, 7th Floor, DSL Abacus IT Park, Uppal, Hyderabad, Telangana 500039, India';
const MAP_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS)}`;

const HQ = MAP_POINTS.hyd;
const OFFICES = [
  { key: 'us', label: 'United States' },
  { key: 'uk', label: 'United Kingdom' },
  { key: 'de', label: 'Germany' },
  { key: 'uae', label: 'UAE' },
  { key: 'sg', label: 'Singapore' },
  { key: 'au', label: 'Australia' }
];

/** Curved route from HQ to a market. */
function arc([x1, y1], [x2, y2]) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  return `M${x1} ${y1} Q${mx} ${my - dist * 0.22} ${x2} ${y2}`;
}

/**
 * Compact world map: HQ (red, Hyderabad) connected to the other markets.
 * The whole map is a link that opens the company location in Google Maps.
 */
export default function FooterMap() {
  return (
    <a
      href={MAP_OPEN_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Byte Global Technologies office location, Uppal, Hyderabad, in Google Maps"
      title="Click to view our office on Google Maps"
      className="group block w-full max-w-[460px] rounded-xl overflow-hidden border border-white/10 bg-[#0A0E1A] hover:border-[#0A74FF]/60 transition-colors"
    >
      <svg viewBox="0 30 720 275" className="w-full h-auto block" role="img" aria-hidden="true">
        <path d={WORLD_LAND} fill="#13264F" />
        <path d={WORLD_BORDERS} fill="none" stroke="#1E3A74" strokeWidth="0.6" />

        {OFFICES.map((o) => (
          <path
            key={o.key}
            d={arc(HQ, MAP_POINTS[o.key])}
            fill="none"
            stroke="#5B8DEF"
            strokeOpacity="0.7"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />
        ))}

        {OFFICES.map((o) => {
          const [x, y] = MAP_POINTS[o.key];
          return (
            <g key={o.key}>
              <title>{o.label}</title>
              <circle cx={x} cy={y} r="9" fill="#3B82F6" fillOpacity="0.25" />
              <circle cx={x} cy={y} r="4.5" fill="#3B82F6" stroke="#9CC2FF" strokeWidth="1.5" />
            </g>
          );
        })}

        <g>
          <title>Hyderabad, India — Global Headquarters</title>
          <circle cx={HQ[0]} cy={HQ[1]} r="11" fill="#EF1A1A" fillOpacity="0.3">
            <animate attributeName="r" values="7;15;7" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.45;0;0.45" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle cx={HQ[0]} cy={HQ[1]} r="5" fill="#EF1A1A" stroke="#FFB4B4" strokeWidth="1.5" />
        </g>
      </svg>
    </a>
  );
}

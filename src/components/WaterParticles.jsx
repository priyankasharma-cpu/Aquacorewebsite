import "./waterParticles.css";

const bubbles = [
  [7, 66, 13, -3],
  [18, 28, 6, -8],
  [39, 83, 8, -5],
  [51, 17, 9, -1],
  [61, 68, 15, -9],
  [76, 13, 6, -4],
  [84, 78, 11, -7],
  [94, 48, 8, -2],
  [97, 22, 18, -6],
];

export default function WaterParticles({ ring = false }) {
  if (ring) {
    return (
      <>
        <svg
          className="hero-water-ring"
          viewBox="0 0 520 520"
          aria-hidden="true"
        >
          <circle className="hero-water-ripple" cx="260" cy="260" r="244" />
          <circle cx="260" cy="260" r="225" opacity=".27" />
          <circle
            className="hero-water-orbit"
            cx="260"
            cy="260"
            r="235"
            strokeDasharray="290 1190"
          />
          <circle
            className="hero-water-orbit hero-water-orbit--reverse"
            cx="260"
            cy="260"
            r="219"
            strokeDasharray="110 1266"
          />
        </svg>
        <svg
          className="hero-water-splash"
          viewBox="0 0 560 240"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hero-water-splash-color" x2="1" y2=".8">
              <stop stopColor="#24dfff" stopOpacity="0" />
              <stop offset=".29" stopColor="#e5feff" />
              <stop offset=".59" stopColor="#20d6ff" />
              <stop offset=".81" stopColor="#d9fdff" />
              <stop offset="1" stopColor="#24dfff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g
            fill="none"
            stroke="url(#hero-water-splash-color)"
            strokeLinecap="round"
          >
            <path
              d="M48 47C-31 187 196 245 404 170c112-40 155-94 110-135"
              strokeWidth="10"
              opacity=".42"
            />
            <path
              d="M48 43C-25 178 173 242 393 171c120-39 170-94 125-131"
              strokeWidth="3"
            />
            <path
              d="M36 74C9 193 219 228 411 155c92-35 130-72 107-108"
              strokeWidth="1.5"
              opacity=".9"
            />
            <path
              d="M23 97c4 54 64 101 151 110m249-53c45-18 86-48 99-79"
              strokeWidth="2"
              strokeDasharray="3 10 9 7"
            />
          </g>
          <g fill="#a5f2ff" opacity=".8">
            <circle cx="31" cy="63" r="2" />
            <circle cx="20" cy="91" r="4" />
            <circle cx="50" cy="155" r="3" />
            <circle cx="106" cy="203" r="2" />
            <circle cx="469" cy="149" r="2" />
            <circle cx="521" cy="91" r="4" />
            <circle cx="536" cy="62" r="2" />
          </g>
        </svg>
      </>
    );
  }

  return (
    <div className="hero-water" aria-hidden="true">
      <div className="hero-water-orb" />
      <div className="hero-water-beams" />
      {bubbles.map(([left, top, size, delay]) => (
        <span
          key={left}
          className="hero-water-bubble"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

// Blaumeise. Wach, wenn das Café offen ist. Sonst schläft sie.
export default function Bird({ asleep = false, className = "" }: { asleep?: boolean; className?: string }) {
  return (
    <svg className={`bird ${asleep ? "bird-asleep" : ""} ${className}`} viewBox="0 0 120 104" aria-hidden="true">
      <g className="bird-legs" stroke="#22332b" strokeWidth="3.5" strokeLinecap="round" fill="none">
        <path d="M58 84v18m-7 0h13M74 84v18m-7 0h13" />
      </g>
      <g className="bird-body">
        <path className="bird-dark" d="M36 50 4 33l-3 15 32 20z" fill="#22332b" />
        <path d="M28 58c0-26 20-42 44-42 22 0 35 14 35 32 0 25-18 40-42 40-22 0-37-12-37-30Z" fill="#ffd23f" />
        <path d="M58 18c4-1 9-2 14-2 22 0 35 14 35 32 0 3 0 5-1 8-9 7-26 7-36-2-8-8-13-22-12-36Z" fill="#fff" />
        <path d="M55 19c5-2 11-3 17-3 18 0 30 9 34 22-16-4-34-5-52 1-1-6 0-14 1-20Z" fill="#2c76c4" />
        <path d="M30 50c4-18 14-27 26-31 1 11 3 21 9 29-3 22-20 30-35 24-3-6-2-14 0-22Z" fill="#2c76c4" />
        <path d="M34 60c10 5 22 4 29-3-4 14-16 20-29 15-1-4-1-8 0-12Z" fill="#22332b" />
        {asleep ? (
          <path d="M83 43c3 3 8 3 11 0" stroke="#22332b" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        ) : (
          <>
            <path d="M56 41c16-5 34-4 50 0" stroke="#22332b" strokeWidth="4" fill="none" />
            <circle className="bird-eye" cx="89" cy="40" r="5" fill="#22332b" />
            <circle cx="90.6" cy="38.4" r="1.5" fill="#fff" />
          </>
        )}
        <path className="bird-dark" d="M105 42l14 5-13 6c1-4 1-8-1-11Z" fill="#22332b" />
        <path d="M97 58c-6 4-13 5-20 3 3 8 14 9 20-3Z" fill="#22332b" />
      </g>
    </svg>
  );
}

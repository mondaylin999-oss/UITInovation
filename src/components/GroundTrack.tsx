export function GroundTrack() {
  return (
    <figure className="track-panel">
      <div className="track-head">
        <span>Ground track</span>
        <span>Yangon, Myanmar</span>
      </div>
      <svg className="track-svg" viewBox="0 0 480 360" role="img" aria-label="An orbital ground track that passes over Yangon.">
        <defs>
          <radialGradient id="track-limb" cx="50%" cy="62%" r="70%">
            <stop offset="0%" stopColor="#15433f" />
            <stop offset="100%" stopColor="#0a2625" />
          </radialGradient>
        </defs>
        <circle cx="240" cy="560" r="330" fill="url(#track-limb)" stroke="#8ac7d1" strokeOpacity="0.5" strokeWidth="1.25" />
        <path d="M-20 292 Q 240 214 500 292" fill="none" stroke="#8ac7d1" strokeOpacity="0.22" strokeWidth="1" />
        <path d="M 50 252 Q 240 188 430 252" fill="none" stroke="#8ac7d1" strokeOpacity="0.18" strokeWidth="1" />
        <ellipse
          cx="240"
          cy="176"
          rx="208"
          ry="74"
          transform="rotate(-15 240 176)"
          fill="none"
          stroke="#eef1e6"
          strokeOpacity="0.4"
          strokeWidth="1.25"
          strokeDasharray="3 8"
        />
        <path
          className="track-path"
          pathLength={1}
          d="M 28 300 C 120 272 150 160 252 128 S 412 100 456 56"
          fill="none"
          stroke="#e2bd63"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <g className="track-pin">
          <circle cx="252" cy="128" r="10" fill="none" stroke="#eef1e6" strokeOpacity="0.5" strokeWidth="1.25" />
          <circle cx="252" cy="128" r="4" fill="#d9482a" stroke="#eef1e6" strokeWidth="1.5" />
          <text className="track-label" x="270" y="132">
            Yangon
          </text>
        </g>
      </svg>
      <figcaption className="track-foot">
        <span>16.84° N, 96.17° E</span>
        <span>NASA Space Apps, Yangon</span>
      </figcaption>
    </figure>
  );
}

/** A lit home at dawn. Decorative, so it is hidden from screen readers. */
export function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#f6c453" stopOpacity=".75" />
          <stop offset="1" stopColor="#f6c453" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd978" />
          <stop offset="1" stopColor="#ee9f2d" />
        </linearGradient>
        <linearGradient id="path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffdf8c" />
          <stop offset="1" stopColor="#d99a2b" />
        </linearGradient>
      </defs>
      <g className="sunrise">
        <circle cx="850" cy="365" r="320" fill="url(#glow)" />
        <circle cx="850" cy="330" r="205" fill="url(#sun)" />
      </g>
      <g className="birds" fill="none" stroke="#0d3529" strokeWidth="4" strokeLinecap="round">
        <path d="M668 238q11-13 20 0q11-13 20 0" />
        <path d="M722 205q9-11 16 0q9-11 16 0" />
        <path d="M640 200q7-9 13 0q7-9 13 0" />
      </g>
      <path d="M0 520C190 455 330 500 520 465S860 385 1200 440V640H0Z" fill="#3f7a55" />
      <path d="M0 565C230 505 420 545 640 500S1010 455 1200 500V640H0Z" fill="#1f5a43" />
      <g className="tree">
        <path d="M1040 505V340" stroke="#0b2c23" strokeWidth="14" />
        <path d="M1040 170C1120 215 1135 330 1040 410C945 330 960 215 1040 170Z" fill="#5f9a3c" />
        <path d="M1040 170C1120 215 1135 330 1040 410Z" fill="#3c742f" />
        <path d="M1040 410V225M1040 300l-38-34M1040 345l42-40" stroke="#0b2c23" strokeWidth="5" fill="none" />
      </g>
      <path d="M735 330H940V520H735Z" fill="#fff4dc" />
      <path d="M940 330H985V505L940 520Z" fill="#c98f3c" />
      <path d="M700 340L838 212L975 340Z" fill="#0d3529" />
      <path d="M838 212H888L1012 332L975 340Z" fill="#08251d" />
      <path d="M838 158V214M818 178H858" stroke="#0d3529" strokeWidth="9" />
      <path d="M805 520V430a33 33 0 0 1 66 0V520Z" fill="#f0a62f" />
      <path d="M815 520V432a23 23 0 0 1 46 0V520Z" fill="#ffe7a3" />
      <path d="M758 375h32v40h-32zM888 375h32v40h-32z" fill="#f0a62f" />
      <path d="M774 375v40M758 395h32M904 375v40M888 395h32" stroke="#0d3529" strokeWidth="3" />
      <path d="M0 600C260 545 520 560 740 520H1200V640H0Z" fill="#0b2c23" />
      <path d="M806 520H870C880 560 960 590 1010 640H690C770 600 810 560 806 520Z" fill="url(#path)" />
      {/* A family on their way home. */}
      <g transform="translate(-14 6)">
        <g fill="#6b3f24">
          <circle cx="752" cy="466" r="13" />
          <circle cx="786" cy="504" r="10" />
          <circle cx="820" cy="474" r="12" />
        </g>
        <path d="M734 556V504a18 18 0 0 1 36 0V556Z" fill="#3f8f6b" />
        <path d="M773 558V530a13 13 0 0 1 26 0V558Z" fill="#f0a62f" />
        <path d="M808 502a12 12 0 0 1 24 0L843 558H797Z" fill="#b5502a" />
      </g>
    </svg>
  );
}

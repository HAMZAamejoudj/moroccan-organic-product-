import type { BenefitKey } from '@/content/benefits';

const BG: Record<BenefitKey, string> = {
  argan: '#efe6cf',
  pricklyPear: '#f6e3dc',
  blackSoap: '#e4e8d6',
  ghassoul: '#eadfd2',
  nila: '#dde6f1',
  akerFassi: '#f3dcd8',
};

function Art({ name }: { name: BenefitKey }) {
  switch (name) {
    case 'argan':
      return (
        <g>
          <path d="M400 330 C380 250 330 210 270 180" stroke="#6b5a3a" strokeWidth="8" fill="none" strokeLinecap="round" />
          {[[280, 190], [330, 215], [370, 250]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${-25 + i * 20})`}>
              <ellipse rx="34" ry="22" fill="#c9a24a" />
              <ellipse rx="14" ry="9" cx="-4" cy="-3" fill="#e2c474" />
            </g>
          ))}
          {[[430, 200], [480, 240]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="22" ry="30" fill="#8a6a3a" transform={`rotate(${20 - i * 40} ${x} ${y})`} />
          ))}
          {[[220, 270], [255, 300]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y} q30 -40 70 -20 q-20 40 -70 20z`} fill="#6f8a4a" />
          ))}
        </g>
      );
    case 'pricklyPear':
      return (
        <g>
          <ellipse cx="300" cy="300" rx="130" ry="90" fill="#6f8a4a" />
          <ellipse cx="300" cy="300" rx="100" ry="66" fill="#7f9c58" />
          <ellipse cx="410" cy="190" rx="52" ry="68" fill="#c2415b" transform="rotate(20 410 190)" />
          <ellipse cx="305" cy="170" rx="46" ry="62" fill="#d9583f" transform="rotate(-12 305 170)" />
          {[[260, 290], [330, 270], [350, 320], [290, 330]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill="#3d4f28" />
          ))}
        </g>
      );
    case 'blackSoap':
      return (
        <g>
          <path d="M180 320 C250 250 340 210 440 180" stroke="#5c6b3a" strokeWidth="8" fill="none" strokeLinecap="round" />
          {[[240, 280, -30], [300, 245, -20], [365, 215, -15], [420, 195, -10]].map(([x, y, r], i) => (
            <path key={i} d="M0 0 q40 -26 80 0 q-40 26 -80 0z" fill="#7b9250" transform={`translate(${x} ${y - 28}) rotate(${r})`} />
          ))}
          {[[270, 310], [345, 275], [410, 245]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="24" ry="30" fill={i === 1 ? '#3b2f3a' : '#4d5a2c'} />
          ))}
        </g>
      );
    case 'ghassoul':
      return (
        <g>
          <path d="M150 340 L240 230 L330 260 L420 200 L470 340 Z" fill="#9c7a58" />
          <path d="M240 230 L330 260 L300 340 L190 340 Z" fill="#b08d68" />
          <path d="M330 260 L420 200 L470 340 L370 340 Z" fill="#82633f" />
          <circle cx="250" cy="300" r="5" fill="#d7c1a0" />
          <circle cx="400" cy="290" r="4" fill="#d7c1a0" />
        </g>
      );
    case 'nila':
      return (
        <g>
          {[-40, -20, 0, 20, 40].map((r, i) => (
            <path key={i} d="M0 0 C20 -90 70 -120 110 -130 C90 -60 60 -20 0 0z" fill={i % 2 ? '#2f4d8a' : '#3a5da1'} transform={`translate(300 340) rotate(${r})`} />
          ))}
          <ellipse cx="300" cy="345" rx="80" ry="12" fill="#264070" opacity=".35" />
        </g>
      );
    case 'akerFassi':
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((r, i) => (
            <ellipse key={i} cx="300" cy="215" rx="30" ry="62" fill={i % 2 ? '#b8323a' : '#cc4047'} transform={`rotate(${r} 300 275)`} />
          ))}
          <circle cx="300" cy="275" r="22" fill="#e3a74a" />
        </g>
      );
  }
}

export default function IngredientArt({ name }: { name: BenefitKey }) {
  return (
    <svg
      className="mop-ingredient-art"
      viewBox="0 0 600 450"
      role="presentation"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="600" height="450" fill={BG[name]} />
      <Art name={name} />
    </svg>
  );
}

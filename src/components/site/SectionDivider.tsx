interface SectionDividerProps {
  /** Background color of the section above the divider. */
  from: 'cream' | 'emerald';
  /** Background color of the section below the divider. */
  to: 'cream' | 'emerald';
  /** Organic curve variation. */
  variant?: 'wave' | 's-curve' | 'asymmetric';
  /** Optional thin 1.5px champagne-gold outline along the curve. */
  goldLine?: boolean;
  /** Horizontally mirror the curve. */
  flip?: boolean;
}

const CURVE_PATHS: Record<
  NonNullable<SectionDividerProps['variant']>,
  { bottomArea: string; topArea: string; stroke: string }
> = {
  wave: {
    bottomArea: 'M0 18 C340 0 480 62 850 42 S1220 8 1440 22 L1440 64 L0 64 Z',
    topArea: 'M0 18 C340 0 480 62 850 42 S1220 8 1440 22 L1440 0 L0 0 Z',
    stroke: 'M0 18 C340 0 480 62 850 42 S1220 8 1440 22',
  },
  's-curve': {
    bottomArea: 'M0 44 C320 58 620 6 980 20 C1180 28 1320 12 1440 16 L1440 64 L0 64 Z',
    topArea: 'M0 44 C320 58 620 6 980 20 C1180 28 1320 12 1440 16 L1440 0 L0 0 Z',
    stroke: 'M0 44 C320 58 620 6 980 20 C1180 28 1320 12 1440 16',
  },
  asymmetric: {
    bottomArea: 'M0 12 C420 52 920 56 1440 10 L1440 64 L0 64 Z',
    topArea: 'M0 12 C420 52 920 56 1440 10 L1440 0 L0 0 Z',
    stroke: 'M0 12 C420 52 920 56 1440 10',
  },
};

export default function SectionDivider({
  from,
  to,
  variant = 'wave',
  goldLine = false,
  flip = false,
}: SectionDividerProps) {
  const { bottomArea, topArea, stroke } = CURVE_PATHS[variant];
  const isEmeraldToCream = from === 'emerald' && to === 'cream';
  const creamArea = isEmeraldToCream ? bottomArea : topArea;

  return (
    <div
      className={`mop-section-divider ${
        isEmeraldToCream ? 'mop-section-divider--over-top' : 'mop-section-divider--over-bottom'
      }`}
      aria-hidden="true"
    >
      <svg
        className={`mop-section-divider__svg${flip ? ' mop-section-divider__svg--flip' : ''}`}
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
      >
        <path d={creamArea} fill="var(--brand-cream, #F8F4EA)" />
        {goldLine && (
          <path
            d={stroke}
            fill="none"
            stroke="var(--brand-gold, #D9BD77)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  );
}

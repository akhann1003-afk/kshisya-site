// Stratis UI Icons (Figma Community) — paths copied from the Figma components on page "Icons · Stratis"
type P = { x: number; y: number; d: string; fill?: boolean; stroke?: boolean }

const ICONS: Record<string, P[]> = {
  'arrow-right': [{ x: 4, y: 5, d: 'M9.333 14L16 7M16 7L9.333 0M16 7H0', stroke: true }],
  'arrow-down': [{ x: 5, y: 4, d: 'M0 9.333L7 16M7 16L14 9.333M7 16V0', stroke: true }],
  'arrow-up-right': [{ x: 7.08, y: 7.08, d: 'M9.9 8.4V0M9.9 0L1.378 0M9.9 0L0 9.9', stroke: true }],
  check: [{ x: 7.2, y: 8.4, d: 'M9.6 0L2.44 7.2L0 4.746', stroke: true }],
  play: [
    {
      x: 5,
      y: 3,
      d: 'M12.973 10.518C14.345 9.657 14.34 8.699 12.973 7.937L2.249.322C1.137-.357-.029.044.001 1.46L.046 16.418C.14 17.956 1.045 18.375 2.376 17.664L12.973 10.518Z',
      fill: true,
      stroke: true,
    },
  ],
  star: [
    {
      x: 1.935,
      y: 2.4,
      d: 'M6.462 6.04L.483 6.909C.021 6.976-.164 7.544.171 7.869L4.497 12.087C4.63 12.216 4.691 12.403 4.659 12.585L3.638 18.54C3.559 19 4.042 19.351 4.455 19.134L9.803 16.322C9.967 16.236 10.163 16.236 10.327 16.322L15.675 19.134C16.088 19.351 16.571 19 16.492 18.54L15.471 12.585C15.439 12.403 15.5 12.216 15.633 12.087L19.959 7.869C20.294 7.544 20.109 6.976 19.647 6.909L13.668 6.04C13.485 6.013 13.326 5.898 13.244 5.732L10.57.314C10.363-.105 9.767-.105 9.56.314L6.886 5.732C6.804 5.898 6.645 6.013 6.462 6.04Z',
      fill: true,
      stroke: true,
    },
  ],
  plane: [
    {
      x: 2.4,
      y: 2.4,
      d: 'M4.294 14.906L.477 12.998 2.386 11.089H5.248L8.588 7.749 0 4.887 2.863 2.024 11.928 4.41 15.744.593C16.535-.198 17.817-.198 18.607.593 19.398 1.383 19.398 2.665 18.607 3.456L14.79 7.272 17.176 16.337 14.313 19.2 11.451 10.612 8.111 13.952V16.814L6.202 18.723 4.294 14.906Z',
      stroke: true,
    },
  ],
  plus: [{ x: 4.8, y: 4.8, d: 'M7.2 0V14.4M14.4 7.2H0', stroke: true }],
  minus: [{ x: 4.8, y: 12, d: 'M14.4 0H0', stroke: true }],
  dot: [{ x: 7, y: 7, d: 'M10 5A5 5 0 1 1 0 5A5 5 0 1 1 10 5Z', fill: true }],
  menu: [{ x: 4, y: 6, d: 'M16 12H0M16 6H0M16 0H0', stroke: true }],
  close: [{ x: 4, y: 4, d: 'M16 0L0 16M16 16L0 0', stroke: true }],
}

export function Icon({ name, color, w, h }: { name: string; color: string; w: number; h: number }) {
  const parts = ICONS[name] || ICONS['arrow-right']
  return (
    <svg width={w} height={h} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
      {parts.map((p, i) => (
        <path
          key={i}
          d={p.d}
          transform={`translate(${p.x} ${p.y})`}
          fill={p.fill ? color : 'none'}
          stroke={p.stroke ? color : 'none'}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  )
}

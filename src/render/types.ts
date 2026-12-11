// Compact node format exported from Figma (see scripts in README)
export type Paint =
  | { k: 's'; c: string; o: number }
  | { k: 'i'; h: string; m: 'FILL' | 'FIT' | 'CROP' | 'TILE'; tf?: number[][] }
  | { k: 'g'; st: [number, string, number][]; tf: number[][] }

// [endIndex, family(I|C), style, size, lineHeight(0 | "120%" | px), letterSpacing(%), color, opacity]
export type Seg = [number, string, string, number, number | string, number, string, number]

export interface N {
  t: 'F' | 'T' | 'R' | 'Ee' | 'ic' | string
  n: string
  w: number
  h: number
  x: number
  y: number
  sh?: 'X' | 'F' | 'H'
  sv?: 'X' | 'F' | 'H'
  gr?: 1
  abs?: 1
  rot?: number
  op?: number
  f?: Paint[]
  s?: Paint[]
  sw?: number | number[]
  r?: number[]
  fx?: [number, number, number, string, number][]
  clip?: 1
  l?: 'H' | 'V'
  g?: number
  p?: number[]
  pa?: string
  ca?: string
  wr?: 1
  cg?: number
  ch?: string
  al?: string
  ar?: string
  sg?: Seg[]
  c?: N[]
  col?: string
}

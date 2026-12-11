import React, { CSSProperties, ReactNode } from 'react'
import type { N, Paint, Seg } from './types'
import { Icon } from './icons'

const IMG_BASE = import.meta.env.BASE_URL + 'img/'

export interface Ctx {
  /** return undefined to render normally, null to hide, or a node to replace */
  hook?: (n: N, parent: N | null, ctx: Ctx) => ReactNode | undefined
  /** extra props for a node (onClick etc.) */
  props?: (n: N, parent: N | null) => Record<string, unknown> | undefined
}

const FAM: Record<string, string> = { I: "'Inter', system-ui, sans-serif", C: "'Cormorant Garamond', Georgia, serif" }
const weight = (s: string) => (/bold/i.test(s) && !/semi/i.test(s) ? 700 : /semi/i.test(s) ? 600 : /medium/i.test(s) ? 500 : 400)

const rgba = (hex: string, a = 1) => {
  const v = parseInt(hex.slice(1), 16)
  return a >= 1 ? hex : `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${+a.toFixed(3)})`
}

function inv(m: number[][]) {
  const [[a, b, c], [d, e, f]] = m
  const det = a * e - b * d
  return [
    [e / det, -b / det, (b * f - c * e) / det],
    [-d / det, a / det, (c * d - a * f) / det],
  ]
}

function gradient(p: Extract<Paint, { k: 'g' }>, w: number, h: number) {
  const m = inv(p.tf)
  const ap = (x: number, y: number) => [(m[0][0] * x + m[0][1] * y + m[0][2]) * w, (m[1][0] * x + m[1][1] * y + m[1][2]) * h]
  const [x0, y0] = ap(0, 0.5)
  const [x1, y1] = ap(1, 0.5)
  const dx = x1 - x0,
    dy = y1 - y0
  const th = Math.atan2(dx, -dy)
  const ux = Math.sin(th),
    uy = -Math.cos(th)
  const L = Math.abs(w * ux) + Math.abs(h * uy) || 1
  const proj = (x: number, y: number) => ((x - w / 2) * ux + (y - h / 2) * uy) / L + 0.5
  const t0 = proj(x0, y0),
    t1 = proj(x1, y1)
  const stops = p.st.map(([pos, c, a]) => `${rgba(c, a)} ${((t0 + pos * (t1 - t0)) * 100).toFixed(1)}%`).join(', ')
  return `linear-gradient(${((th * 180) / Math.PI).toFixed(1)}deg, ${stops})`
}

export function backgrounds(fills: Paint[] | undefined, w: number, h: number): CSSProperties {
  if (!fills || !fills.length) return {}
  if (fills.length === 1 && fills[0].k === 's') return { backgroundColor: rgba(fills[0].c, fills[0].o) }
  const layers: { img: string; size: string; pos: string; rep: string }[] = []
  for (const p of [...fills].reverse()) {
    if (p.k === 's') layers.push({ img: `linear-gradient(${rgba(p.c, p.o)},${rgba(p.c, p.o)})`, size: 'auto', pos: '0 0', rep: 'no-repeat' })
    else if (p.k === 'g') layers.push({ img: gradient(p, w, h), size: 'auto', pos: '0 0', rep: 'no-repeat' })
    else {
      const url = `url("${IMG_BASE}${p.h}.jpg")`
      if (p.m === 'CROP' && p.tf) {
        const a = p.tf[0][0],
          d = p.tf[1][1],
          tx = p.tf[0][2],
          ty = p.tf[1][2]
        const px = a < 0.999 ? (tx / (1 - a)) * 100 : 0
        const py = d < 0.999 ? (ty / (1 - d)) * 100 : 0
        layers.push({ img: url, size: `${(100 / a).toFixed(2)}% ${(100 / d).toFixed(2)}%`, pos: `${px.toFixed(2)}% ${py.toFixed(2)}%`, rep: 'no-repeat' })
      } else if (p.m === 'FIT') layers.push({ img: url, size: 'contain', pos: 'center', rep: 'no-repeat' })
      else if (p.m === 'TILE') layers.push({ img: url, size: 'auto', pos: '0 0', rep: 'repeat' })
      else layers.push({ img: url, size: 'cover', pos: 'center', rep: 'no-repeat' })
    }
  }
  return {
    backgroundImage: layers.map((l) => l.img).join(', '),
    backgroundSize: layers.map((l) => l.size).join(', '),
    backgroundPosition: layers.map((l) => l.pos).join(', '),
    backgroundRepeat: layers.map((l) => l.rep).join(', '),
  }
}

const JC: Record<string, string> = { M: 'flex-start', C: 'center', X: 'flex-end', SB: 'space-between' }
const AI: Record<string, string> = { M: 'flex-start', C: 'center', X: 'flex-end', B: 'baseline' }

export function isCarousel(n: N) {
  if (n.l !== 'H' || n.wr || !n.c || n.c.length < 2) return false
  const kids = n.c.filter((c) => !c.abs)
  const total = kids.reduce((s, c) => s + c.w, 0) + (n.g || 0) * (kids.length - 1) + (n.p ? n.p[1] + n.p[3] : 0)
  return total > n.w + 4
}

export let fluid = false
export const setFluid = (v: boolean) => {
  fluid = v
}

export function boxStyle(n: N, parent: N | null): CSSProperties {
  const s: CSSProperties = { position: 'relative', boxSizing: 'border-box' }
  const inFlow = parent && parent.l && !n.abs
  if (parent && !inFlow) {
    s.position = 'absolute'
    s.left = n.x
    s.top = n.y
    s.width = n.w
    if (n.t !== 'T' || n.ar !== 'W') s.height = n.t === 'T' ? undefined : n.h
    if (n.t === 'T' && n.ar === 'W') s.width = undefined
    if (n.l && n.sv === 'H') s.height = undefined
    if (n.l && n.sh === 'H') s.width = undefined
    if (fluid && parent) {
      if (Math.abs(n.x) < 1 && Math.abs(n.w - parent.w) < 2) s.width = '100%'
      else if (n.x > parent.w / 2 && !n.rot) {
        s.left = undefined
        s.right = parent.w - n.x - n.w
      }
    }
  } else if (inFlow) {
    const H = parent!.l === 'H'
    if (parent!.g && parent!.g < 0 && parent!.c && parent!.c.indexOf(n) > 0) (s as any)[H ? 'marginLeft' : 'marginTop'] = parent!.g
    const main = H ? n.sh : n.sv
    const cross = H ? n.sv : n.sh
    const mainDim = H ? 'width' : 'height'
    const crossDim = H ? 'height' : 'width'
    const mainVal = H ? n.w : n.h
    const crossVal = H ? n.h : n.w
    if (main === 'F') {
      s.flex = '1 1 0px'
      if (H) s.minWidth = 0
      else s.minHeight = 0
    } else {
      s.flexShrink = 0
      if (main === 'X') {
        if (n.t === 'T' && !H) {
          /* text height comes from content */
        } else if (!H && n.l) s.minHeight = mainVal
        else (s as any)[mainDim] = mainVal
      }
    }
    if (fluid && H && parent!.wr && n.sh === 'X' && parent!.p) {
      const g = parent!.g || 0
      const inner = parent!.w - parent!.p[1] - parent!.p[3]
      const per = Math.round((inner + g) / (n.w + g))
      if (per >= 2 && Math.abs(per * n.w + (per - 1) * g - inner) < 3) {
        s.width = `calc((100% - ${(per - 1) * g}px) / ${per})`
        if (n.sv === 'X') s.height = n.h
        return finish(s, n)
      }
    }
    if (fluid && cross === 'X' && parent!.p) {
      const inner = H ? parent!.h - parent!.p[0] - parent!.p[2] : parent!.w - parent!.p[1] - parent!.p[3]
      if (!H && Math.abs(crossVal - inner) < 2 && n.t !== 'T') {
        s.alignSelf = 'stretch'
        return finish(s, n)
      }
    }
    if (cross === 'F') s.alignSelf = 'stretch'
    else if (cross === 'X') {
      if (n.t === 'T' && H) {
        /* skip text height */
      } else if (H && n.l) s.minHeight = crossVal
      else (s as any)[crossDim] = crossVal
    }
  }
  return finish(s, n, !parent || !!inFlow)
}

function finish(s: CSSProperties, n: N, flowOrRoot = true): CSSProperties {
  if (n.rot) {
    s.transform = `rotate(${-n.rot}deg)`
    s.transformOrigin = '0 0'
  }
  if (n.op !== undefined) s.opacity = n.op
  if (n.t === 'T') return s

  Object.assign(s, backgrounds(n.f, n.w, n.h))
  if (n.r) {
    const r = n.r.map((v) => Math.min(v, 9999))
    s.borderRadius = n.t === 'Ee' ? '50%' : r.every((v) => v === r[0]) ? r[0] : `${r[0]}px ${r[1]}px ${r[2]}px ${r[3]}px`
  } else if (n.t === 'Ee') s.borderRadius = '50%'
  const shadows: string[] = []
  if (n.fx) for (const [x, y, b, c, a] of n.fx) shadows.push(`${x}px ${y}px ${b}px ${rgba(c, a)}`)
  if (n.s && n.s.length && n.s[0].k === 's') {
    const col = rgba(n.s[0].c, n.s[0].o)
    if (Array.isArray(n.sw)) {
      const [t, r, b, l] = n.sw
      if (t) s.borderTop = `${t}px solid ${col}`
      if (r) s.borderRight = `${r}px solid ${col}`
      if (b) s.borderBottom = `${b}px solid ${col}`
      if (l) s.borderLeft = `${l}px solid ${col}`
    } else shadows.push(`inset 0 0 0 ${n.sw || 1}px ${col}`)
  }
  if (shadows.length) s.boxShadow = shadows.join(', ')
  if (n.clip) s.overflow = 'hidden'
  if (n.l) {
    s.display = 'flex'
    s.flexDirection = n.l === 'H' ? 'row' : 'column'
    s.gap = n.g && n.g > 0 ? n.g : undefined
    if (n.g && n.g < 0) s.gap = 0
    if (n.p) s.padding = `${n.p[0]}px ${n.p[1]}px ${n.p[2]}px ${n.p[3]}px`
    s.justifyContent = JC[n.pa || 'M'] || 'flex-start'
    s.alignItems = AI[n.ca || 'M'] || 'flex-start'
    if (n.wr) {
      s.flexWrap = 'wrap'
      s.rowGap = n.cg
      s.columnGap = n.g
    }
  } else if (n.c && n.c.length) {
    if (flowOrRoot) {
      if (s.height === undefined && s.minHeight === undefined && s.flex === undefined) s.height = n.h
      if (s.width === undefined && s.flex === undefined && s.alignSelf !== 'stretch') s.width = n.w
    }
  }
  return s
}

function lh(v: number | string, fam: string) {
  if (!v) return fam === 'C' ? 1.21 : 1.21
  if (typeof v === 'string') return +(parseFloat(v) / 100).toFixed(3)
  return v + 'px'
}

export function textSpans(n: N, chars = n.ch || ''): ReactNode {
  const segs = n.sg || []
  let start = 0
  // if characters were replaced, stretch the last segment
  const fixed = chars !== n.ch
  return segs.map((sg: Seg, i) => {
    const [end, fam, style, size, l, ls, col, op] = sg
    const txt = fixed ? (i === 0 ? chars : '') : chars.slice(start, end)
    start = end
    if (!txt) return null
    return (
      <span
        key={i}
        style={{
          fontFamily: FAM[fam] || FAM.I,
          fontWeight: weight(style),
          fontStyle: fam === 'C' || /italic/i.test(style) ? 'italic' : 'normal',
          fontSize: size,
          lineHeight: lh(l, fam),
          letterSpacing: ls ? `${(ls / 100).toFixed(4)}em` : undefined,
          color: rgba(col, op),
        }}
      >
        {txt}
      </span>
    )
  })
}

export function textStyle(n: N): CSSProperties {
  const first = n.sg?.[0]
  return {
    margin: 0,
    whiteSpace: n.ar === 'W' ? 'pre' : 'pre-wrap',
    textAlign: n.al === 'C' ? 'center' : n.al === 'R' ? 'right' : n.al === 'J' ? 'justify' : 'left',
    lineHeight: first ? lh(first[4], first[1]) : 1.21,
    fontSize: first ? first[3] : 16,
    overflowWrap: 'break-word',
  }
}

export function renderNode(n: N, parent: N | null, ctx: Ctx, key?: React.Key): ReactNode {
  const hooked = ctx.hook?.(n, parent, ctx)
  if (hooked !== undefined) return hooked === null ? null : <React.Fragment key={key}>{hooked}</React.Fragment>
  return <Base key={key} n={n} parent={parent} ctx={ctx} />
}

export function Base({
  n,
  parent,
  ctx,
  style,
  extra,
  children,
  as,
}: {
  n: N
  parent: N | null
  ctx: Ctx
  style?: CSSProperties
  extra?: Record<string, unknown>
  children?: ReactNode
  as?: string
}) {
  const s = { ...boxStyle(n, parent), ...style }
  const props = { ...(ctx.props?.(n, parent) || {}), ...(extra || {}) }
  if (n.t === 'ic') {
    return (
      <span style={{ ...s, display: 'inline-flex' }} {...props}>
        <Icon name={n.n.replace('icon/', '')} color={n.col || '#06152d'} w={n.w} h={n.h} />
      </span>
    )
  }
  if (n.t === 'T') {
    const Tag: any = as || 'p'
    return (
      <Tag style={{ ...s, ...textStyle(n) }} {...props}>
        {children ?? textSpans(n)}
      </Tag>
    )
  }
  const Tag: any = as || 'div'
  const car = isCarousel(n)
  if (car) {
    s.overflowX = 'auto'
    s.overflowY = 'hidden'
    s.scrollSnapType = 'x mandatory'
    s.overscrollBehaviorX = 'contain'
    if (parent?.p) {
      const pr = parent.p[1],
        pl = parent.p[3]
      s.marginLeft = -pl
      s.marginRight = -pr
      const own = n.p || [0, 0, 0, 0]
      s.paddingLeft = own[3] + pl
      s.paddingRight = own[1] + pr
      s.scrollPaddingLeft = own[3] + pl
      if (s.alignSelf !== 'stretch') s.width = undefined
      s.alignSelf = 'stretch'
      s.flex = undefined
    }
  }
  return (
    <Tag style={s} className={car ? 'carousel' : undefined} data-name={n.n} {...props}>
      {children ?? n.c?.map((c, i) => renderNode(c, n, ctx, i))}
    </Tag>
  )
}

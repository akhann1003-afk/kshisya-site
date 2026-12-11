import { useEffect, useLayoutEffect, useState } from 'react'
import type { N } from './render/types'
import { Page } from './Page'
import { setFluid } from './render/Node'
import { PAGES, PageKey } from './data'

const loaders = import.meta.glob('./design/*.json')

function useRoute(): [PageKey, string] {
  const parse = (): [PageKey, string] => {
    const h = location.hash.replace(/^#\/?/, '')
    const [p, anchor] = h.split('/')
    return [(PAGES as readonly string[]).includes(p) ? (p as PageKey) : 'home', anchor || '']
  }
  const [r, setR] = useState(parse)
  useEffect(() => {
    const on = () => setR(parse())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return r
}

function useViewport() {
  const [w, setW] = useState(() => window.innerWidth)
  useEffect(() => {
    const on = () => setW(window.innerWidth)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return w
}

export const DESKTOP_MIN = 1100

export default function App() {
  const [page, anchor] = useRoute()
  const vw = useViewport()
  const mode = vw >= DESKTOP_MIN ? 'd' : 'm'
  const [tree, setTree] = useState<{ key: string; n: N; menu?: N } | null>(null)
  const key = `${page}-${mode}`

  useEffect(() => {
    let alive = true
    const load = async () => {
      const mod: any = await loaders[`./design/${key}.json`]()
      const menu: any = mode === 'm' ? await loaders['./design/menu-m.json']() : null
      if (alive) setTree({ key, n: mod.default, menu: menu?.default })
    }
    load()
    return () => {
      alive = false
    }
  }, [key, mode])

  useLayoutEffect(() => {
    if (!tree || tree.key !== key) return
    if (anchor) {
      const el = document.querySelector(`[data-anchor="${anchor}"]`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [tree, key, anchor])

  if (!tree || tree.key !== key) return <div className="loading" />

  setFluid(mode === 'm')
  const zoom = mode === 'd' ? Math.min(1, vw / 1440) : Math.max(0.8, Math.min(vw / 390, 1.25))
  const width = mode === 'd' ? 1440 : vw / zoom
  const bg = tree.n.f?.[0]?.k === 's' ? (tree.n.f[0] as any).c : '#fdf7ea'
  document.body.style.background = bg
  return (
    <div className="stage" style={{ zoom, width, margin: '0 auto' } as any}>
      <Page key={key} page={page} mode={mode} tree={tree.n} menu={tree.menu} zoom={zoom} />
    </div>
  )
}

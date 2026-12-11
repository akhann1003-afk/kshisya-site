import { CSSProperties, FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import type { N, Seg } from './render/types'
import { Base, Ctx, renderNode, textSpans } from './render/Node'
import { ANCHORS, BOOKING, CAMP_PACKAGE, PageKey, faqAnswer, fmt } from './data'

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v))
const texts = (n: N): N[] => (n.t === 'T' ? [n] : (n.c || []).flatMap(texts))
const firstText = (n: N) => texts(n).find((t) => !/^★+$/.test(t.ch || ''))?.ch?.trim() || ''

function restyle(target: N, tpl: N) {
  if (target.t === 'T' && tpl.t === 'T') {
    const col = tpl.sg?.[0]
    if (col && target.sg) target.sg = target.sg.map((s) => [s[0], s[1], s[2], s[3], s[4], s[5], col[6], col[7]] as Seg)
    return
  }
  target.f = tpl.f
  target.s = tpl.s
  target.sw = tpl.sw
  if (target.t === 'ic' && tpl.t === 'ic') target.col = tpl.col
  target.c?.forEach((c, i) => {
    const t = tpl.c?.[i]
    if (t && t.t === c.t) restyle(c, t)
  })
}

const fillKey = (n: N) => JSON.stringify(n.f || [])

interface Props {
  page: PageKey
  mode: 'd' | 'm'
  tree: N
  menu?: N
  zoom: number
}

export function Page({ page, mode, tree, menu, zoom }: Props) {
  const booking = BOOKING[page]
  const firstFree = booking ? Math.max(0, booking.dates.findIndex((d) => !d.soldOut)) : 0
  const [dateIdx, setDate] = useState(firstFree)
  const [room, setRoom] = useState(booking?.defaultRoom ?? 0)
  const [guests, setGuests] = useState(1)
  const [kids, setKids] = useState(1)
  const [menuOpen, setMenu] = useState(false)
  const [toast, setToast] = useState('')
  const [openQ, setOpenQ] = useState<string | null>(null)
  const [prefill, setPrefill] = useState('')
  const [sent, setSent] = useState(false)
  const [sticky, setSticky] = useState(false)
  const toastTimer = useRef<number>()

  // parent map for ancestor lookups
  const parents = useMemo(() => {
    const m = new Map<N, N>()
    const walk = (n: N, menuTree?: boolean) => n.c?.forEach((c) => (m.set(c, n), walk(c, menuTree)))
    walk(tree)
    if (menu) walk(menu)
    return m
  }, [tree, menu])
  const hasAnc = (n: N, name: string) => {
    for (let p = parents.get(n); p; p = parents.get(p)) if (p.n === name) return p
    return null
  }

  const say = (msg: string) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2600)
  }

  const go = (p: PageKey | null, anchor?: string) => {
    setMenu(false)
    const pg = p ?? page
    if (pg === page) {
      if (anchor) {
        document.querySelector(`[data-anchor="${anchor}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        history.replaceState(null, '', `#/${pg}/${anchor}`)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        history.replaceState(null, '', `#/${pg}`)
      }
    } else location.hash = `#/${pg}${anchor ? '/' + anchor : ''}`
  }
  const bookAnchor = booking ? 'booking' : 'dates'

  // ---- booking calculations
  const r = booking?.rooms[room]
  const d = booking?.dates[dateIdx]
  let total = 0,
    deposit = 0,
    individual = false
  if (booking && r) {
    if (booking.kind === 'retreat') {
      total = r.price * guests
      deposit = booking.deposit * guests
    } else {
      individual = guests !== 1 || kids !== 1
      total = CAMP_PACKAGE
      deposit = CAMP_PACKAGE * booking.deposit
    }
  }
  const summaryText = () =>
    booking && d && r
      ? `Хочу забронювати: ${d.label}, ${r.code}, ${booking.kind === 'camp' ? `дорослих: ${guests}, дітей: ${kids}` : `гостей: ${guests}`}${individual ? '' : `, вартість ${fmt(total)}`}.`
      : ''
  const book = () => {
    setPrefill(summaryText())
    setSent(false)
    go(null, 'form')
  }

  // ---- label actions
  const actionFor = (label: string, n: N): (() => void) | undefined => {
    const L = label.replace(/\s+/g, ' ').trim()
    switch (L) {
      case 'КШИСЯ':
        return () => go('home')
      case 'Дихання і цигун':
        return n.n === 'door' || hasAnc(n, 'door') ? () => go('home', 'form') : () => go('home', 'formats')
      case 'Ретрити':
      case 'Франція':
        return () => go('france')
      case 'Португалія':
        return () => go('baleal')
      case 'Азори':
        return () => go('azores')
      case 'Серф-кемпи':
      case 'Сімейні серф-кемпи':
        return () => go('camps')
      case 'Серфінг-вікенд':
        return () => go('home', 'formats')
      case 'Про Кшисю':
      case 'Моя історія':
        return () => go('home', 'about')
      case 'Забронювати':
      case 'Забронювати місце':
      case 'Обрати дати':
      case 'Дати і контакт':
      case 'Усі дати 2027':
        return () => go(null, bookAnchor)
      case 'Залишити заявку':
      case 'Є питання? Залишити заявку':
      case 'Записатись':
      case 'Support 2027':
        return () => go(null, 'form')
      case 'Обрати свій формат':
        return () => go('home', 'formats')
      case 'Умови передоплати':
        return () => go(null, booking ? 'faq' : 'form')
      case 'Відгуки':
        return () => go(null, 'reviews')
      case 'Медіа':
        return () => go('home', 'about')
      case 'UA':
        return () => {}
      case 'EN':
        return () => say('English version is coming soon')
      case 'Shop':
        return () => say('Магазин відкриється згодом')
    }
    if (/Відео|відео|висоти|Фільм|Подкаст|Інтерв/.test(L)) return () => say('Відео та медіа буде додано найближчим часом')
    if (/Instagram/.test(L)) return () => window.open('https://www.instagram.com/', '_blank', 'noopener')
    return undefined
  }

  const clickFor = (n: N): (() => void) | undefined => {
    if (n.n === 'burger') return () => setMenu(true)
    if (n.n === 'close') return () => setMenu(false)
    if (n.n === 'video review' || n.n === 'play') return () => say('Відео-відгук буде додано найближчим часом')
    if (n.n === 'door') {
      const title = texts(n)[1]?.ch || ''
      const map: Record<string, () => void> = {
        'Дихання і цигун': () => go('home', 'form'),
        Ретрити: () => go('france'),
        'Сімейні серф-кемпи': () => go('camps'),
        'Серфінг-вікенд': () => go('camps'),
      }
      return map[title]
    }
    if (n.n === 'row' && hasAnc(n, 'list')) {
      const title = texts(n).map((t) => t.ch).join(' ')
      if (/Франц/.test(title)) return () => go('france', 'booking')
      if (/Португал/.test(title)) return () => go('baleal', 'booking')
      if (/Азори/.test(title)) return () => go('azores', 'booking')
      if (/кемп/.test(title)) return () => go('camps', 'booking')
      return () => go('home', 'form')
    }
    if (n.n === 'retreat card') {
      const t = texts(n).map((x) => x.ch).join(' ')
      if (/Франц/.test(t)) return () => go('france')
      if (/Португал|Балеал/.test(t)) return () => go('baleal')
      if (/Азори/.test(t)) return () => go('azores')
      if (/Серфінг/.test(t)) return () => go('camps')
      return () => go('france')
    }
    const clickableFrames = ['btn', 'b1', 'b2', 'arrow', 'chip', 'link', 'text+icon', 'tag']
    if (n.t !== 'T' && clickableFrames.includes(n.n)) {
      if (hasAnc(n, 'door') || hasAnc(n, 'retreat card') || hasAnc(n, 'summary') || hasAnc(n, 'form') || hasAnc(n, 'Sticky bar')) return undefined
      if (n.n === 'chip' && (hasAnc(n, 'words') || hasAnc(n, 'chips'))) return undefined
      if (n.n === 'tag' && !/висоти|Відео/.test(firstText(n))) return undefined
      if (n.n === 'arrow' && hasAnc(n, 'row')) return undefined
      return actionFor(firstText(n), n)
    }
    if (n.t === 'T') {
      const p = parents.get(n)
      if (p && (p.n === 'links' || p.n === 'col' || p.n === 'link' || p.n === 'nav' || p.n === 'topbar' || p.n === 'brand')) {
        if (/^[A-ZА-ЯІЇЄ\s]+$/.test(n.ch || '') && n.ch !== 'КШИСЯ') return undefined // column headings
        return actionFor(n.ch || '', n)
      }
    }
    return undefined
  }

  // ---- side effects: sticky bar, carousel dots
  useEffect(() => {
    const on = () => {
      const b = document.querySelector('[data-anchor="booking"]')
      const f = document.querySelector('[data-anchor="form"]')
      const vis = (el: Element | null) => {
        if (!el) return false
        const rc = el.getBoundingClientRect()
        return rc.top < window.innerHeight && rc.bottom > 0
      }
      setSticky(window.scrollY > 700 && !vis(b) && !vis(f))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const cleanups: (() => void)[] = []
    document.querySelectorAll<HTMLElement>('.carousel').forEach((c) => {
      let dots = c.nextElementSibling as HTMLElement | null
      if (dots && dots.dataset.name !== 'dots') dots = dots.querySelector('[data-name="dots"]')
      if (!dots) return
      const items = Array.from(dots.children) as HTMLElement[]
      if (items.length < 2) return
      const act = { w: items[0].style.width, bg: items[0].style.backgroundColor }
      const idle = { w: items[1].style.width, bg: items[1].style.backgroundColor }
      const on = () => {
        const kids = Array.from(c.children) as HTMLElement[]
        const step = kids.length > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : 1
        const max = c.scrollWidth - c.clientWidth
        let i = Math.round(c.scrollLeft / step)
        if (c.scrollLeft >= max - 4) i = items.length - 1
        items.forEach((el, k) => {
          const a = k === Math.min(i, items.length - 1)
          el.style.width = a ? act.w : idle.w
          el.style.backgroundColor = a ? act.bg : idle.bg
        })
      }
      items.forEach((el, k) => {
        el.style.transition = 'width .25s, background-color .25s'
        el.style.cursor = 'pointer'
        el.onclick = () => {
          const kid = c.children[k] as HTMLElement | undefined
          if (kid) c.scrollTo({ left: kid.offsetLeft - (c.children[0] as HTMLElement).offsetLeft, behavior: 'smooth' })
        }
      })
      c.addEventListener('scroll', on, { passive: true })
      cleanups.push(() => c.removeEventListener('scroll', on))
    })
    return () => cleanups.forEach((f) => f())
  })

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  // ---- hook: replaces / augments nodes
  const hook: Ctx['hook'] = (n, parent, ctx) => {
    // root
    if (!parent && (n === tree || n === menu)) return undefined

    // sticky bar (mobile)
    if (n.n === 'Sticky bar') {
      if (!booking) return null
      const t = clone(n)
      const tt = texts(t)
      if (tt[0]) tt[0].ch = `від ${fmt(booking.fromPrice)}`
      if (tt[1] && d) tt[1].ch = `${d.short} · ${booking.kind === 'camp' ? 'пакет 1+1' : '7 днів'}`
      return (
        <Base
          n={t}
          parent={null}
          ctx={ctx}
          style={{
            position: 'fixed',
            left: '50%',
            bottom: 16,
            width: Math.min(n.w, 358),
            transform: `translateX(-50%) translateY(${sticky ? 0 : 140}%)`,
            transition: 'transform .35s ease',
            zIndex: 40,
          }}
          extra={{ className: 'clickable', onClick: () => go(null, 'booking'), role: 'button', 'aria-label': 'Забронювати' }}
        />
      )
    }

    // FAQ accordion
    if (n.n === 'faq item' && parent) {
      const items = parent.c!.filter((c) => c.n === 'faq item')
      const openT = items.find((c) => (c.c?.length || 0) > 1) || n
      const closedT = items.find((c) => (c.c?.length || 0) === 1) || n
      const q = texts(n)[0]?.ch || ''
      const isOpen = openQ === null ? n === openT : openQ === q
      const t = clone(isOpen ? openT : closedT)
      texts(t.c![0])[0].ch = q
      if (isOpen && t.c![1]) t.c![1].ch = faqAnswer(page, q) || t.c![1].ch
      return (
        <Base
          n={t}
          parent={parent}
          ctx={ctx}
          style={{ cursor: 'pointer', transition: 'background-color .25s' }}
          extra={{
            role: 'button',
            tabIndex: 0,
            'aria-expanded': isOpen,
            onClick: () => setOpenQ(isOpen ? '' : q),
            onKeyDown: (e: KeyboardEvent) => e.key === 'Enter' && setOpenQ(isOpen ? '' : q),
          }}
        />
      )
    }

    // forms
    if (n.n === 'form') {
      const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const f = e.currentTarget
        const data = new FormData(f)
        const name = String(data.get('name') || '').trim()
        const email = String(data.get('email') || '').trim()
        if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
          say('Вкажіть, будь ласка, імʼя та коректний email')
          return
        }
        setSent(true)
        setPrefill('')
        f.reset()
        say('Дякуємо! Кшися відповість листом')
      }
      return <Base n={n} parent={parent} ctx={ctx} as="form" extra={{ onSubmit: submit, noValidate: true }} />
    }
    if (n.n === 'input' && hasAnc(n, 'form')) {
      const t = n.c?.[0]
      const ph = t?.ch || ''
      const area = n.h > 60
      const name = /mail/i.test(ph) ? 'email' : /Телефон/.test(ph) ? 'phone' : /Ім/.test(ph) ? 'name' : 'message'
      const seg = t?.sg?.[0]
      const fieldStyle: CSSProperties = {
        width: '100%',
        height: area ? '100%' : 'auto',
        border: 0,
        outline: 0,
        background: 'transparent',
        padding: 0,
        resize: 'none',
        fontFamily: "'Inter', system-ui, sans-serif",
        fontSize: seg?.[3] || 15,
        color: '#06152d',
      }
      const Tag: any = area ? 'textarea' : 'input'
      return (
        <Base n={n} parent={parent} ctx={ctx} as="label" style={{ cursor: 'text', alignItems: area ? 'flex-start' : 'center' }}>
          <Tag
            key={area ? prefill : undefined}
            name={name}
            type={name === 'email' ? 'email' : name === 'phone' ? 'tel' : undefined}
            placeholder={ph}
            defaultValue={area ? prefill : undefined}
            aria-label={ph}
            style={fieldStyle}
            className="field"
          />
        </Base>
      )
    }
    if (n.n === 'btn' && parent?.n === 'form') {
      const t = clone(n)
      if (sent) texts(t)[0].ch = 'Дякуємо! Надіслано'
      return <Base n={t} parent={parent} ctx={ctx} as="button" extra={{ type: 'submit', className: 'clickable btn-reset' }} />
    }

    // booking calculator
    if (booking) {
      if (n.n === 'date' && parent?.n === 'dates') {
        const i = parent.c!.indexOf(n)
        const info = booking.dates[i]
        const tpl = parent.c!.find((c) => c.s && c.s.length) || n
        const col = tpl.s?.[0] && tpl.s[0].k === 's' ? tpl.s[0].c : '#2467d2'
        const t = clone(n)
        t.s = undefined
        const sel = i === dateIdx
        return (
          <Base
            n={t}
            parent={parent}
            ctx={ctx}
            style={{ boxShadow: sel ? `inset 0 0 0 3px ${col}` : 'none', opacity: info?.soldOut ? 0.6 : 1, cursor: info?.soldOut ? 'not-allowed' : 'pointer', transition: 'box-shadow .2s' }}
            extra={{ role: 'radio', 'aria-checked': sel, tabIndex: 0, onClick: () => (info?.soldOut ? say('На ці дати місць немає — залиште заявку в лист очікування') : setDate(i)) }}
          />
        )
      }
      if (n.n === 'opt' && parent?.n === 'options') {
        const opts = parent.c!.filter((c) => c.n === 'opt')
        const keys = opts.map(fillKey)
        const selT = opts.find((o) => keys.filter((k) => k === fillKey(o)).length === 1) || opts[0]
        const unT = opts.find((o) => o !== selT) || opts[0]
        const i = opts.indexOf(n)
        const sel = i === room
        const t = clone(n)
        restyle(t, sel ? selT : unT)
        // the "only 2 places" note applies to Twin room only
        const isTwin = /TWIN/i.test(texts(n)[0]?.ch || '')
        if (!isTwin) t.c = t.c?.filter((c) => c.n !== 'note')
        return (
          <Base
            n={t}
            parent={parent}
            ctx={ctx}
            style={{ cursor: 'pointer', transition: 'background-color .2s' }}
            extra={{ role: 'radio', 'aria-checked': sel, tabIndex: 0, onClick: () => setRoom(i) }}
          />
        )
      }
      if (n.n === 'stepper') {
        const label = parent ? texts(parent)[0]?.ch || '' : ''
        const isKids = /Дітей/.test(label)
        const val = isKids ? kids : guests
        const set = isKids ? setKids : setGuests
        const min = 1,
          max = 8
        const t = clone(n)
        const minus = t.c!.find((c) => c.n.startsWith('btn −'))
        const plus = t.c!.find((c) => c.n.startsWith('btn +'))
        const num = t.c!.find((c) => c.t === 'T')
        if (num) num.ch = String(val)
        if (minus && plus && val > min) restyle(minus, plus)
        if (plus && val >= max) {
          plus.op = 0.4
        }
        return (
          <Base n={t} parent={parent} ctx={ctx}>
            {t.c!.map((c, k) => {
              if (c === minus)
                return <Base key={k} n={c} parent={t} ctx={ctx} as="button" extra={{ type: 'button', className: 'clickable btn-reset', 'aria-label': 'Менше', onClick: () => set(Math.max(min, val - 1)) }} />
              if (c === plus)
                return <Base key={k} n={c} parent={t} ctx={ctx} as="button" extra={{ type: 'button', className: 'clickable btn-reset', 'aria-label': 'Більше', onClick: () => set(Math.min(max, val + 1)) }} />
              return renderNode(c, t, ctx, k)
            })}
          </Base>
        )
      }
      const sum = hasAnc(n, 'summary')
      if (sum && n.t === 'T' && parent) {
        let v: string | undefined
        if (parent.n === 'r' && parent.c![1] === n) {
          const lab = parent.c![0].ch
          if (lab === 'Заїзд' && d) v = d.label
          else if (lab === 'Формат' && r) v = r.code
          else if (lab === 'Розміщення' && r) v = `від ${fmt(r.price)} · окремо`
        } else if (parent.n === 'total') {
          if (parent.c![1] === n) v = individual ? 'індивідуально' : fmt(total)
          else if (booking.kind === 'camp') v = individual ? 'Програма для родини' : 'Програма 1+1'
        } else if (parent.n === 'dep') {
          if (individual) v = parent.c![0] === n ? 'Розрахунок підготуємо індивідуально' : 'Залиште заявку — Кшися відповість листом'
          else if (parent.c![0] === n) v = booking.kind === 'camp' ? `Передоплата 30% — ${fmt(deposit)}` : `Передоплата зараз — ${fmt(deposit)}`
          else v = `Залишок ${fmt(total - deposit)} — на місці`
        } else if (parent.n === 'btn') v = individual ? 'Залишити заявку' : `Забронювати · ${fmt(deposit)}`
        if (v !== undefined) return <Base n={n} parent={parent} ctx={ctx}>{textSpans(n, v)}</Base>
      }
      if (sum && n.n === 'btn') return <Base n={n} parent={parent} ctx={ctx} as="button" extra={{ type: 'button', className: 'clickable btn-reset', onClick: book }} />
    }
    return undefined
  }

  const props: Ctx['props'] = (n, parent) => {
    const out: Record<string, unknown> = {}
    if (parent === tree && ANCHORS[n.n]) out['data-anchor'] = ANCHORS[n.n]
    const click = clickFor(n)
    if (click) {
      out.onClick = (e: Event) => {
        e.stopPropagation()
        click()
      }
      out.role = 'button'
      out.tabIndex = 0
      out.onKeyDown = (e: KeyboardEvent) => e.key === 'Enter' && click()
      const lift = n.n === 'door' || n.n === 'retreat card' || n.n === 'row'
      out.className = lift ? 'clickable lift' : 'clickable'
    }
    return out
  }

  const ctx: Ctx = { hook, props }
  const rootStyle: CSSProperties = { width: '100%', minHeight: 'auto' }

  let menuEl: ReactNode = null
  if (menu && menuOpen) {
    menuEl = (
      <div className="menu-overlay" style={{ width: `calc(100vw / ${zoom})`, height: `calc(100dvh / ${zoom})` }}>
        <Base n={menu} parent={null} ctx={ctx} style={{ width: '100%', height: '100%', minHeight: 0 }} />
      </div>
    )
  }

  return (
    <>
      <Base n={tree} parent={null} ctx={ctx} style={rootStyle} as="main" />
      {menuEl}
      <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  )
}

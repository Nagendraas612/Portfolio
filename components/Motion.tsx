'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/** Motion layer — scroll-scrubbed interactions in the spirit of
 *  award-site portfolios: preloader, hero parting, blur reveals,
 *  letter-roll links, project arc + preview cursor, red ribbon,
 *  skills accordion, contact inversion, progress counter. */
export default function Motion() {
  const pathname = usePathname()
  useEffect(() => {
    if (pathname?.startsWith('/studio')) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cleanups: Array<() => void> = []

    /* ---------- Preloader: name scales, inverts, settles ---------- */
    const pre = document.createElement('div')
    pre.className = 'motion-preloader'
    pre.innerHTML = '<div class="motion-pre-greet">ನಮಸ್ಕಾರ</div><div class="motion-pre-name"><span>Nagendra</span><em>AS.</em></div>'
    document.body.appendChild(pre)
    const preT0 = setTimeout(() => pre.classList.add('greeted'), 750)
    const preT1 = setTimeout(() => pre.classList.add('invert'), 1450)
    const preT2 = setTimeout(() => pre.classList.add('done'), 2300)
    const preT3 = setTimeout(() => pre.remove(), 3100)
    cleanups.push(() => { clearTimeout(preT0); clearTimeout(preT1); clearTimeout(preT2); clearTimeout(preT3); pre.remove() })

    /* ---------- Progress counter + section indicator ---------- */
    const prog = document.createElement('div')
    prog.className = 'motion-progress'
    prog.textContent = '(0)'
    document.body.appendChild(prog)
    const sec = document.createElement('div')
    sec.className = 'motion-section-ind'
    sec.innerHTML = '<span>Home</span><i></i>'
    document.body.appendChild(sec)
    cleanups.push(() => { prog.remove(); sec.remove() })

    /* ---------- SEE PROJECT cursor pill ---------- */
    const pill = document.createElement('div')
    pill.className = 'motion-cursor-pill'
    pill.textContent = 'SEE PROJECT'
    document.body.appendChild(pill)
    let px = -200, py = -200, tx = -200, ty = -200, pillOn = false
    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY }
    window.addEventListener('mousemove', onMove)
    cleanups.push(() => { window.removeEventListener('mousemove', onMove); pill.remove() })

    /* ---------- Letter-roll links ---------- */
    document.querySelectorAll<HTMLElement>('.nav-logo,.hero-cta,.footer-quick-message,.contact-item-link').forEach((el) => {
      const text = el.textContent?.trim()
      if (!text || el.dataset.rolled) return
      el.dataset.rolled = '1'
      el.classList.add('roll-link')
      el.innerHTML = text.split('').map((c, i) =>
        `<span class="roll-char" style="transition-delay:${i * 22}ms"><span>${c === ' ' ? '&nbsp;' : c}</span><span>${c === ' ' ? '&nbsp;' : c}</span></span>`).join('')
    })

    /* ---------- Blur reveals ---------- */
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('motion-in'); io.unobserve(e.target) } })
    }, { threshold: 0.18 })
    document.querySelectorAll('.section-eyebrow,.info-role,.info-bio,.skills-intro-text,.contact-big,.skill-column,.contact-col')
      .forEach((el) => { el.classList.add('motion-reveal'); io.observe(el) })
    cleanups.push(() => io.disconnect())

    /* ---------- Skills accordion ---------- */
    document.querySelectorAll<HTMLElement>('.skill-column').forEach((col, idx) => {
      const title = col.querySelector('.skill-col-title') as HTMLElement | null
      const list = col.querySelector('ul') as HTMLElement | null
      if (!title || !list) return
      col.classList.add('accordion')
      // all categories open by default
      const plus = document.createElement('span')
      plus.className = 'accordion-plus'
      plus.textContent = '+'
      title.appendChild(plus)
      const onClick = () => col.classList.toggle('closed')
      title.addEventListener('click', onClick)
      cleanups.push(() => title.removeEventListener('click', onClick))
    })

    /* ---------- Red ribbon drawn by scroll (work section) ---------- */
    const work = document.getElementById('section-work')
    let ribbonPath: SVGPathElement | null = null
    if (work) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      svg.setAttribute('class', 'motion-ribbon')
      svg.setAttribute('viewBox', '0 0 1440 900')
      svg.setAttribute('preserveAspectRatio', 'none')
      svg.innerHTML = '<path d="M-60 760 C 320 180, 520 980, 820 420 S 1280 60, 1520 520" fill="none" stroke="#ff1e00" stroke-width="90" stroke-linecap="round" opacity="0.92"/>'
      work.appendChild(svg)
      ribbonPath = svg.querySelector('path')
      if (ribbonPath) {
        const len = ribbonPath.getTotalLength()
        ribbonPath.style.strokeDasharray = String(len)
        ribbonPath.style.strokeDashoffset = String(len)
      }
      cleanups.push(() => svg.remove())
    }

    /* ---------- Project arc + preview cursor ---------- */
    const rows = Array.from(document.querySelectorAll<HTMLElement>('.cyber-project-row'))
    rows.forEach((row) => {
      const enter = () => { pillOn = true; pill.classList.add('on') }
      const leave = () => { pillOn = false; pill.classList.remove('on') }
      row.addEventListener('mouseenter', enter)
      row.addEventListener('mouseleave', leave)
      cleanups.push(() => { row.removeEventListener('mouseenter', enter); row.removeEventListener('mouseleave', leave) })
    })

    /* ---------- Scroll scrub loop ---------- */
    const hero = document.getElementById('hero')
    const first = document.querySelector<HTMLElement>('.hero-word--first')
    const last = document.querySelector<HTMLElement>('.hero-word--last')
    const centerImg = document.querySelector<HTMLElement>('.hero-center-img')
    const contact = document.getElementById('section-contact')
    const sections: Array<[string, string]> = [['hero', 'Home'], ['section-about', 'About'], ['section-work', 'Projects'], ['section-skills', 'Skills'], ['section-contact', 'Contact']]
    let raf = 0
    const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
    const loop = () => {
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      const p = max > 0 ? clamp01(window.scrollY / max) : 0
      prog.textContent = `(${Math.round(p * 100)})`
      let current = 'Home'
      sections.forEach(([id, label]) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < vh * 0.55) current = label
      })
      const secLabel = sec.querySelector('span')
      if (secLabel && secLabel.textContent !== current) secLabel.textContent = current
      const secBar = sec.querySelector('i') as HTMLElement | null
      if (secBar) secBar.style.transform = `scaleY(${p})`

      if (hero && first && last && !reduced) {
        const hp = clamp01(window.scrollY / (vh * 1.4))
        first.style.transform = `translateX(${-hp * 46}vw)`
        last.style.transform = `translateX(${hp * 46}vw)`
        first.style.opacity = String(1 - hp * 0.55)
        last.style.opacity = String(1 - hp * 0.55)
        if (centerImg) {
          const s = 0.14 + hp * 0.86
          centerImg.style.setProperty('--hp', String(s))
          centerImg.style.visibility = window.scrollY > vh * 1.55 ? 'hidden' : 'visible'
          centerImg.style.clipPath = `inset(${(1-clamp01(hp*2.2))*50}% ${(1-clamp01(hp*2.2))*50}% ${(1-clamp01(hp*2.2))*50}% ${(1-clamp01(hp*2.2))*50}%)`
        }
      }
      rows.forEach((row) => {
        const r = row.getBoundingClientRect()
        const dist = Math.abs(r.top + r.height / 2 - vh / 2) / vh
        const indent = Math.min(dist, 1) * 72
        row.style.transform = `translateX(${indent}px)`
        row.style.opacity = String(1 - Math.min(dist, 1) * 0.45)
      })
      if (ribbonPath && work) {
        const r = work.getBoundingClientRect()
        const rp = clamp01((vh - r.top) / (vh + r.height))
        const len = ribbonPath.getTotalLength()
        ribbonPath.style.strokeDashoffset = String(len * (1 - rp))
      }
      if (contact) {
        const r = contact.getBoundingClientRect()
        contact.classList.toggle('inverted', r.top < vh * 0.45)
      }
      px += (tx - px) * 0.16; py += (ty - py) * 0.16
      pill.style.transform = `translate(${px}px,${py}px) translate(-50%,-50%) scale(${pillOn ? 1 : 0.6})`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    cleanups.push(() => cancelAnimationFrame(raf))

    return () => cleanups.forEach((fn) => fn())
  }, [pathname])
  return null
}

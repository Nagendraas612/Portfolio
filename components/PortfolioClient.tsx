'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import NextImage from 'next/image'
import Loader from './Loader'

/* ═══════════════════════════════════════════════════════════════
   TYPE DEFINITIONS
   ═══════════════════════════════════════════════════════════════ */
interface SiteSettings {
  name: string
  title: string
  metaDescription: string
  heroTagline: string
  heroSubtitle: string
  availabilityText: string
  email: string
  githubUrl: string
  linkedinUrl: string
  contactHeadline: string
  contactSubhead: string
  avgResponse: string
  location: string
  openTo: string[]
  footerCopyright?: string
  skillsHeadline?: string
  skillsHeadlineEmphasis?: string
  contactWorkDetailsTitle?: string
  contactWorkModeLabel?: string
  contactWorkModeValue?: string
  contactCollabLabel?: string
  contactCollabValue?: string
  contactBasedInLabel?: string
  contactBasedInValue?: string
  contactShowStatusDot?: boolean
}

interface About {
  role: string
  roleEmphasis: string
  bio: string
  bioEmphasis: string
  basedIn: string
  status: string
  education: string
  focus: string
}

interface ImpactStat {
  value: string
  label: string
}

interface ProjectWithUrl {
  _id: string
  title: string
  slug: { current: string }
  orderIndex: number
  type: string
  status: string
  year: string
  screenshotUrl: string
  shortDescription: string
  longDescription: string
  tags: string[]
  deployedUrl: string
  githubUrl: string
  impactStats: ImpactStat[]
}

interface SkillCategory {
  _id: string
  title: string
  orderIndex: number
  skills: string[]
}

interface Props {
  settings: SiteSettings | null
  about: About | null
  profilePhotoUrl: string
  projects: ProjectWithUrl[]
  skills: SkillCategory[]
}

/* ═══════════════════════════════════════════════════════════════
   FALLBACK DATA (used when Sanity has no content yet)
   ═══════════════════════════════════════════════════════════════ */
const FALLBACK_SETTINGS: SiteSettings = {
  name: 'Nagendra AS',
  title: 'Nagendra AS — Creative Developer',
  metaDescription: 'CS student specializing in AI, ML',
  heroTagline: 'I build *intelligent systems.*',
  heroSubtitle: 'Full-Stack Developer • AI-Powered Products',
  availabilityText: 'Available for opportunities · 2026',
  email: 'nagendraas.engineer@gmail.com',
  githubUrl: 'https://github.com/Nagendraas612',
  linkedinUrl: 'https://linkedin.com/in/nagendraas612',
  contactHeadline: "Let's build\nsomething great.",
  contactSubhead: "CS student with a sharp eye for AI-powered solutions and a bias for shipping. If you have a project, an idea, or an open role — I'm listening.",
  avgResponse: '24h',
  location: 'India',
  openTo: ['Internships', 'Freelancing', 'Open source', 'Project collaborations'],
}

const FALLBACK_ABOUT: About = {
  role: 'Full-stack developer building and operating live products.',
  roleEmphasis: 'live products.',
  bio: "I build complete web products and run them in production — from database and payments to the interface people actually use. Right now that means Kalaa Bhadra, a live fine-art marketplace with real orders, Razorpay payments and courier shipping, and FaceFetch, an AI tool that finds your event photos from a single selfie. I care about one thing: does it work for real people?",
  bioEmphasis: "does it work for real people?",
  basedIn: 'Mysuru, India',
  status: 'Open to work',
  education: 'VVCE · CS',
  focus: 'Full-stack & AI products',
}

const FALLBACK_PROJECTS: ProjectWithUrl[] = [
  {
    _id: 'kb-1',
    title: 'Kalaa Bhadra',
    slug: { current: 'kalaa-bhadra' },
    orderIndex: 1,
    type: 'Fine-Art Marketplace',
    status: 'completed',
    year: '2026',
    screenshotUrl: '/assets/kalaa-bhadra.png',
    shortDescription: 'Live fine-art marketplace for independent artists',
    longDescription: 'I built and operate Kalaa Bhadra, a live fine-art marketplace connecting independent artists with buyers. Artists run their own studios, take custom orders, and receive 100% of their sale — with Razorpay payments and Shiprocket courier shipping handled end to end.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Razorpay', 'Shiprocket'],
    deployedUrl: 'https://www.kalaabhadra.com',
    githubUrl: '',
    impactStats: [
      { value: 'Live', label: 'Marketplace' },
      { value: 'Real', label: 'Orders & payments' },
      { value: '0%', label: 'Artist commission' },
    ],
  },
  {
    _id: 'ff-2',
    title: 'FaceFetch',
    slug: { current: 'facefetch' },
    orderIndex: 2,
    type: 'Event Tech Platform',
    status: 'completed',
    year: '2025',
    screenshotUrl: '/assets/FaceFetch.png',
    shortDescription: 'AI-powered event photo retrieval',
    longDescription: 'Finds your event photos from a single selfie using face recognition — thousands of event images scanned, your photos surfaced in seconds.',
    tags: ['FastAPI', 'Python', 'Face Recognition', 'MongoDB'],
    deployedUrl: 'https://facefetch-ai.onrender.com/',
    githubUrl: 'https://github.com/Nagendraas612/FaceFetch',
    impactStats: [
      { value: '1000s', label: 'Photos scanned' },
      { value: '1', label: 'Selfie to search' },
      { value: 'AI', label: 'Face matching' },
    ],
  },
]

const FALLBACK_SKILLS: SkillCategory[] = [
  { _id: 's1', title: 'Frontend', orderIndex: 1, skills: ['Next.js', 'React.js', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Responsive Design'] },
  { _id: 's2', title: 'AI & ML', orderIndex: 2, skills: ['Python', 'Face Recognition', 'OpenCV', 'scikit-learn'] },
  { _id: 's3', title: 'Backend', orderIndex: 3, skills: ['Node.js · Express', 'FastAPI', 'PostgreSQL', 'Prisma', 'MongoDB', 'REST APIs'] },
  { _id: 's4', title: 'Tools', orderIndex: 4, skills: ['Git · GitHub', 'Vercel', 'Supabase', 'Render', 'VS Code', 'Figma', 'Linux'] },
]

/* ═══════════════════════════════════════════════════════════════
   PARTICLE CLASS (Ocean cursor effect)
   ═══════════════════════════════════════════════════════════════ */
class Particle {
  x: number; y: number; size: number; maxAlpha: number
  life: number; decay: number; vx: number; vy: number
  hue: number; sat: number; lit: number

  constructor(x: number, y: number) {
    this.x = x; this.y = y
    this.size = Math.random() * 60 + 30
    this.maxAlpha = Math.random() * 0.04 + 0.01
    this.life = 1
    this.decay = Math.random() * 0.006 + 0.003
    this.vx = (Math.random() - 0.5) * 1.2
    this.vy = (Math.random() - 0.5) * 1.2
    this.hue = 185 + Math.random() * 22
    this.sat = 55 + Math.random() * 28
    this.lit = 35 + Math.random() * 15
  }

  update() {
    this.life -= this.decay
    this.x += this.vx; this.y += this.vy
    this.vx *= 0.98; this.vy *= 0.98
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.life <= 0) return
    const a = this.maxAlpha * this.life
    const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size)
    g.addColorStop(0, `hsla(${this.hue},${this.sat}%,${this.lit}%,${a})`)
    g.addColorStop(0.5, `hsla(${this.hue},${this.sat}%,${this.lit}%,${(a * 0.4).toFixed(4)})`)
    g.addColorStop(1, `hsla(${this.hue},${this.sat}%,${this.lit}%,0)`)
    ctx.beginPath(); ctx.fillStyle = g
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fill()
  }
}

/* ═══════════════════════════════════════════════════════════════
   HELPER: Render text with emphasis (fallback for non-scroll areas)
   ═══════════════════════════════════════════════════════════════ */
function renderWithEmphasis(text: string, emphasis: string | undefined) {
  if (!emphasis || !text.includes(emphasis)) {
    return <>{text}</>
  }
  const idx = text.indexOf(emphasis)
  const before = text.slice(0, idx)
  const after = text.slice(idx + emphasis.length)
  return <>{before}<em>{emphasis}</em>{after}</>
}

/* ═══════════════════════════════════════════════════════════════
   HELPER: Scroll-linked word reveal text
   Splits text into word-level <span> elements with emphasis support.
   Each word starts dim and lights up as the user scrolls.
   ═══════════════════════════════════════════════════════════════ */
import { ScrollRevealText, ScrollRevealPlain } from './ScrollReveal'

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function PortfolioClient({ settings, about, profilePhotoUrl, projects, skills }: Props) {
  const s = settings || FALLBACK_SETTINGS
  const a = about || FALLBACK_ABOUT
  const p = projects.length ? projects : FALLBACK_PROJECTS
  const sk = skills.length ? skills : FALLBACK_SKILLS

  // Refs
  const oceanCanvasRef = useRef<HTMLCanvasElement>(null)
  const waveCanvasRef = useRef<HTMLCanvasElement>(null)
  const waveContainerRef = useRef<HTMLDivElement>(null)
  const heroFirstRef = useRef<HTMLSpanElement>(null)
  const heroLastRef = useRef<HTMLSpanElement>(null)
  const nameWrapperRef = useRef<HTMLDivElement>(null)
  const profileRevealRef = useRef<HTMLDivElement>(null)
  const heroParticlesRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const previewImgRef = useRef<HTMLImageElement>(null)
  const previewDateRef = useRef<HTMLSpanElement>(null)
  
  const timelineRef = useRef<HTMLDivElement>(null)
  const stIndicatorGroupRef = useRef<HTMLDivElement>(null)
  const stLabelRef = useRef<HTMLSpanElement>(null)
  const labelTimeoutRef = useRef<number | null>(null)

  // State
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [detailsVisible, setDetailsVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [fadeLoader, setFadeLoader] = useState(false)



  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('loaded')) {
      setLoading(false)
    }
  }, [])

  // Mutable refs for animation
  const framesRef = useRef<HTMLImageElement[]>([])
  const framesLoadedRef = useRef(0)
  const waveCtxRef = useRef<CanvasRenderingContext2D | null>(null)
  const lastCanvasWRef = useRef(0)
  const lastCanvasHRef = useRef(0)
  const nameOffsetRef = useRef(0)
  const oceanCtxRef = useRef<CanvasRenderingContext2D | null>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const lastSpawnRef = useRef(0)
  const rafScheduledRef = useRef(false)
  const previewPosRef = useRef({ x: 0, y: 0, tx: 0, ty: 0, scale: 0.85, tScale: 0.85, rot: 0, tRot: 0 })

  const FRAME_COUNT = 88
  const FRAME_PATH = '/waves/frame_'
  const FRAME_EXT = '.webp'


  /* ─── SCROLL PROGRESS ─── */
  const getProgress = useCallback(() => {
    const hero = document.getElementById('hero')
    if (!hero) return 0
    const range = hero.offsetHeight - window.innerHeight
    if (range <= 0) return 0
    const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0
    return Math.max(0, Math.min(1, scrollTop / range))
  }, [])

  /* ─── RESIZE CANVAS (fixed backing resolution) ─── */
  const resizeCanvas = useCallback(() => {
    const canvas = waveCanvasRef.current
    if (!canvas) return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const maxW = Math.min(vw * 0.65, 800)
    const maxH = Math.min(vh * 0.50, 500)
    const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2)
    canvas.width = maxW * dpr
    canvas.height = maxH * dpr
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    lastCanvasWRef.current = maxW
    lastCanvasHRef.current = maxH
  }, [])

  /* ─── DRAW FRAME ─── */
  const drawFrame = useCallback((idx: number) => {
    const ctx = waveCtxRef.current
    if (!ctx) return
    // Draw the nearest loaded frame so scrubbing never shows a blank
    // canvas while later frames are still downloading.
    let img = framesRef.current[idx]
    if (!img || !img.complete || !img.naturalWidth) {
      img = undefined as unknown as HTMLImageElement
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const before = framesRef.current[idx - offset]
        const after = framesRef.current[idx + offset]
        if (before && before.complete && before.naturalWidth) { img = before; break }
        if (after && after.complete && after.naturalWidth) { img = after; break }
      }
    }
    if (!img || !img.complete || !img.naturalWidth) return
    const canvas = waveCanvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas.width / dpr
    const h = canvas.height / dpr
    if (w <= 0 || h <= 0) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    const ia = img.naturalWidth / img.naturalHeight
    const ca = w / h
    let dw: number, dh: number, dx: number, dy: number
    if (ca > ia) { dw = w; dh = w / ia; dx = 0; dy = (h - dh) / 2 }
    else { dh = h; dw = h * ia; dy = 0; dx = (w - dw) / 2 }
    ctx.drawImage(img, dx, dy, dw, dh)
  }, [])

  const calculateNameOffset = useCallback(() => {
    if (heroFirstRef.current && heroLastRef.current) {
      const firstWidth = heroFirstRef.current.getBoundingClientRect().width
      const lastWidth = heroLastRef.current.getBoundingClientRect().width
      nameOffsetRef.current = (firstWidth - lastWidth) / 2
    }
  }, [])

  /* ─── UPDATE HERO (scroll-driven) ─── */
  const updateHero = useCallback(() => {
    rafScheduledRef.current = false
    const prog = getProgress()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const isMobile = vw < 768

    let separation = 0, nameOpacity = 1, waveW = 0, waveH = 0, waveOpacity = 0
    let waveBorderRadius = 16, profileOpacity = 0, profileScale = 0.88
    let profilePointerEvents = 'none'

    const maxSeparation = isMobile ? Math.min(vw * 0.32, 120) : Math.min(vw * 0.16, 220)
    const maxW = isMobile ? Math.min(vw * 0.44, 160) : Math.min(vw * 0.65, 800)
    const maxH = isMobile ? Math.min(vh * 0.22, 120) : Math.min(vh * 0.50, 500)

    if (prog <= 0.45) {
      const sf = prog / 0.45
      const ease = 1 - Math.pow(1 - sf, 2)
      separation = ease * maxSeparation
      waveW = ease * maxW; waveH = ease * maxH
      waveOpacity = Math.min(1, ease * 1.5)
      nameOpacity = isMobile ? 1 - sf * 0.6 : 1 // fade faster on mobile to avoid edge clipping
    } else if (prog <= 0.70) {
      const ff = (prog - 0.45) / 0.25
      const ease = Math.pow(ff, 1.5)
      separation = maxSeparation + ease * (vw * 0.45)
      nameOpacity = isMobile ? Math.max(0, (1 - ff * 2) * 0.4) : 1 - ff
      const startW = maxW
      const startH = maxH
      waveW = startW + (vw - startW) * ease
      waveH = startH + (vh - startH) * ease
      waveOpacity = 1; waveBorderRadius = 16 * (1 - ease)
    } else if (prog <= 0.82) {
      const wf = (prog - 0.70) / 0.12
      separation = vw * 0.6; nameOpacity = 0
      waveW = vw; waveH = vh
      waveOpacity = 1 - wf; waveBorderRadius = 0
      profileOpacity = 0
    } else {
      const rf = (prog - 0.82) / 0.18
      const ease = 1 - Math.pow(1 - rf, 2)
      separation = vw * 0.6; nameOpacity = 0
      waveW = vw; waveH = vh; waveOpacity = 0
      profileOpacity = Math.min(1, rf * 1.5)
      profileScale = 0.88 + ease * 0.12
      profilePointerEvents = rf > 0.5 ? 'all' : 'none'
    }

    const nameOffset = isNaN(nameOffsetRef.current) ? 0 : nameOffsetRef.current
    if (heroFirstRef.current) {
      heroFirstRef.current.style.right = `calc(50% + ${separation.toFixed(1)}px - ${nameOffset.toFixed(1)}px + 0.12em)`
      heroFirstRef.current.style.transition = 'none'
      heroFirstRef.current.style.opacity = nameOpacity.toFixed(4)
    }
    if (heroLastRef.current) {
      heroLastRef.current.style.left = `calc(50% + ${separation.toFixed(1)}px + ${nameOffset.toFixed(1)}px + 0.12em)`
      heroLastRef.current.style.transition = 'none'
      heroLastRef.current.style.opacity = nameOpacity.toFixed(4)
    }
    if (nameWrapperRef.current) {
      nameWrapperRef.current.style.opacity = '1'
    }

    const wc = waveContainerRef.current
    if (wc) {
      wc.style.width = waveW.toFixed(1) + 'px'
      wc.style.height = waveH.toFixed(1) + 'px'
      wc.style.opacity = waveOpacity.toFixed(4)
      wc.style.borderRadius = waveBorderRadius.toFixed(1) + 'px'

      const canvas = waveCanvasRef.current
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        // Only resize the backing store when the size actually changes:
        // assigning canvas.width on every scroll frame reallocates the
        // bitmap and clears it, which is a major source of jank.
        const nextW = Math.round(waveW * dpr)
        const nextH = Math.round(waveH * dpr)
        if (canvas.width !== nextW) canvas.width = nextW
        if (canvas.height !== nextH) canvas.height = nextH
      }
    }

    const frameIdx = Math.min(FRAME_COUNT - 1, Math.round(prog * (FRAME_COUNT - 1)))
    drawFrame(frameIdx)

    if (profileRevealRef.current) {
      profileRevealRef.current.style.opacity = profileOpacity.toFixed(4)
      profileRevealRef.current.style.transform = `translate(-50%, -50%) scale(${profileScale.toFixed(4)})`
      profileRevealRef.current.style.pointerEvents = profilePointerEvents
    }

    if (oceanCanvasRef.current) {
      let co = 0
      if (prog > 0.85) co = ((prog - 0.85) / 0.15) * 0.12
      oceanCanvasRef.current.style.opacity = co.toFixed(4)
    }

    if (navRef.current) {
      const st = window.scrollY || 0
      navRef.current.style.background = st > 60
        ? 'linear-gradient(to bottom,rgba(7,17,26,.96) 0%,rgba(7,17,26,.6) 80%,transparent 100%)'
        : 'transparent'
    }

    // ─── Scroll Timeline sync ───
    const timeline = timelineRef.current
    const indicatorGroup = stIndicatorGroupRef.current
    const label = stLabelRef.current
    if (timeline && indicatorGroup && label) {
      const hero = document.getElementById('hero')
      if (hero) {
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0
        const heroHeight = hero.offsetHeight
        const isPastHero = scrollTop > heroHeight - window.innerHeight * 0.95
        
        if (isPastHero) {
          timeline.style.opacity = '1'
          timeline.style.pointerEvents = 'auto'
          
          const sections = ['section-about', 'section-work', 'section-skills', 'section-contact']
          const sectionNames = ['About', 'Work', 'Skills', 'Contact']
          let activeIndex = 0
          
          const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20
          
          if (isAtBottom) {
            activeIndex = 3
          } else {
            const viewThreshold = window.innerHeight * 0.4
            for (let idx = 0; idx < sections.length; idx++) {
              const el = document.getElementById(sections[idx])
              if (el) {
                const rect = el.getBoundingClientRect()
                if (rect.top <= viewThreshold && rect.bottom > viewThreshold) {
                  activeIndex = idx
                  break
                }
              }
            }
          }
          
          indicatorGroup.style.transform = `translateY(${activeIndex * 60}px)`
          
          const targetLabel = sectionNames[activeIndex]
          if (label.textContent !== targetLabel) {
            label.classList.remove('visible')
            if (labelTimeoutRef.current) window.clearTimeout(labelTimeoutRef.current)
            labelTimeoutRef.current = window.setTimeout(() => {
              label.textContent = targetLabel
              label.classList.add('visible')
            }, 100)
          } else {
            label.classList.add('visible')
          }
        } else {
          timeline.style.opacity = '0'
          timeline.style.pointerEvents = 'none'
          label.classList.remove('visible')
        }
      }
    }
  }, [getProgress, drawFrame])

  /* ─── LOADER COMPLETE HANDLER ─── */
  const handleLoaderComplete = useCallback(() => {
    sessionStorage.setItem('loaded', '1')
    setFadeLoader(true)
    setTimeout(() => {
      setLoading(false)
      updateHero()
    }, 800)
  }, [updateHero])

  /* ─── OPEN / CLOSE PROJECT DETAILS ─── */
  const openDetails = useCallback((slug: string) => {
    setActiveProject(slug)
    setDetailsVisible(true)
    document.body.style.overflow = 'hidden'
  }, [])

  const closeDetails = useCallback(() => {
    setDetailsVisible(false)
    setTimeout(() => { setActiveProject(null) }, 380)
    document.body.style.overflow = ''
  }, [])

  useEffect(() => {
    if (!detailsVisible) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDetails()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [detailsVisible, closeDetails])

  /* ─── INIT ALL EFFECTS ─── */
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Reset scroll
    if (history.scrollRestoration) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    // ── Letter split ──
    const splitLetters = (el: HTMLElement | null) => {
      if (!el) return
      const text = el.textContent || ''
      el.textContent = ''
      ;[...text].forEach(ch => {
        const span = document.createElement('span')
        span.className = 'letter'
        span.textContent = ch === ' ' ? '\u00A0' : ch
        el.appendChild(span)
      })
    }
    splitLetters(heroFirstRef.current)
    splitLetters(heroLastRef.current)

    // ── Hero particles ──
    if (heroParticlesRef.current) {
      if (!document.getElementById('heroFloatKF')) {
        const st = document.createElement('style')
        st.id = 'heroFloatKF'
        st.textContent = '@keyframes heroFloat{from{transform:translateY(0) translateX(0)}to{transform:translateY(-28px) translateX(14px)}}'
        document.head.appendChild(st)
      }
      for (let i = 0; i < 28; i++) {
        const d = document.createElement('div')
        d.style.cssText = `position:absolute;border-radius:50%;pointer-events:none;opacity:${(Math.random()*0.16+0.04).toFixed(3)};width:${(Math.random()*3+1.5).toFixed(1)}px;height:${(Math.random()*3+1.5).toFixed(1)}px;background:hsl(${185+Math.random()*22|0},68%,65%);left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*100).toFixed(1)}%;animation:heroFloat ${(6+Math.random()*9).toFixed(1)}s ${(Math.random()*-12).toFixed(1)}s ease-in-out infinite alternate;`
        heroParticlesRef.current.appendChild(d)
      }
    }

    // ── Wave canvas ──
    const waveCanvas = waveCanvasRef.current
    if (waveCanvas) {
      waveCtxRef.current = waveCanvas.getContext('2d')
      resizeCanvas()

      // Preload all frames in the background. The first frames (seen at
      // the start of the scroll) get high priority, the rest load lazily
      // behind them; async decoding keeps the main thread free.
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image()
        img.decoding = 'async'
        ;(img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
          i <= 12 ? 'high' : 'low'
        img.src = FRAME_PATH + String(i).padStart(4, '0') + FRAME_EXT
        framesRef.current.push(img)
      }
    }

    // ── Ocean cursor ──
    const oc = oceanCanvasRef.current
    if (oc) {
      oceanCtxRef.current = oc.getContext('2d')
      const resizeOcean = () => { oc.width = innerWidth; oc.height = innerHeight }
      resizeOcean()
      window.addEventListener('resize', resizeOcean)

      const handleMouseMove = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY } }
      document.addEventListener('mousemove', handleMouseMove)

      const loopOcean = () => {
        const ctx = oceanCtxRef.current
        if (!ctx) return
        ctx.clearRect(0, 0, oc.width, oc.height)
        const { x, y } = mouseRef.current
        if (x > 0 && y > 0) {
          const now = Date.now()
          if (now - lastSpawnRef.current > 25) {
            for (let i = 0; i < 3; i++)
              particlesRef.current.push(new Particle(x + (Math.random() - 0.5) * 60, y + (Math.random() - 0.5) * 60))
            lastSpawnRef.current = now
          }
        }
        const parts = particlesRef.current
        for (let i = parts.length - 1; i >= 0; i--) {
          parts[i].update(); parts[i].draw(ctx)
          if (parts[i].life <= 0) parts.splice(i, 1)
        }
        if (parts.length > 160) parts.splice(0, parts.length - 160)
        requestAnimationFrame(loopOcean)
      }
      requestAnimationFrame(loopOcean)

      return () => {
        window.removeEventListener('resize', resizeOcean)
        document.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [updateHero])

  /* ─── Scroll handler ─── */
  useEffect(() => {
    const onScroll = () => {
      if (!rafScheduledRef.current) {
        rafScheduledRef.current = true
        requestAnimationFrame(updateHero)
      }
    }
    const handleResize = () => {
      calculateNameOffset()
      resizeCanvas()
      updateHero()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })
    calculateNameOffset()
    resizeCanvas()
    updateHero()
    if (document.fonts) {
      document.fonts.ready.then(() => {
        calculateNameOffset()
        updateHero()
      })
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [updateHero, resizeCanvas])

  /* ─── Scroll reveal ─── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.07, rootMargin: '0px 0px -50px 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  /* ─── Scroll-linked word reveal ─── */
  useEffect(() => {
    const blocks = document.querySelectorAll('[data-scroll-reveal]')
    if (!blocks.length) return

    const updateWords = () => {
      const vh = window.innerHeight
      // The "active zone" — words whose top is above this threshold get activated
      const activateY = vh * 0.78

      blocks.forEach(block => {
        const words = block.querySelectorAll('.scroll-word') as NodeListOf<HTMLElement>
        words.forEach(word => {
          const rect = word.getBoundingClientRect()
          // Word center relative to viewport
          const wordCenter = rect.top + rect.height / 2
          if (wordCenter < activateY) {
            word.classList.add('sw-active')
          } else {
            word.classList.remove('sw-active')
          }
        })
      })
    }

    // Run on load and scroll
    updateWords()
    window.addEventListener('scroll', updateWords, { passive: true })
    window.addEventListener('resize', updateWords, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateWords)
      window.removeEventListener('resize', updateWords)
    }
  }, [])

  /* ─── Nav active highlight ─── */
  useEffect(() => {
    const sections = document.querySelectorAll('.scroll-section')
    const btns = document.querySelectorAll('.nav-btn')
    const io = new IntersectionObserver(
      entries => entries.forEach(en => {
        if (en.isIntersecting) {
          const id = en.target.id
          btns.forEach(b => b.classList.toggle('active', b.getAttribute('data-section') === id))
        }
      }),
      { threshold: 0.15, rootMargin: '-80px 0px -40% 0px' }
    )
    sections.forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Loader timer removed; handled dynamically by frames preloading.

  /* ─── Project hover preview animation loop ─── */
  useEffect(() => {
    const pp = previewPosRef.current
    const animate = () => {
      const el = previewRef.current
      if (!el) { requestAnimationFrame(animate); return }
      const dx = pp.tx - pp.x, dy = pp.ty - pp.y
      pp.x += dx * 0.12; pp.y += dy * 0.12
      pp.scale += (pp.tScale - pp.scale) * 0.15
      pp.rot += (pp.tRot - pp.rot) * 0.15
      const speedX = Math.max(-15, Math.min(15, dx * 0.1))
      pp.tRot = speedX * 1.5
      el.style.transform = `translate3d(${pp.x}px, ${pp.y}px, 0) translate(-50%, -50%) scale(${pp.scale}) rotate(${pp.rot}deg)`
      requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)

    const mm = (e: MouseEvent) => { pp.tx = e.clientX; pp.ty = e.clientY }
    document.addEventListener('mousemove', mm)
    return () => document.removeEventListener('mousemove', mm)
  }, [])

  /* ─── Smooth anchor nav ─── */
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  /* ─── Project row hover handlers ─── */
  const handleRowEnter = (proj: ProjectWithUrl, e: React.MouseEvent) => {
    if (previewImgRef.current) previewImgRef.current.src = proj.screenshotUrl
    if (previewDateRef.current) previewDateRef.current.textContent = `${String(proj.orderIndex).padStart(2, '0')} // ${proj.year}`
    previewPosRef.current.tScale = 1
    previewRef.current?.classList.add('visible')
    previewPosRef.current.tx = e.clientX; previewPosRef.current.ty = e.clientY
    previewPosRef.current.x = e.clientX; previewPosRef.current.y = e.clientY
  }

  const handleRowLeave = () => {
    previewPosRef.current.tScale = 0.85
    previewRef.current?.classList.remove('visible')
  }

  /* ─── Render status badge class ─── */
  const statusClass = (status: string) => {
    if (status === 'completed') return 'status-completed'
    if (status === 'in-development') return 'status-pending'
    return 'status-completed'
  }

  const statusLabel = (status: string) => {
    if (status === 'completed') return 'Completed'
    if (status === 'active') return 'Active'
    if (status === 'in-development') return 'In Development'
    return status
  }

  /* ═══════════════════════════════════════════════════════════════
     RENDER
     ═══════════════════════════════════════════════════════════════ */
  return (
    <>
      {/* Loading Screen */}
      {loading && <Loader onComplete={handleLoaderComplete} fade={fadeLoader} />}

      {/* Ambient cursor canvas */}
      <canvas className="ocean-cursor-canvas" id="oceanCursorCanvas" ref={oceanCanvasRef}></canvas>

      {/* Nav Bar */}
      <nav className="site-nav" id="siteNav" ref={navRef}>
        <a className="nav-logo" href="#hero" onClick={(e) => handleNavClick(e, '#hero')}>
          NA<span className="nav-dot">.</span>
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-sticky-inner">
          <div className="hero-particles" id="heroParticles" ref={heroParticlesRef}></div>
          <div className="hero-content">
            <div className="hero-eyebrow reveal-instant">
              <span className="hero-status-dot"></span>
              <span>{s.availabilityText}</span>
            </div>
            <div className="hero-name-wrapper" ref={nameWrapperRef}>
              <div className="hero-name-single-line">
                <span className="hero-word hero-word--first" id="heroFirstName" ref={heroFirstRef}>
                  {(s.name.split(' ')[0] || 'Nagendra').split('').map((char, i) => (
                    <span key={i} className="letter">{char === ' ' ? '\u00A0' : char}</span>
                  ))}
                </span>
                <span className="hero-word hero-word--last" id="heroLastName" ref={heroLastRef}>
                  {(() => {
                    let lastName = s.name.split(' ').slice(1).join(' ') || 'A.S';
                    if (lastName.endsWith('.')) {
                      lastName = lastName.slice(0, -1);
                    }
                    return lastName.split('').map((char, i) => (
                      <span key={i} className="letter">{char === ' ' ? '\u00A0' : char}</span>
                    ));
                  })()}
                  <span className="hero-dot">.</span>
                </span>
              </div>
            </div>
            <div className="wave-scroll-container" id="waveScrollContainer" ref={waveContainerRef}>
              <canvas className="wave-scroll-canvas" id="waveScrollCanvas" ref={waveCanvasRef}></canvas>
            </div>
            <div className="hero-center-img"><img src="/assets/kalaa-bhadra.png" alt="" /></div>
            <div className="hero-profile-reveal" id="heroProfileReveal" ref={profileRevealRef}>
              <div className="ocean-cloud-bg">
                <div className="ocean-blob ob-1"></div>
                <div className="ocean-blob ob-2"></div>
                <div className="ocean-blob ob-3"></div>
              </div>
              <p className="hero-phrase">
                {s.heroTagline?.includes('*')
                  ? <>
                      {s.heroTagline.split('*')[0]}
                      <em>{s.heroTagline.split('*')[1]}</em>
                      {s.heroTagline.split('*')[2] || ''}
                    </>
                  : <>I build <em>intelligent systems.</em></>
                }
              </p>
              <p className="hero-subtitle">{s.heroSubtitle}</p>
              <div className="hero-ctas">
                <a className="hero-cta hero-cta--primary" href="#section-work" onClick={(e) => handleNavClick(e, '#section-work')}>View selected work</a>
                <a className="hero-cta" href="#section-contact" onClick={(e) => handleNavClick(e, '#section-contact')}>Get in touch</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="scroll-section" id="section-about">
        <div className="section-inner">
          <div className="section-eyebrow reveal">
            <span className="label">About me</span>
            <span className="section-line"></span>
          </div>
          <div className="about-layout">
            <div className="info-content">
              <p className="info-role reveal scroll-text-block">
                <ScrollRevealText text={a.role} emphasis={a.roleEmphasis} isStatic={false} />
              </p>
              <p className="info-bio reveal scroll-text-block">
                <ScrollRevealText text={a.bio} emphasis={a.bioEmphasis} isStatic={false} />
              </p>
            </div>
            <div className="info-photo-area reveal">
              <div className="info-photo">
                <NextImage src={profilePhotoUrl} alt={s.name} className="profile-img" width={600} height={800} priority />
                <div className="info-photo-corner tl"></div>
                <div className="info-photo-corner tr"></div>
                <div className="info-photo-corner bl"></div>
                <div className="info-photo-corner br"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK / PROJECTS */}
      <section className="scroll-section" id="section-work">
        <div className="section-inner">
          <div className="section-eyebrow reveal">
            <span className="label">Selected Work</span>
            <span className="section-line"></span>
            <span className="label">({String(p.length).padStart(2, '0')})</span>
          </div>
          <div className="cyber-projects-list reveal">
            {p.map((proj) => (
              <div
                key={proj._id}
                className="cyber-project-row"
                data-project={proj.slug.current}
                onClick={() => openDetails(proj.slug.current)}
                onMouseEnter={(e) => handleRowEnter(proj, e)}
                onMouseLeave={handleRowLeave}
                onMouseMove={(e) => { previewPosRef.current.tx = e.clientX; previewPosRef.current.ty = e.clientY }}
              >
                <div className="project-card-media">
                  <NextImage src={proj.screenshotUrl} alt={`${proj.title} screenshot`} className="project-card-img" width={900} height={560} />
                </div>
                <div className="project-row-left">
                  <span className="project-row-num font-mono">{String(proj.orderIndex).padStart(2, '0')} //</span>
                  <h3 className="project-row-title font-serif">{proj.title}</h3>
                  <p className="project-card-desc">{proj.shortDescription}</p>
                  <div className="project-card-tags">{proj.tags?.slice(0,4).map((tag,i)=><span key={i}>{tag}</span>)}</div>
                </div>
                <div className="project-row-right font-mono">
                  <span className="project-row-type">{proj.type}</span>
                  <span className="project-row-arrow">➔</span>
                </div>
              </div>
            ))}
          </div>

          {/* Project Details Modal Overlay */}
          <div
            className={`project-details-overlay${detailsVisible ? ' visible' : ''}`}
            id="projectDetailsOverlay"
            onClick={(e) => { if (e.target === e.currentTarget) closeDetails() }}
          >
            {p.map((proj) => (
              <article
                key={proj._id}
                className={`project-details-card${activeProject === proj.slug.current ? ' active' : ''}`}
                id={`details-${proj.slug.current}`}
              >
                <button className="details-close-btn" aria-label="Close details" onClick={closeDetails}>&times;</button>
                <div className="details-grid">
                  <div className="details-visual">
                    <NextImage src={proj.screenshotUrl} alt={`${proj.title} Platform`} className="details-img" width={800} height={500} priority={activeProject === proj.slug.current} />
                    <div className="details-visual-shine"></div>
                  </div>
                  <div className="details-info">
                    <div className="details-meta">
                      <span className="work-card-type label">{proj.type}</span>
                      <span className="work-card-year label">{proj.year}</span>
                      <span className={`details-status-badge label ${statusClass(proj.status)}`}>{statusLabel(proj.status)}</span>
                    </div>
                    <h2 className="details-title font-serif">{proj.title}</h2>
                    <p className="details-desc">{proj.longDescription}</p>
                    <div className="details-tags">
                      {proj.tags?.map((tag, i) => <span key={i} className="work-tag">{tag}</span>)}
                    </div>
                    <div className="details-divider"></div>
                    <div className="details-impact">
                      {proj.impactStats?.map((stat, i) => (
                        <div key={i} className="impact-stat">
                          <span className="impact-num">{stat.value}</span>
                          <span className="impact-label label">{stat.label}</span>
                        </div>
                      ))}
                    </div>
                    {proj.deployedUrl && (
                      <div className="details-action-group">
                        <a href={proj.deployedUrl} target="_blank" rel="noopener noreferrer" className="details-link-btn">
                          Visit Deployed App <span className="details-arrow">↗</span>
                        </a>
                        {proj.deployedUrl.includes('onrender.com') && (
                          <div className="render-coldstart-notice">
                            <span className="coldstart-pulse"></span>
                            <span className="coldstart-text">
                              This demo is hosted on a free server tier. It may take 30-60 seconds to spin up on the first load.
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="scroll-section" id="section-skills">
        <div className="section-inner">
          <div className="section-eyebrow reveal">
            <span className="label">Capabilities</span>
            <span className="section-line"></span>
          </div>
          <div className="skills-layout">
            <div className="skills-intro reveal scroll-text-block">
              <p className="skills-intro-text">
                <ScrollRevealText 
                  text={s.skillsHeadline || "Tools and technologies I use to bring ideas to life — from intelligent systems to polished interfaces."} 
                  emphasis={s.skillsHeadlineEmphasis || "intelligent systems"} 
                  isStatic={false} 
                />
              </p>
            </div>
            <div className="skills-grid">
              {sk.map((cat, index) => (
                <div key={cat._id} className={`skill-column reveal${index > 0 ? ` reveal-delay-${index}` : ''}`}>
                  <h4 className="skill-col-title">{cat.title}</h4>
                  <ul>
                    {cat.skills.map((skill, i) => <li key={i}>{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="scroll-section" id="section-contact">
        <div className="section-inner">
          <div className="section-eyebrow reveal">
            <span className="label">Get in touch</span>
            <span className="section-line"></span>
          </div>
          <div className="contact-body">
            <div className="contact-headline reveal">
              <h2 className="contact-big">
                {s.contactHeadline?.includes('\n') ? (
                  <>
                    <ScrollRevealPlain text={s.contactHeadline.split('\n')[0]} isStatic={false} />
                    <br />
                    <ScrollRevealText text={s.contactHeadline.split('\n')[1]} emphasis={s.contactHeadline.split('\n')[1]} isStatic={false} />
                  </>
                ) : (
                  <>
                    <ScrollRevealPlain text="Let's build" isStatic={false} />
                    <br />
                    <ScrollRevealText text="something great." emphasis="something great." isStatic={false} />
                  </>
                )}
              </h2>
              <p className="contact-subhead"><ScrollRevealPlain text={s.contactSubhead} isStatic={false} /></p>
            </div>
            <div className="contact-grid">
              <div className="contact-col reveal">
                <h4 className="contact-col-title label">Find me at</h4>
                <ul>
                  <li>
                    <a href={`mailto:${s.email}`} className="contact-item-link">
                      <span>{s.email}</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 17L17 7M17 7H7M17 7v10" /></svg>
                    </a>
                  </li>
                  {s.linkedinUrl && (
                    <li>
                      <a href={s.linkedinUrl} target="_blank" rel="noopener" className="contact-item-link">
                        <span>LinkedIn</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 17L17 7M17 7H7M17 7v10" /></svg>
                      </a>
                    </li>
                  )}
                  {s.githubUrl && (
                    <li>
                      <a href={s.githubUrl} target="_blank" rel="noopener" className="contact-item-link">
                        <span>GitHub</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 17L17 7M17 7H7M17 7v10" /></svg>
                      </a>
                    </li>
                  )}
                </ul>
              </div>
              <div className="contact-col reveal reveal-delay-1">
                <h4 className="contact-col-title label">Open to</h4>
                <ul>
                  {s.openTo?.map((item, i) => (
                    <li key={i}><span className="contact-interest">{item}</span></li>
                  ))}
                </ul>
              </div>
              <div className="contact-col reveal reveal-delay-2">
                <h4 className="contact-col-title label">{s.contactWorkDetailsTitle || "WORK DETAILS"}</h4>
                <ul className="contact-work-details-list">
                  <li className="crm-row-flat">
                    <span className="contact-info-label label">{s.contactWorkModeLabel || "WORK MODE"}</span>
                    <strong className="contact-info-value">{s.contactWorkModeValue || "Remote"}</strong>
                  </li>
                  <li className="crm-row-flat">
                    <span className="contact-info-label label">{s.contactCollabLabel || "COLLABORATION"}</span>
                    <strong className="contact-info-value">{s.contactCollabValue || "Open Worldwide"}</strong>
                  </li>
                  <li className="crm-row-flat">
                    <span className="contact-info-label label">{s.contactBasedInLabel || "BASED IN"}</span>
                    {s.contactShowStatusDot ? (
                      <span className="avail-green"><span className="avail-dot"></span>{s.contactBasedInValue || "Mysuru, India"}</span>
                    ) : (
                      <strong className="contact-info-value">{s.contactBasedInValue || "Mysuru, India"}</strong>
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="global-footer">
        <div className="footer-inner">
          <a href="/contact" className="footer-quick-message label font-mono">
            [ Quick Message ]
          </a>
          <span className="footer-copy label">{s.footerCopyright || `© 2026 ${s.name}`}</span>
        </div>
        <div className="footer-giant" aria-hidden="true">Nagendra <em>AS.</em></div>
        <div className="footer-inner footer-inner--bottom">
          <a href={`mailto:${s.email}`} className="footer-email">{s.email}</a>
          <span className="footer-copy label">Mysuru, India</span>
        </div>
      </footer>

      {/* Scroll Timeline */}
      <div className="scroll-timeline" id="scrollTimeline" ref={timelineRef}>
        <div className="st-track"></div>
        <div className="st-anchors">
          <a href="#section-about" onClick={(e) => handleNavClick(e, '#section-about')} className="st-anchor" style={{ top: '0px' }} aria-label="Scroll to About"></a>
          <a href="#section-work" onClick={(e) => handleNavClick(e, '#section-work')} className="st-anchor" style={{ top: '60px' }} aria-label="Scroll to Work"></a>
          <a href="#section-skills" onClick={(e) => handleNavClick(e, '#section-skills')} className="st-anchor" style={{ top: '120px' }} aria-label="Scroll to Skills"></a>
          <a href="#section-contact" onClick={(e) => handleNavClick(e, '#section-contact')} className="st-anchor" style={{ top: '180px' }} aria-label="Scroll to Contact"></a>
        </div>
        <div className="st-indicator-group" ref={stIndicatorGroupRef}>
          <span className="st-label" ref={stLabelRef}>About</span>
          <div className="st-indicator-bar"></div>
        </div>
      </div>

      {/* Floating Project Hover Preview */}
      <div className="cyber-hover-preview" id="cyberHoverPreview" ref={previewRef}>
        <div className="cyber-preview-card" id="cyberPreviewCard">
          <div className="cyber-preview-meta font-mono">
            <span className="cyber-preview-date" id="cyberPreviewDate" ref={previewDateRef}>01 // 2025</span>
            <span className="cyber-preview-label">PREVIEW</span>
          </div>
          <div className="cyber-preview-image-wrap">
            <img id="cyberPreviewImage" ref={previewImgRef} src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Project Preview" />
          </div>
        </div>
      </div>
    </>
  )
}

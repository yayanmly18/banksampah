import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import ecoMascot from './assets/eco-mascot.png'
import ecoHeroCharacter from './assets/eco-hero-character.png'
import { karawangDistricts, karawangMapBounds } from './data/karawangDistricts'

gsap.registerPlugin(useGSAP, ScrollTrigger)

type IconName = 'home' | 'wallet' | 'chart' | 'users' | 'database' | 'atm' | 'settings' | 'history' | 'leaf' | 'bell' | 'search' | 'arrow' | 'download' | 'plus' | 'map' | 'filter' | 'menu' | 'close' | 'logout' | 'user'

const paths: Record<IconName, React.ReactNode> = {
  home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
  wallet: <><path d="M4 6h15a2 2 0 0 1 2 2v10H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13"/><path d="M16 11h5v4h-5a2 2 0 0 1 0-4Z"/></>,
  chart: <><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M3 20c0-4 2-7 6-7s6 3 6 7M16 4c3 0 4 2 4 4s-1 3-3 3M18 14c2 1 3 3 3 6"/></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 2 4 3 8 3s8-1 8-3V5M4 11v6c0 2 4 3 8 3s8-1 8-3v-6"/></>,
  atm: <><rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 6h8v5H8zM8 16h8M9 19h6"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a2 2 0 0 0 .4 2.2l.1.1-2.6 2.6-.1-.1a2 2 0 0 0-2.2-.4 2 2 0 0 0-1.2 1.8V21h-3.6v-.2A2 2 0 0 0 9 19a2 2 0 0 0-2.2.4l-.1.1-2.6-2.6.1-.1A2 2 0 0 0 4.6 15 2 2 0 0 0 3 13.8H3v-3.6h.2A2 2 0 0 0 4.6 9a2 2 0 0 0-.4-2.2l-.1-.1 2.6-2.6.1.1A2 2 0 0 0 9 4.6 2 2 0 0 0 10.2 3V3h3.6v.2A2 2 0 0 0 15 4.6a2 2 0 0 0 2.2-.4l.1-.1 2.6 2.6-.1.1a2 2 0 0 0-.4 2.2 2 2 0 0 0 1.8 1.2h.2v3.6h-.2A2 2 0 0 0 19.4 15Z"/></>,
  history: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/></>,
  leaf: <><path d="M20 4C11 4 5 8 5 15c0 3 2 5 5 5 7 0 10-8 10-16Z"/><path d="M4 21c3-6 7-9 12-12"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
  download: <><path d="M12 3v12m-4-4 4 4 4-4M4 20h16"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/></>,
  filter: <path d="M3 5h18l-7 8v6l-4 2v-8Z"/>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/></>,
}

function Icon({ name, size = 20 }: { name: IconName, size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>
}

const publicAsset=(name:string)=>`${import.meta.env.BASE_URL}${name.replace(/^\/+/, '')}`

function Logo({ light = false, compact = false }: { light?: boolean, compact?: boolean }) {
  return <div className={`logo ${light ? 'logo-light' : ''}`}>
    <img className="logo-emblem" src={publicAsset('karawang-emblem.png')} alt="" aria-hidden="true" />
    {!compact && <span><b>BANK SAMPAH</b><small>ECO KARAWANG</small></span>}
  </div>
}

const format = new Intl.NumberFormat('id-ID')

function CountUp({ value, decimals = 0, suffix = '' }: { value: number, decimals?: number, suffix?: string }) {
  const initialValue = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)

  return <span className="count-up" data-count-target={value} data-count-decimals={decimals} data-count-suffix={suffix}>
    {initialValue}{suffix}
  </span>
}

function Sparkline({ purple = false }: { purple?: boolean }) {
  return <svg className="spark" viewBox="0 0 170 52" preserveAspectRatio="none">
    <defs><linearGradient id={purple ? 'p' : 'g'} x1="0" y1="0" x2="0" y2="1"><stop stopColor={purple ? '#7565F5' : '#16A36A'} stopOpacity=".28"/><stop offset="1" stopColor={purple ? '#7565F5' : '#16A36A'} stopOpacity="0"/></linearGradient></defs>
    <path d="M0 43 C18 40 23 25 39 31 S61 39 72 23 S95 32 109 17 S133 25 170 5 V52 H0Z" fill={`url(#${purple ? 'p' : 'g'})`}/>
    <path d="M0 43 C18 40 23 25 39 31 S61 39 72 23 S95 32 109 17 S133 25 170 5" fill="none" stroke={purple ? '#7565F5' : '#16A36A'} strokeWidth="2.5"/>
  </svg>
}

function Landing({ onEnter, onLogin }: { onEnter: () => void, onLogin: () => void }) {
  const landingRef = useRef<HTMLDivElement>(null)
  const [islandOpen, setIslandOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('beranda')

  useEffect(()=>{
    const sectionIds=['beranda','layanan','data','analisis','tentang']
    let frame=0
    const updateActiveSection=()=>{
      frame=0
      const marker=window.scrollY+Math.min(window.innerHeight*.38,260)
      let next='beranda'
      sectionIds.forEach(id=>{
        const target=document.getElementById(id)
        if(target&&target.getBoundingClientRect().top+window.scrollY<=marker)next=id
      })
      if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)next='tentang'
      setActiveNav(current=>current===next?current:next)
    }
    const onScroll=()=>{if(!frame)frame=window.requestAnimationFrame(updateActiveSection)}
    updateActiveSection()
    window.addEventListener('scroll',onScroll,{passive:true})
    window.addEventListener('resize',onScroll)
    return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(frame)window.cancelAnimationFrame(frame)}
  },[])

  useGSAP((_, contextSafe) => {
    const root = landingRef.current
    if (!root) return

    const media = gsap.matchMedia()
    media.add({
      reduceMotion: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 781px)',
    }, ({ conditions }) => {
      const navbar = root.querySelector<HTMLElement>('.nav')
      if (navbar) {
        ScrollTrigger.create({
          start: 72,
          end: () => ScrollTrigger.maxScroll(window) + 1,
          toggleClass: { targets: navbar, className: 'nav-island' },
          invalidateOnRefresh: true,
          onLeaveBack: contextSafe(() => setIslandOpen(false)),
        })
      }

      if (conditions?.reduceMotion) return

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro
        .from('.hero-copy .eyebrow', { autoAlpha: 0, y: 16, duration: .45 })
        .from('.hero-copy h1', { autoAlpha: 0, y: 24, duration: .65 }, '-=.22')
        .from('.hero-copy h1 .type-char', { autoAlpha: 0, y: 8, stagger: .055, duration: .08, ease: 'none' }, '-=.08')
        .from('.hero-copy>p', { autoAlpha: 0, y: 18, duration: .5 }, '-=.34')
        .from('.hero-actions>*', { autoAlpha: 0, y: 14, stagger: .1, duration: .4 }, '-=.22')
        .from('.trust', { autoAlpha: 0, y: 10, duration: .4 }, '-=.16')
        .from('.hero-visual>img', { autoAlpha: 0, scale: .94, y: 18, duration: .8 }, '-=.7')
        .from('.hero-visual .float-card', { autoAlpha: 0, y: 18, stagger: .12, duration: .45 }, '-=.5')
        .from('.hero-visual .scan-label', { autoAlpha: 0, scale: .9, duration: .3 }, '-=.2')

      const revealGroups = [
        { targets: '.public-stat', trigger: '.public-stats' },
        { targets: '.feature-section .section-head > *', trigger: '.feature-section' },
        { targets: '.feature-card', trigger: '.feature-grid' },
        { targets: '.process-section .section-head > *', trigger: '.process-section' },
        { targets: '.data-preview .preview-copy, .data-preview .preview-dashboard', trigger: '.data-preview' },
        { targets: '.cta > *', trigger: '.cta' },
        { targets: '.footer-promo', trigger: '.footer-promo' },
        { targets: '.footer-main > *', trigger: '.footer-main' },
      ]

      revealGroups.forEach(({ targets: selector, trigger: triggerSelector }) => {
        const targets = gsap.utils.toArray<HTMLElement>(selector, root)
        const trigger = root.querySelector(triggerSelector)
        if (!targets.length || !trigger) return

        gsap.from(targets, {
          autoAlpha: 0,
          y: triggerSelector === '.public-stats' ? 0 : 24,
          duration: .65,
          stagger: triggerSelector === '.public-stats' ? 0 : .1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger,
            start: 'top 88%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true,
          },
        })
      })

      const processLine = root.querySelector<HTMLElement>('.process-line')
      const processSteps = processLine ? gsap.utils.toArray<HTMLElement>('.process-step', processLine) : []
      const processTrack = processLine?.querySelector<HTMLElement>('.process-track')
      if (processLine && processSteps.length) {
        const sequence = gsap.timeline({
          scrollTrigger: {
            trigger: processLine,
            start: 'top 82%',
            toggleActions: 'play reverse play reverse',
            invalidateOnRefresh: true,
          },
        })
        if (processTrack) {
          sequence.fromTo(processTrack, { scaleX: 0 }, { scaleX: 1, duration: 1.9, ease: 'power2.out' }, 0)
        }
        sequence.fromTo(processSteps,
          { autoAlpha: 0, y: 20, rotationY: -72, scale: .88, transformPerspective: 900, transformOrigin: 'left center' },
          { autoAlpha: 1, y: 0, rotationY: 0, scale: 1, duration: .62, stagger: .32, ease: 'back.out(1.35)' },
          0,
        )
        sequence.fromTo('.process-step .step-icon',
          { scale: .55, rotation: -24 },
          { scale: 1, rotation: 0, duration: .55, stagger: .32, ease: 'back.out(2)' },
          .18,
        )
      }

      const typingTitles = gsap.utils.toArray<HTMLElement>(
        '.feature-section .section-head h2, .process-section .section-head h2, .data-preview .preview-copy h2, .cta h2, .footer-promo h2',
        root,
      )
      typingTitles.forEach((heading) => {
        if (!heading.querySelector('.type-char')) {
          const accessibleLabel = heading.textContent?.replace(/\s+/g, ' ').trim() ?? ''
          if (!heading.hasAttribute('aria-label')) heading.setAttribute('aria-label', accessibleLabel)
          const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT)
          const textNodes: Text[] = []
          while (walker.nextNode()) textNodes.push(walker.currentNode as Text)
          textNodes.forEach((textNode) => {
            const fragment = document.createDocumentFragment()
            Array.from(textNode.textContent ?? '').forEach((char) => {
              const character = document.createElement('span')
              character.className = 'type-char'
              character.textContent = char === ' ' ? '\u00a0' : char
              fragment.append(character)
            })
            textNode.replaceWith(fragment)
          })
        }

        const characters = heading.querySelectorAll<HTMLElement>('.type-char')
        if (!characters.length) return
        gsap.fromTo(characters,
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: .07,
            stagger: .045,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              toggleActions: 'restart none restart none',
              invalidateOnRefresh: true,
            },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-count-target]', root).forEach((element) => {
        const targetValue = Number(element.dataset.countTarget)
        const decimals = Number(element.dataset.countDecimals ?? 0)
        const suffix = element.dataset.countSuffix ?? ''
        if (!Number.isFinite(targetValue)) return

        const counter = { value: 0 }
        const formatter = new Intl.NumberFormat('id-ID', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })

        const countTween = gsap.to(counter, {
          value: targetValue,
          duration: 1.25,
          ease: 'power2.out',
          paused: true,
          onUpdate: () => {
            const rounded = gsap.utils.snap(10 ** -decimals, counter.value)
            element.textContent = `${formatter.format(rounded)}${suffix}`
          },
        })
        gsap.timeline({
          scrollTrigger: {
            trigger: element.closest('.public-stat, .preview-dashboard') ?? element,
            start: 'top 90%',
            toggleActions: 'play none none reset',
            invalidateOnRefresh: true,
          },
          onComplete: () => gsap.set(element, { clearProps: 'transform,transformPerspective' }),
        })
          .set(element, { transformPerspective: 600, transformOrigin: '50% 50%' })
          .to(element, { rotationX: 720, scale: 1.1, duration: 1.8, ease: 'power1.inOut' })
          .to(element, { rotationX: 0, scale: 1, duration: .45, ease: 'back.out(1.7)' }, '-=.12')
          .add(countTween)
      })

      if (conditions?.desktop) {
        gsap.to('.hero-visual>img', {
          y: -7, duration: 2.8, ease: 'sine.inOut', repeat: -1, yoyo: true,
        })
        gsap.to('.hero-visual .float-card', {
          y: -5, duration: 2.2, stagger: { each: .24, from: 'start' },
          ease: 'sine.inOut', repeat: -1, yoyo: true, delay: .7,
        })

        gsap.to('.hero-copy', {
          y: -46,
          autoAlpha: .35,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
        })
        gsap.to('.hero-visual', {
          y: 54,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
        })
      }

      const hoverTargets = gsap.utils.toArray<HTMLElement>(
        '.hero-actions button, .nav .text-btn, .nav .pill-btn, .feature-card, .feature-card button, .preview-copy button, .cta button, .footer-promo-action button, .footer-links a, .public-stat, .process-step, .preview-dashboard, .footer-stamp',
        root,
      )
      const removeHoverListeners: Array<() => void> = []

      hoverTargets.forEach((target) => {
        const icon = target.matches('button')
          ? target.querySelector<Element>('svg')
          : target.matches('.feature-card, .public-stat')
            ? target.querySelector<Element>('.icon-tile svg, .stat-symbol svg')
            : target.matches('.process-step')
              ? target.querySelector<Element>('.step-icon')
              : target.matches('.preview-dashboard')
                ? target.querySelector<Element>('.mock-top i')
                : target.matches('.footer-stamp')
                  ? target.querySelector<Element>('svg')
                  : null
        const title = target.matches('.feature-card') ? target.querySelector<HTMLElement>('h3') : null
        const label = target.matches('.footer-links a, .nav .text-btn') ? target : null
        const onEnter = contextSafe(() => {
          if (icon) gsap.to(icon, {
            x: target.matches('button') ? 4 : 0,
            y: target.matches('.preview-dashboard') ? -3 : 0,
            scale: target.matches('button') ? 1 : 1.08,
            rotation: target.matches('.process-step') ? 5 : target.matches('.footer-stamp') ? 13 : 4,
            duration: .26,
            ease: 'back.out(1.6)',
            overwrite: 'auto',
          })
          if (title) gsap.to(title, { x: 4, duration: .26, ease: 'power2.out', overwrite: 'auto' })
          if (label) gsap.to(label, { y: -2, duration: .22, ease: 'power2.out', overwrite: 'auto' })
        })
        const onLeave = contextSafe(() => {
          if (icon) gsap.to(icon, {
            x: 0,
            y: 0,
            scale: 1,
            rotation: target.matches('.footer-stamp') ? 8 : 0,
            duration: .32,
            ease: 'power2.out',
            overwrite: 'auto',
          })
          if (title) gsap.to(title, { x: 0, duration: .3, ease: 'power2.out', overwrite: 'auto' })
          if (label) gsap.to(label, { y: 0, duration: .28, ease: 'power2.out', overwrite: 'auto' })
        })

        target.addEventListener('pointerenter', onEnter)
        target.addEventListener('pointerleave', onLeave)
        target.addEventListener('focusin', onEnter)
        target.addEventListener('focusout', onLeave)
        removeHoverListeners.push(() => {
          target.removeEventListener('pointerenter', onEnter)
          target.removeEventListener('pointerleave', onLeave)
          target.removeEventListener('focusin', onEnter)
          target.removeEventListener('focusout', onLeave)
        })
      })

      const textTargets = gsap.utils.toArray<HTMLElement>(
        '.hero h1, .section-head h2, .preview-copy h2, .cta h2, .footer-promo h2',
        root,
      )
      textTargets.forEach((target) => {
        const accent = target.querySelector<HTMLElement>('em') ?? target
        const onEnter = contextSafe(() => gsap.to(accent, {
          y: -3, skewX: -1, duration: .24, ease: 'power2.out', overwrite: 'auto',
        }))
        const onLeave = contextSafe(() => gsap.to(accent, {
          y: 0, skewX: 0, duration: .3, ease: 'power2.out', overwrite: 'auto',
        }))
        target.addEventListener('pointerenter', onEnter)
        target.addEventListener('pointerleave', onLeave)
        removeHoverListeners.push(() => {
          target.removeEventListener('pointerenter', onEnter)
          target.removeEventListener('pointerleave', onLeave)
        })
      })

      let refreshFrame: number | null = null
      let isActive = true
      const refreshTriggers = () => {
        if (!isActive) return
        if (refreshFrame !== null) cancelAnimationFrame(refreshFrame)
        refreshFrame = requestAnimationFrame(() => {
          refreshFrame = null
          if (isActive && root.isConnected) ScrollTrigger.refresh()
        })
      }
      const pendingImages = Array.from(root.querySelectorAll('img')).filter((image) => !image.complete)
      pendingImages.forEach((image) => {
        image.addEventListener('load', refreshTriggers)
        image.addEventListener('error', refreshTriggers)
      })
      window.addEventListener('load', refreshTriggers)
      document.fonts?.ready.then(refreshTriggers)
      refreshTriggers()

      return () => {
        isActive = false
        if (refreshFrame !== null) cancelAnimationFrame(refreshFrame)
        window.removeEventListener('load', refreshTriggers)
        pendingImages.forEach((image) => {
          image.removeEventListener('load', refreshTriggers)
          image.removeEventListener('error', refreshTriggers)
        })
        removeHoverListeners.forEach((remove) => remove())
      }
    }, root)

    return () => media.revert()
  }, { scope: landingRef })

  return <div className="landing" ref={landingRef}>
    <header className={`nav ${islandOpen ? 'island-open' : ''}`}>
      <div className="nav-brand"><Logo light /></div>
      <button className="island-logo" type="button" aria-label={islandOpen?'Tutup navigasi':'Buka navigasi'} aria-expanded={islandOpen} aria-controls="landing-links" onClick={()=>setIslandOpen((open)=>!open)}><Logo light compact/></button>
      <nav id="landing-links" aria-label="Navigasi utama">
        {[['beranda','Beranda'],['layanan','Layanan'],['data','Data Lingkungan'],['analisis','Analisis'],['tentang','Tentang']].map(([id,label])=><a key={id} href={`#${id}`} className={activeNav===id?'active':''} aria-current={activeNav===id?'location':undefined} onClick={()=>{setActiveNav(id);setIslandOpen(false)}}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="text-btn" onClick={onLogin}>Masuk</button>
        <button className="pill-btn" onClick={onLogin}>Daftar <Icon name="arrow" size={16}/></button>
        <button className="island-toggle" type="button" aria-label={islandOpen?'Tutup menu':'Buka menu'} aria-expanded={islandOpen} aria-controls="landing-links" onClick={()=>setIslandOpen((open)=>!open)}><Icon name={islandOpen?'close':'menu'} size={18}/></button>
      </div>
    </header>

    <main>
      <section className="hero" id="beranda">
        <div className="hero-glow one"></div><div className="hero-glow two"></div>
        <div className="hero-copy">
          <div className="eyebrow"><span></span> Ekosistem lingkungan terpadu</div>
          <h1 aria-label="Kelola Sampah, Lestarikan Karawang.">
            <span aria-hidden="true">{'Kelola Sampah,'.split('').map((char, index) => <span className="type-char" key={`first-${index}`}>{char === ' ' ? '\u00a0' : char}</span>)}</span>
            <br/>
            <span aria-hidden="true">{'Lestarikan'.split('').map((char, index) => <span className="type-char" key={`second-${index}`}>{char}</span>)}</span>
            <br/>
            <em aria-hidden="true">{'Karawang.'.split('').map((char, index) => <span className="type-char" key={`third-${index}`}>{char}</span>)}</em>
          </h1>
          <p>Ekosistem digital untuk pengelolaan sampah cerdas, transparansi data lingkungan, dan inovasi berkelanjutan.</p>
          <div className="hero-actions"><button className="primary-btn" onClick={onLogin}>Mulai Sekarang <Icon name="arrow" size={18}/></button><button className="glass-btn" onClick={onEnter}><Icon name="chart" size={18}/> Jelajahi Dashboard</button></div>
          <div className="trust"><span className="avatar-stack"><i>YK</i><i>NS</i><i>AR</i></span><span><b>1.240+ warga</b><small>ikut bergerak bersama</small></span></div>
        </div>
        <div className="hero-visual">
          <div className="orbit"></div>
          <img src={ecoHeroCharacter} alt="Relawan eco-tech perempuan bergaya kartun, memegang pemindai daur ulang dan memberi acungan jempol"/>
          <div className="float-card fc-one"><span className="icon-tile green"><Icon name="atm"/></span><div><b>Setor Sampah</b><small>Terhubung ATM IoT</small></div><span className="live-dot"></span></div>
          <div className="float-card fc-two"><span className="icon-tile blue"><Icon name="database"/></span><div><b>Data Lingkungan</b><small>Terbuka & transparan</small></div></div>
          <div className="float-card fc-three"><span className="icon-tile purple"><Icon name="chart"/></span><div><b>Analisis & Prediksi</b><small>Ditenagai machine learning</small></div></div>
          <div className="scan-label"><span></span> ECO ATM · ONLINE</div>
        </div>
      </section>

      <section className="public-stats">
        {[['1.240','Nasabah terdaftar'],['8.492','Total setoran'],['1,16 tCO₂e','Estimasi emisi tereduksi']].map((s,i)=><div className="public-stat" key={s[1]}><span className={`stat-symbol s${i}`}><Icon name={i===0?'users':i===1?'history':'chart'} size={21}/></span><div><small>{s[1]}</small><b>{s[0]}</b></div></div>)}
      </section>

      <section className="section feature-section" id="layanan">
        <div className="section-head"><div><span className="section-kicker">SATU PLATFORM, TIGA KEKUATAN</span><h2 aria-label="Teknologi yang mengubah cara kita menjaga lingkungan."><span aria-hidden="true">{'Teknologi yang mengubah'.split('').map((char, index) => <span className="type-char" key={`feature-first-${index}`}>{char === ' ' ? '\u00a0' : char}</span>)}</span><br/><span aria-hidden="true">{'cara kita menjaga lingkungan.'.split('').map((char, index) => <span className="type-char" key={`feature-second-${index}`}>{char === ' ' ? '\u00a0' : char}</span>)}</span></h2></div><p>Dari sampah rumah tangga hingga wawasan lingkungan berskala kabupaten, semua saling terhubung.</p></div>
        <div className="feature-grid">
          <FeatureCard num="01" icon="atm" title="Smart Waste Bank" text="Pengelolaan bank sampah digital terintegrasi dengan mesin ATM sampah berbasis IoT." accent="green"/>
          <FeatureCard num="02" icon="database" title="Environmental Open Data" text="Akses transparan ke dataset lingkungan Karawang yang mudah dieksplorasi dan digunakan." accent="blue"/>
          <FeatureCard num="03" icon="chart" title="Environmental Intelligence" text="Analisis dampak, estimasi lingkungan, dan prediksi berbasis machine learning." accent="purple"/>
        </div>
      </section>

      <section className="section process-section">
        <div className="section-head centered"><div><span className="section-kicker">MUDAH DIMULAI</span><h2>Lima langkah untuk dampak nyata.</h2></div></div>
        <div className="process-line"><span className="process-track" aria-hidden="true"/>{[['users','Registrasi','Buat akun nasabah'],['atm','Setor Sampah','Datang ke ECO ATM'],['database','Deteksi Otomatis','Sensor mengenali sampah'],['wallet','Transaksi Tercatat','Saldo masuk otomatis'],['leaf','Dampak Lingkungan','Pantau kontribusimu']].map(([icon,title,description],i)=><div className="process-step" key={title}><div className="process-step-top"><span className="step-number">{String(i+1).padStart(2,'0')}</span><span className="step-icon"><Icon name={icon as IconName} size={22}/></span></div><b>{title}</b><small>{description}</small><span className="step-arrow" aria-hidden="true">↗</span></div>)}</div>
      </section>

      <section className="section data-preview" id="data">
        <div className="preview-copy"><span className="section-kicker">LINGKUNGAN DALAM DATA</span><h2>Lihat perubahan.<br/>Ukur dampaknya.</h2><p>Visualisasi data lingkungan Karawang yang terbuka, terukur, dan mudah dipahami oleh siapa pun.</p><button className="dark-btn" onClick={onEnter}>Buka data lingkungan <Icon name="arrow" size={17}/></button></div>
        <div className="preview-dashboard" id="analisis">
          <div className="mock-top"><span>Ringkasan Lingkungan</span><i>Jan - Jun 2025</i></div>
          <div className="mock-kpis"><div><small>Sampah Terkelola</small><b>2.840 <i>kg</i></b><em>↑ 12,4%</em></div><div><small>Reduksi Emisi</small><b>1,16 <i>tCO₂e</i></b><em>Estimasi</em></div><div><small>ATM Aktif</small><b>18 <i>/ 21</i></b><em>85,7%</em></div></div>
          <div className="mock-chart"><div className="chart-title"><b>Tren Pengumpulan Sampah</b><span><i></i> Aktual <i></i> Target</span></div><Chart/></div>
          <div className="mock-bottom"><div className="donut"><div><b>68%</b><small>Didaur ulang</small></div></div><div className="mini-map"><Icon name="map" size={50}/><span className="pin p1"></span><span className="pin p2"></span><span className="pin p3"></span><b>12 Kecamatan</b></div></div>
        </div>
      </section>

      <section className="cta"><div><span className="section-kicker">BERGERAK BERSAMA</span><h2>Mulai perubahan dari sampah<br/>yang kita kelola.</h2></div><button className="light-btn" onClick={onLogin}>Buat akun gratis <Icon name="arrow" size={18}/></button></section>
    </main>
    <footer className="site-footer" id="tentang">
      <section className="footer-promo" aria-label="Ajakan bergabung">
        <div className="footer-promo-copy"><h2>Sampahmu punya<br/><em>cerita baru.</em></h2><p>Mulai pilah, setor, dan lihat dampak baiknya tumbuh bersama.</p></div>
        <img className="footer-mascot" src={publicAsset('eco-footer-mascot.png')} alt="" aria-hidden="true" />
        <div className="footer-promo-action"><button onClick={onLogin}>Gabung sekarang <Icon name="arrow" size={18}/></button></div>
        <span className="footer-spark" aria-hidden="true"><Icon name="plus" size={48}/></span>
      </section>
      <div className="footer-main">
        <div className="footer-brand"><Logo light/><p>Teknologi untuk Karawang yang lebih hijau, cerdas, dan berkelanjutan.</p><span className="footer-note"><Icon name="leaf" size={16}/> Dampak lokal, masa depan lebih baik.</span></div>
        <nav className="footer-links" aria-label="Navigasi footer">
          <div><b>Jelajahi</b><a href="#beranda" className={activeNav==='beranda'?'active':''} onClick={()=>setActiveNav('beranda')}>Beranda</a><a href="#layanan" className={activeNav==='layanan'?'active':''} onClick={()=>setActiveNav('layanan')}>Layanan</a><a href="#data" className={activeNav==='data'?'active':''} onClick={()=>setActiveNav('data')}>Data lingkungan</a></div>
          <div><b>Mulai</b><button onClick={onEnter}>Jelajahi dashboard</button><button onClick={onLogin}>Masuk atau daftar</button><a href="#tentang" className={activeNav==='tentang'?'active':''} onClick={()=>setActiveNav('tentang')}>Tentang platform</a></div>
        </nav>
      </div>
      <div className="footer-bottom"><small>© 2025 Bank Sampah Eco Karawang</small><span>Dibangun untuk warga dan lingkungan Karawang</span><a href="#beranda" onClick={()=>setActiveNav('beranda')}>Kembali ke atas ↑</a></div>
    </footer>
  </div>
}

function FeatureCard({ num, icon, title, text, accent }: { num:string, icon:IconName, title:string, text:string, accent:string }) {
  return <article className={`feature-card ${accent}`}><div className="feature-top"><span className={`icon-tile ${accent}`}><Icon name={icon} size={25}/></span><small>{num}</small></div><h3>{title}</h3><p>{text}</p><button>Pelajari lebih lanjut <Icon name="arrow" size={16}/></button><div className="feature-art"><span></span><span></span><span></span></div></article>
}

function Chart({ purple = false }: { purple?: boolean }) {
  const color=purple?'#7565F5':'#16A36A'
  return <svg viewBox="0 0 600 160" className="line-chart" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor={color} stopOpacity=".26"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient></defs><path className="gridline" d="M0 30H600M0 75H600M0 120H600"/><path className="line-chart-area" d="M0 135 C60 120 75 128 120 98 S205 114 245 73 S330 94 370 57 S450 72 490 38 S550 45 600 15 V160H0Z" fill="url(#area)"/><path className="line-chart-primary" d="M0 135 C60 120 75 128 120 98 S205 114 245 73 S330 94 370 57 S450 72 490 38 S550 45 600 15" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"/><g className="chart-points" fill={color} stroke="#fff" strokeWidth="3"><circle className="chart-point" cx="0" cy="135" r="5"/><circle className="chart-point" cx="120" cy="98" r="5"/><circle className="chart-point" cx="245" cy="73" r="5"/><circle className="chart-point" cx="370" cy="57" r="5"/><circle className="chart-point" cx="490" cy="38" r="5"/><circle className="chart-point" cx="600" cy="15" r="5"/></g><path d="M0 115 C80 108 120 100 180 85 S300 70 360 58 S480 45 600 30" fill="none" stroke="#9BA9A5" strokeWidth="2" strokeDasharray="6 7"/></svg>
}

const adminNav = [
  ['Dashboard','home'],['Manajemen Nasabah','users'],['Jenis & Tarif Sampah','leaf'],['Transaksi Setoran','history'],['Penarikan Dana','wallet'],['Perangkat ATM IoT','atm'],['Lokasi ATM','map'],['Environmental Open Data','database'],['Analytics & Prediction','chart'],['Laporan','download'],['Pengaturan','settings']
] as [string,IconName][]
const customerNav = [
  ['Beranda','home'],['Setoran Sampah','atm'],['Riwayat Transaksi','history'],['Tabungan & Penarikan','wallet'],['Kontribusi Lingkungan','leaf'],['Profil','user']
] as [string,IconName][]
const intelligenceNav = [
  ['Overview Intelligence','home'],['Analisis Lingkungan','chart'],['Prediksi ML','database'],['Estimasi Emisi','leaf'],['Simulasi Skenario','settings'],['Open Data','download']
] as [string,IconName][]

type WorkspaceRole = 'admin' | 'customer' | 'intelligence'

function DashboardSkeleton({role}:{role:WorkspaceRole}){
 const isAdmin=role==='admin'
 const metrics=Array.from({length:isAdmin?5:4},(_,i)=>i)
 return <div className={`dashboard-skeleton skeleton-${role}`} role="status" aria-label="Memuat dashboard">
  <div className="skeleton-page-head"><div><i className="shimmer-block sk-kicker"/><i className="shimmer-block sk-title"/><i className="shimmer-block sk-description"/></div><div className="skeleton-actions"><i className="shimmer-block"/><i className="shimmer-block"/></div></div>
  <div className="skeleton-kpis">{metrics.map(i=><div className="skeleton-card skeleton-kpi" key={i}><i className="shimmer-block sk-icon"/><i className="shimmer-block sk-label"/><i className="shimmer-block sk-value"/><i className="shimmer-block sk-caption"/></div>)}</div>
  {role==='customer'&&<div className="skeleton-quick-actions">{[0,1,2].map(i=><div className="skeleton-card skeleton-quick" key={i}><i className="shimmer-block sk-icon"/><i className="shimmer-block sk-quick-title"/><i className="shimmer-block sk-caption"/></div>)}</div>}
  <div className="skeleton-panels"><div className="skeleton-card skeleton-chart"><i className="shimmer-block sk-panel-title"/><i className="shimmer-block sk-panel-subtitle"/><i className="shimmer-block sk-chart-area"/></div><div className="skeleton-card skeleton-summary"><i className="shimmer-block sk-panel-title"/><i className="shimmer-block sk-summary-ring"/><i className="shimmer-block sk-summary-line"/><i className="shimmer-block sk-summary-line short"/></div></div>
  <div className="skeleton-card skeleton-activity"><i className="shimmer-block sk-panel-title"/>{[0,1,2].map(i=><i className="shimmer-block sk-table-row" key={i}/>)}</div>
 </div>
}

function MenuSkeleton({page}:{page:string}){
 const gridPages=['Jenis & Tarif Sampah','Laporan','Environmental Open Data','Lokasi ATM'].includes(page)
 const settingsPage=['Profil Nasabah','Pengaturan Sistem','Pengaturan'].includes(page)
 return <div className={`menu-skeleton${gridPages?' menu-skeleton-grid':''}${settingsPage?' menu-skeleton-settings':''}`} role="status" aria-label={`Memuat ${page}`}>
  <div className="skeleton-page-head"><div><i className="shimmer-block sk-kicker"/><i className="shimmer-block sk-title"/><i className="shimmer-block sk-description"/></div><div className="skeleton-actions"><i className="shimmer-block"/><i className="shimmer-block"/></div></div>
  {!settingsPage&&<div className="menu-skeleton-metrics">{[0,1,2,3].map(i=><div className="skeleton-card" key={i}><i className="shimmer-block sk-label"/><i className="shimmer-block sk-value"/><i className="shimmer-block sk-caption"/></div>)}</div>}
  <div className="menu-skeleton-content"><div className="skeleton-card menu-skeleton-main"><div className="menu-skeleton-toolbar"><i className="shimmer-block"/><i className="shimmer-block"/><i className="shimmer-block"/></div>{gridPages?<div className="menu-skeleton-cards">{[0,1,2,3].map(i=><div className="skeleton-card" key={i}><i className="shimmer-block sk-icon"/><i className="shimmer-block sk-panel-title"/><i className="shimmer-block sk-description"/><i className="shimmer-block sk-caption"/></div>)}</div>:<div className="menu-skeleton-rows">{[0,1,2,3,4].map(i=><i className="shimmer-block" key={i}/>)}</div>}</div><div className="skeleton-card menu-skeleton-aside"><i className="shimmer-block sk-panel-title"/><i className="shimmer-block sk-summary-ring"/><i className="shimmer-block sk-summary-line"/><i className="shimmer-block sk-summary-line short"/></div></div>
 </div>
}

function Workspace({ initialRole='admin', onHome }: { initialRole?:WorkspaceRole, onHome:()=>void }) {
  const workspaceRef = useRef<HTMLDivElement>(null)
  const [role,setRole] = useState(initialRole)
  const nav = role==='admin'?adminNav:role==='customer'?customerNav:intelligenceNav
  const [page,setPage] = useState(nav[0][0])
  const [isPageLoading,setIsPageLoading] = useState(true)
  const [mobile,setMobile] = useState(false)
  const [collapsed,setCollapsed] = useState(false)
  const [searchText,setSearchText] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  const [notificationsOpen,setNotificationsOpen] = useState(false)
  const [hasUnread,setHasUnread] = useState(true)
  const notificationsRef = useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const timeout=window.setTimeout(()=>setIsPageLoading(false),['Dashboard','Beranda','Overview Intelligence'].includes(page)?700:430)
    return ()=>window.clearTimeout(timeout)
  },[page,role])

  const navigatePage=(nextPage:string)=>{
    if(nextPage===page)return
    setIsPageLoading(true)
    setPage(nextPage)
  }

  useEffect(()=>{
    const focusSearch=(event:KeyboardEvent)=>{
      if(event.key.toLowerCase()==='k'&&(event.ctrlKey||event.metaKey)){
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    document.addEventListener('keydown',focusSearch)
    return ()=>document.removeEventListener('keydown',focusSearch)
  },[])

  useEffect(()=>{
    if(!notificationsOpen)return
    const onPointerDown=(event:PointerEvent)=>{
      if(!notificationsRef.current?.contains(event.target as Node))setNotificationsOpen(false)
    }
    const onKeyDown=(event:KeyboardEvent)=>{
      if(event.key==='Escape')setNotificationsOpen(false)
    }
    document.addEventListener('pointerdown',onPointerDown)
    document.addEventListener('keydown',onKeyDown)
    return ()=>{
      document.removeEventListener('pointerdown',onPointerDown)
      document.removeEventListener('keydown',onKeyDown)
    }
  },[notificationsOpen])

  const topNotifications: [IconName,string,string,string][] = role==='customer'
    ? [['leaf','Setoran berhasil','Saldo bertambah · 24 Jun, 09:42','green'],['wallet','Saldo diperbarui','Rp 24.000 masuk ke tabungan','purple'],['history','Penarikan selesai','20 Jun 2025 · Rp 100.000','blue']]
    : role==='admin'
      ? [['atm','ECO-ATM 014 offline','Telukjambe · 12 menit lalu','red'],['wallet','8 penarikan menunggu','Perlu persetujuan','orange'],['database','Sinkronisasi sensor selesai','21 perangkat diperbarui','blue']]
      : [['chart','Prediksi terbaru tersedia','Model diperbarui · 09:42','purple'],['database','Dataset baru ditambahkan','Kualitas udara Karawang','blue'],['leaf','Estimasi emisi diperbarui','Periode Juni 2025','green']]

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const root = workspaceRef.current
      if (!root) return
      gsap.from('.page-wrap > *', {
        autoAlpha: 0,
        y: 14,
        duration: .42,
        stagger: .055,
        ease: 'power2.out',
        clearProps: 'transform',
      })
      gsap.utils.toArray<SVGPathElement>('.page-wrap .line-chart-primary, .page-wrap .spark path:last-child', root).forEach((path, index) => {
        const length = path.getTotalLength()
        gsap.fromTo(path,
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDashoffset: 0, duration: .95, delay: index * .08, ease: 'power2.out', clearProps: 'strokeDasharray,strokeDashoffset' },
        )
      })
      gsap.fromTo('.page-wrap .line-chart-area',
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: .6, ease: 'power1.out', clearProps: 'opacity,visibility' },
      )
      gsap.fromTo('.page-wrap .chart-point',
        { autoAlpha: 0, scale: 0, transformOrigin: 'center center' },
        { autoAlpha: 1, scale: 1, duration: .32, stagger: .08, ease: 'back.out(2)', clearProps: 'transform,opacity,visibility' },
      )
      gsap.from('.page-wrap .donut, .page-wrap .eco-score, .page-wrap .health-ring', {
        rotation: -110, scale: .72, duration: .82, stagger: .12, ease: 'back.out(1.7)', clearProps: 'transform',
      })
      gsap.fromTo('.page-wrap .progress i, .page-wrap .sensor-list em, .page-wrap .capacity em',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: .72, stagger: .09, ease: 'back.out(1.25)', clearProps: 'transform' },
      )
    }, workspaceRef)
    return () => media.revert()
  }, { scope: workspaceRef, dependencies: [page, role], revertOnUpdate: true })

  return <div className="workspace" ref={workspaceRef}>
    <button className={`sidebar-backdrop ${mobile?'visible':''}`} type="button" aria-label="Tutup menu" tabIndex={mobile?0:-1} onClick={()=>setMobile(false)} />
    <aside className={`sidebar ${mobile?'open':''} ${collapsed?'collapsed':''}`}>
      <div className="side-brand"><Logo light/><button className="sidebar-collapse" title={collapsed?'Perlebar sidebar':'Kecilkan sidebar'} aria-label={collapsed?'Perlebar sidebar':'Kecilkan sidebar'} aria-expanded={!collapsed} onClick={()=>setCollapsed(!collapsed)}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d={collapsed?'M8 4v16':'M10 4v16'}/><path d="M5.5 8h1M5.5 12h1M5.5 16h1"/></svg></button><button className="sidebar-close" aria-label="Tutup menu" onClick={()=>setMobile(false)}><Icon name="close"/></button></div>
      <nav>{nav.map(([label,icon])=><button key={label} title={collapsed?label:undefined} aria-label={label} className={page===label?'active':''} onClick={()=>{navigatePage(label);setMobile(false)}}><Icon name={icon}/><span>{label}</span>{page===label&&<i/>}</button>)}</nav>
      <button className="logout" onClick={onHome}><Icon name="logout"/><span>Kembali ke situs</span></button>
    </aside>
    <div className={`workspace-main ${collapsed?'sidebar-collapsed':''}`}>
      <header className="topbar"><button className="mobile-menu" aria-label="Buka menu" onClick={()=>setMobile(true)}><Icon name="menu"/></button><div className="crumb"><span>{role==='customer'?'Portal Nasabah':role==='admin'?'Administrator':'Environmental Intelligence'}</span><b>/</b><strong>{page}</strong></div><div className="top-actions"><form className="top-search" role="search" onSubmit={event=>event.preventDefault()}><Icon name="search" size={18}/><input ref={searchRef} type="search" aria-label="Cari di dashboard" placeholder="Cari apa saja..." value={searchText} onChange={event=>setSearchText(event.target.value)}/><kbd>Ctrl K</kbd></form><div className="notification-menu" ref={notificationsRef}><button type="button" className="icon-button" aria-label="Notifikasi" aria-expanded={notificationsOpen} aria-haspopup="dialog" onClick={()=>setNotificationsOpen(!notificationsOpen)}><Icon name="bell" size={19}/>{hasUnread&&<i/>}</button>{notificationsOpen&&<div className="notification-popover" role="dialog" aria-label="Notifikasi"><div className="notification-header"><div><small>PUSAT NOTIFIKASI</small><b>Notifikasi</b></div><button type="button" disabled={!hasUnread} onClick={()=>setHasUnread(false)}>Tandai dibaca</button></div><div className="notification-list">{topNotifications.map(([icon,title,detail,color],index)=><article className={hasUnread&&index===0?'unread':''} key={title}><span className={`icon-tile ${color}`}><Icon name={icon} size={17}/></span><div><b>{title}</b><small>{detail}</small></div>{hasUnread&&index===0&&<i/>}</article>)}</div><button type="button" className="notification-footer" onClick={()=>{setNotificationsOpen(false);navigatePage(role==='customer'?'Riwayat Transaksi':role==='admin'?'Transaksi Setoran':'Overview Intelligence')}}>Lihat semua aktivitas <Icon name="arrow" size={15}/></button></div>}</div><div className="profile"><span>{role==='customer'?'YS':'AR'}</span><div><b>{role==='customer'?'Yayan Suherman':'Aulia Rahman'}</b><small>{role==='customer'?'Nasabah aktif':'Super Administrator'}</small></div></div></div></header>
      <div className="page-wrap">{isPageLoading?(['Dashboard','Beranda','Overview Intelligence'].includes(page)?<DashboardSkeleton role={role}/>:<MenuSkeleton page={page}/>):renderPage(role,page,navigatePage)}</div>
    </div>
  </div>
}

function renderPage(role:string,page:string,setPage:(p:string)=>void) {
  if (role==='customer') {
    if(page==='Beranda') return <CustomerDashboard setPage={setPage}/>
    if(page==='Setoran Sampah') return <Deposit/>
    if(page==='Riwayat Transaksi') return <Transactions/>
    if(page==='Tabungan & Penarikan') return <Savings/>
    if(page==='Kontribusi Lingkungan') return <Environment/>
    return <Settings title="Profil Nasabah"/>
  }
  if (role==='intelligence') return <Intelligence page={page}/>
  if(page==='Dashboard') return <AdminDashboard setPage={setPage}/>
  if(page==='Manajemen Nasabah') return <Users/>
  if(page==='Jenis & Tarif Sampah') return <WasteTypes/>
  if(page==='Perangkat ATM IoT'||page==='Lokasi ATM') return <Devices/>
  if(page==='Environmental Open Data') return <OpenData/>
  if(page==='Analytics & Prediction') return <Intelligence page="Analisis Lingkungan"/>
  if(page==='Laporan') return <Reports/>
  if(page==='Pengaturan') return <Settings title="Pengaturan Sistem"/>
  if(page==='Penarikan Dana') return <Savings admin/>
  return <Transactions admin/>
}

function PageHead({ kicker, title, desc, children }: { kicker?:string,title:string,desc:string,children?:React.ReactNode}) {
  return <div className="page-head"><div>{kicker&&<span>{kicker}</span>}<h1>{title}</h1><p>{desc}</p></div><div className="page-actions">{children}</div></div>
}

function Kpi({ icon,title,value,delta,color='green',sub }: {icon:IconName,title:string,value:string,delta?:string,color?:string,sub?:string}) {
  return <div className="kpi card"><div className="kpi-head"><span className={`icon-tile ${color}`}><Icon name={icon}/></span>{delta&&<em className={delta.startsWith('+')?'up':''}>{delta}</em>}</div><small>{title}</small><b>{value}</b>{sub&&<p>{sub}</p>}<Sparkline purple={color==='purple'}/></div>
}

function CustomerDashboard({setPage}:{setPage:(p:string)=>void}) {
 const dashboardRef=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const motion=gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)',()=>{
   const sequence=gsap.timeline({defaults:{ease:'back.out(1.45)'}})
   sequence.from('.customer-dashboard .kpi',{
    autoAlpha:0,y:24,rotation:(index:number)=>index%2===0?-2.2:2.2,scale:.94,
    duration:.58,stagger:.075,clearProps:'transform,opacity,visibility',
   })
   sequence.from('.customer-quick-actions .quick-row button',{
    autoAlpha:0,y:20,rotation:(index:number)=>index%2===0?-1.5:1.5,scale:.96,
    duration:.5,stagger:.08,clearProps:'transform,opacity,visibility',
   },'-=.2')
   sequence.from('.customer-dashboard .dashboard-grid>.card, .customer-dashboard .table-card',{
    autoAlpha:0,y:22,rotation:(index:number)=>index%2===0?1.2:-1.2,scale:.975,
    duration:.54,stagger:.11,clearProps:'transform,opacity,visibility',
   },'-=.14')
  })
  return ()=>motion.revert()
 },{scope:dashboardRef})
 return <div className="customer-dashboard" ref={dashboardRef}><PageHead kicker="SELASA, 24 JUNI 2025" title="Halo, Yayan!" desc="Terima kasih sudah berkontribusi menjaga lingkungan Karawang."><button className="outline-btn"><Icon name="download" size={17}/> Unduh ringkasan</button><button className="solid-btn" onClick={()=>setPage('Setoran Sampah')}><Icon name="plus" size={17}/> Setor sampah</button></PageHead>
 <div className="kpi-grid four"><Kpi icon="wallet" title="Saldo Tabungan" value="Rp 284.500" delta="+8,2%" sub="Tersedia untuk ditarik"/><Kpi icon="leaf" title="Total Setoran" value="126,8 kg" delta="+12,4%" color="blue" sub="18,4 kg bulan ini"/><Kpi icon="history" title="Total Transaksi" value="42 kali" delta="+4" color="purple" sub="Sejak Januari 2024"/><Kpi icon="chart" title="Estimasi Emisi Tereduksi" value="52,4 kgCO₂e" color="orange" sub="Berdasarkan faktor estimasi"/></div>
 <section className="customer-quick-actions"><div className="quick-actions-heading"><b>Aksi cepat</b></div><div className="quick-row"><button onClick={()=>setPage('Setoran Sampah')}><span className="icon-tile green"><Icon name="atm"/></span><div><b>Setor Sampah</b><small>Hubungkan ke ECO ATM</small></div><Icon name="arrow"/></button><button onClick={()=>setPage('Tabungan & Penarikan')}><span className="icon-tile purple"><Icon name="wallet"/></span><div><b>Tarik Saldo</b><small>Cairkan tabunganmu</small></div><Icon name="arrow"/></button><button onClick={()=>setPage('Riwayat Transaksi')}><span className="icon-tile blue"><Icon name="history"/></span><div><b>Lihat Riwayat</b><small>Pantau semua transaksi</small></div><Icon name="arrow"/></button></div></section>
 <div className="dashboard-grid"><div className="card chart-card"><CardTitle title="Setoran sampah bulanan" sub="Januari - Juni 2025"/><Chart/></div><div className="card contribution"><CardTitle title="Kontribusi lingkungan"/><div className="eco-score"><div><b>78</b><small>ECO SCORE</small></div></div><h3>Penjaga Lingkungan</h3><p>22 kg lagi menuju level berikutnya.</p><div className="progress"><i style={{width:'78%'}}/></div><div className="impact-row"><span><b>3</b><small>Pohon setara</small></span><span><b>52,4</b><small>kgCO₂e</small></span></div></div></div>
 <TransactionCard/>
 </div>
}

function AdminDashboard({setPage}:{setPage:(p:string)=>void}) {
 return <div className="admin-dashboard"><PageHead kicker="OVERVIEW OPERASIONAL" title="Dashboard Administrator" desc="Monitoring operasional bank sampah dan lingkungan Kabupaten Karawang."><button className="outline-btn"><Icon name="download" size={17}/> Ekspor laporan</button><button className="solid-btn" onClick={()=>setPage('Manajemen Nasabah')}><Icon name="plus" size={17}/> Tambah nasabah</button></PageHead>
 <div className="kpi-grid five"><Kpi icon="users" title="Total Nasabah" value="1.240" delta="+8,4%" sub="1.108 aktif"/><Kpi icon="leaf" title="Sampah Terkumpul" value="2,84 ton" delta="+12,4%" color="blue" sub="Bulan berjalan"/><Kpi icon="wallet" title="Saldo Nasabah" value="Rp 42,8 jt" delta="+5,2%" color="purple" sub="Saldo keseluruhan"/><Kpi icon="atm" title="Perangkat ATM" value="18 / 21" color="orange" sub="3 butuh perhatian"/><Kpi icon="history" title="Total Transaksi" value="8.492" delta="+9,2%" sub="Semua periode"/></div>
 <div className="dashboard-grid admin-grid"><div className="card chart-card span2"><CardTitle title="Pertumbuhan setoran" sub="6 bulan terakhir" action="Lihat analisis"/><div className="chart-legend admin-chart-legend"><span><i className="green"/> Volume terkumpul</span><span><i className="gray"/> Garis pembanding</span></div><Chart/><div className="admin-chart-months">{['Jan','Feb','Mar','Apr','Mei','Jun'].map(month=><span key={month}>{month}</span>)}</div><div className="admin-chart-summary"><div><small>PERIODE PANTAU</small><b>Jan – Jun 2025</b><span>Rentang enam bulan</span></div><div><small>SETORAN BULAN INI</small><b>2,84 ton</b><span>Total terkumpul pada Juni</span></div><div><small>PERTUMBUHAN</small><b>+12,4%</b><span>Dibanding bulan sebelumnya</span></div></div></div><div className="card distribution-card"><CardTitle title="Distribusi sampah" sub="Bulan ini"/><DonutLegend/></div><div className="card notifications"><CardTitle title="Notifikasi sistem" action="Lihat semua"/>{[['atm','ECO-ATM 014 offline','12 menit lalu','red'],['atm','Kapasitas hampir penuh','ATM Telukjambe · 87%','orange'],['database','Gagal sinkronisasi sensor','ATM Cikampek · ulangi','purple'],['wallet','8 penarikan menunggu','Perlu persetujuan','blue']].map((n)=><div className="notice" key={n[1]}><span className={`icon-tile ${n[3]}`}><Icon name={n[0] as IconName} size={18}/></span><div><b>{n[1]}</b><small>{n[2]}</small></div><i/></div>)}</div><div className="card activity span2"><CardTitle title="Aktivitas terbaru" action="Lihat semua aktivitas"/><ActivityTable/></div></div></div>
}

function CardTitle({title,sub,action}:{title:string,sub?:string,action?:string}) {return <div className="card-title"><div><b>{title}</b>{sub&&<small>{sub}</small>}</div>{action&&<button>{action} <Icon name="arrow" size={14}/></button>}</div>}
function DonutLegend(){return <div className="donut-wrap"><div className="donut big"><div><b>2,84</b><small>ton</small></div></div><div className="legend">{[['Plastik','38%','green'],['Kertas','26%','blue'],['Logam','19%','purple'],['Lainnya','17%','orange']].map(x=><span key={x[0]}><i className={x[2]}/>{x[0]}<b>{x[1]}</b></span>)}</div></div>}

const txRows = [
 ['TRX-250624-0842','24 Jun 2025 · 09:42','Botol PET','4,8 kg','Rp 24.000','Berhasil'],
 ['TRX-230624-0839','23 Jun 2025 · 14:18','Kardus','7,2 kg','Rp 18.000','Berhasil'],
 ['TRX-210624-0821','21 Jun 2025 · 10:05','Kaleng aluminium','2,1 kg','Rp 31.500','Berhasil'],
 ['TRX-190624-0804','19 Jun 2025 · 16:32','Plastik campur','5,4 kg','Rp 13.500','Ditinjau'],
]

function TransactionCard(){return <div className="card table-card"><CardTitle title="Transaksi terbaru" sub="Aktivitas setoran sampahmu" action="Lihat semua"/><DataTable rows={txRows}/></div>}
function DataTable({rows=txRows,admin=false}:{rows?:string[][],admin?:boolean}){return <div className="table-scroll"><table><thead><tr><th>ID TRANSAKSI</th><th>TANGGAL</th>{admin&&<th>NASABAH</th>}<th>JENIS SAMPAH</th><th>BERAT</th><th>NILAI SETORAN</th><th>STATUS</th><th></th></tr></thead><tbody>{rows.map((r,i)=><tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td>{admin&&<td><span className="table-user">{['YS','AN','DS','RM'][i]}</span> {['Yayan S.','Ayu N.','Dedi S.','Rina M.'][i]}</td>}<td>{r[2]}</td><td><b>{r[3]}</b></td><td><b>{r[4]}</b></td><td><span className={`status ${r[5]==='Berhasil'?'success':'pending'}`}><i/>{r[5]}</span></td><td>•••</td></tr>)}</tbody></table></div>}
function ActivityTable(){return <DataTable admin/>}

function FilterBar({search='Cari transaksi atau ID...'}:{search?:string}) {return <div className="filter-bar"><label><Icon name="search" size={18}/><input placeholder={search}/></label><button><Icon name="filter" size={17}/> Semua kategori</button><button><Icon name="history" size={17}/> 1 - 24 Juni 2025</button><button>Status: Semua</button></div>}

function Deposit(){
 const [step,setStep]=useState(2)
 return <><PageHead kicker="SETORAN SAMPAH" title="Terhubung dengan ECO ATM" desc="Ikuti panduan di bawah untuk menyelesaikan setoran sampahmu."><span className="online-pill"><i/> Perangkat online</span></PageHead>
 <div className="stepper">{['Hubungkan Akun','Masukkan Sampah','Deteksi & Timbang','Konfirmasi','Selesai'].map((x,i)=><div className={`${i<step?'done':''} ${i===step?'active':''}`} key={x}><span>{i<step?'✓':i+1}</span><b>{x}</b></div>)}</div>
 <div className="deposit-grid"><div className="card atm-stage"><div className="atm-mini"><div className="atm-screen"><span></span><b>{step===2?'MEMINDAI':'SIAP'}</b><small>ECO-ATM 008</small></div><div className="atm-hole"></div><div className="bottle"><Icon name="leaf" size={44}/></div><i></i></div><div className="atm-stage-copy"><span className="atm-stage-kicker">LANGKAH 03 · DETEKSI OTOMATIS</span><h2>Masukkan sampah satu per satu</h2><p>Letakkan sampah pada slot ECO-ATM. Sensor akan mengenali jenisnya dan menimbangnya secara otomatis.</p></div></div>
 <div className="card live-panel"><CardTitle title="Status transaksi langsung" sub="Sesi #SES-250624-0917"/><div className="device-select"><span className="icon-tile green"><Icon name="atm"/></span><div><small>PERANGKAT TERPILIH</small><b>ECO ATM Galuh Mas</b><em>Jl. Galuh Mas Raya, Telukjambe Timur</em></div><span className="status success"><i/> Online</span></div><div className="detection"><div><span className="pulse"></span><small>HASIL DETEKSI TERBARU</small><h3>Botol Plastik PET</h3><p>Akurasi deteksi <b>98,4%</b></p></div><div className="detected-values"><span><small>BERAT TERDETEKSI</small><b>2,40 <i>kg</i></b></span><span><small>ESTIMASI NILAI</small><b>Rp 12.000</b></span></div></div><div className="session-summary"><span><small>Total item</small><b>8 item</b></span><span><small>Total berat</small><b>4,82 kg</b></span><span><small>Estimasi saldo</small><b>Rp 24.100</b></span></div><button className="solid-btn full" onClick={()=>setStep(Math.min(4,step+1))}>{step<3?'Selesai memasukkan sampah':'Konfirmasi setoran'} <Icon name="arrow" size={17}/></button><small className="secure-note">Data sensor diperbarui secara real-time dan akan diverifikasi sebelum transaksi tercatat.</small></div></div></>
}

function Transactions({admin=false}:{admin?:boolean}) {
 return <div className="transactions-page"><PageHead kicker={admin?'OPERASIONAL':'AKTIVITAS NASABAH'} title={admin?'Transaksi Setoran':'Riwayat Transaksi'} desc={admin?'Pantau dan verifikasi seluruh transaksi setoran.':'Telusuri semua aktivitas setoran sampahmu.'}><button className="outline-btn"><Icon name="download" size={17}/> Unduh riwayat</button></PageHead><div className="mini-summary"><span><small>Total transaksi</small><b>{format.format(admin?8492:42)}</b></span><span><small>Total berat</small><b>{admin?'2,84 ton':'126,8 kg'}</b></span><span><small>Nilai setoran</small><b>{admin?'Rp 18,6 jt':'Rp 284.500'}</b></span></div><div className="card table-card"><FilterBar/><DataTable admin={admin}/><div className="pagination"><span>Menampilkan 1 - 4 dari {admin?'8.492':'42'} transaksi</span><div><button aria-label="Halaman sebelumnya">‹</button><button className="active" aria-current="page">1</button><button>2</button><button>3</button><button aria-label="Halaman berikutnya">›</button></div></div></div></div>
}

type DropdownOption = { value:string, label:string }

function NeoDropdown({label,options,defaultValue}:{label:string,options:DropdownOption[],defaultValue:string}) {
 const dropdownRef=useRef<HTMLDetailsElement>(null)
 const [value,setValue]=useState(defaultValue)
 const [open,setOpen]=useState(false)
 useEffect(()=>{
  if(!open)return
  const dismiss=(event:PointerEvent)=>{
   if(!dropdownRef.current?.contains(event.target as Node)){
    dropdownRef.current?.removeAttribute('open')
    setOpen(false)
   }
  }
  document.addEventListener('pointerdown',dismiss)
  return ()=>document.removeEventListener('pointerdown',dismiss)
 },[open])
 const selected=options.find(option=>option.value===value)??options[0]
 return <details className="neo-dropdown" ref={dropdownRef} onToggle={event=>setOpen(event.currentTarget.open)} onKeyDown={event=>{
  if((event.key==='ArrowDown'||event.key==='ArrowUp')&&dropdownRef.current){
   event.preventDefault()
   if(!dropdownRef.current.open){
    dropdownRef.current.open=true
    setOpen(true)
    requestAnimationFrame(()=>{
     const choices=dropdownRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]')
     const target=event.key==='ArrowUp'?choices?.[choices.length-1]:choices?.[0]
     target?.focus()
    })
   }else{
    const options=Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]'))
    const currentIndex=options.indexOf(document.activeElement as HTMLButtonElement)
    const nextIndex=event.key==='ArrowDown'?Math.min(options.length-1,currentIndex+1):Math.max(0,currentIndex<0?options.length-1:currentIndex-1)
    options[nextIndex]?.focus()
   }
  }else if(event.key==='Escape'){
   event.preventDefault()
   event.currentTarget.open=false
   setOpen(false)
   event.currentTarget.querySelector('summary')?.focus()
  }
 }}>
  <summary aria-label={label} aria-haspopup="listbox" aria-expanded={open}><span>{selected?.label}</span><Icon name="arrow" size={17}/></summary>
  <div className="neo-dropdown-options" role="listbox" aria-label={label}>{options.map(option=><button key={option.value} type="button" role="option" aria-selected={option.value===value} onClick={()=>{
   setValue(option.value)
   if(dropdownRef.current)dropdownRef.current.open=false
   setOpen(false)
  }}>{option.label}<span aria-hidden="true">{option.value===value?'✓':''}</span></button>)}</div>
 </details>
}

function Savings({admin=false}:{admin?:boolean}) {
 return <div className="savings-page"><PageHead kicker="KEUANGAN" title={admin?'Pengajuan Penarikan':'Tabungan & Penarikan'} desc={admin?'Tinjau dan kelola pengajuan penarikan nasabah.':'Kelola saldo hasil setoran sampahmu dengan aman.'}><button className="outline-btn"><Icon name="history" size={17}/> Riwayat penarikan</button></PageHead><div className="balance-card"><div><small>SALDO TABUNGAN TERSEDIA</small><b>Rp 284.500</b><p>Diperbarui 24 Juni 2025, 09:47 WIB</p></div><Icon name="wallet" size={60}/><span></span></div><div className="savings-grid"><div className="card withdrawal"><CardTitle title="Ajukan penarikan" sub="Dana diproses maksimal 2 hari kerja"/><label>Jumlah penarikan<div className="money-input"><span>Rp</span><input value="150.000" readOnly/></div><small>Saldo tersedia Rp 284.500</small></label><label className="dropdown-field">Tujuan pembayaran<NeoDropdown label="Tujuan pembayaran" defaultValue="bca" options={[{value:'bca',label:'Bank BCA · 0871 22•• ••19'},{value:'gopay',label:'GoPay · 0812 •••• 4210'}]}/></label><label>Catatan (opsional)<textarea placeholder="Tambahkan catatan untuk administrator..."/></label><button className="solid-btn full">Ajukan penarikan <Icon name="arrow" size={17}/></button></div><div className="card status-list"><CardTitle title="Status penarikan terbaru"/>{[['Rp 100.000','20 Jun 2025','Selesai'],['Rp 75.000','12 Jun 2025','Disetujui'],['Rp 120.000','28 Mei 2025','Selesai'],['Rp 50.000','14 Mei 2025','Ditolak']].map(x=><div key={x[0]}><span className="icon-tile purple"><Icon name="wallet" size={18}/></span><div><b>{x[0]}</b><small>{x[1]}</small></div><span className={`status ${x[2]==='Ditolak'?'danger':x[2]==='Disetujui'?'pending':'success'}`}><i/>{x[2]}</span></div>)}</div></div></div>
}

function Users() {
 return <div className="user-management-page"><PageHead kicker="MANAJEMEN AKUN" title="Manajemen Nasabah" desc="Kelola data, status, dan aktivitas seluruh nasabah."><button className="outline-btn"><Icon name="download" size={17}/> Ekspor data</button><button className="solid-btn"><Icon name="plus" size={17}/> Tambah nasabah</button></PageHead><div className="kpi-grid four compact"><Kpi icon="users" title="Total Nasabah" value="1.240" delta="+84"/><Kpi icon="user" title="Akun Aktif" value="1.108" color="blue"/><Kpi icon="history" title="Baru Bulan Ini" value="84" color="purple"/><Kpi icon="settings" title="Nonaktif" value="48" color="orange"/></div><div className="card table-card"><FilterBar search="Cari nama, NIK, email, atau telepon..."/><div className="user-table">{[['YS','Yayan Suherman','3215••••3491','yayan.s@email.id','Aktif','42 transaksi'],['AN','Ayu Ningsih','3215••••8021','ayu.n@email.id','Aktif','28 transaksi'],['DS','Dedi Setiawan','3215••••2944','dedi.s@email.id','Aktif','63 transaksi'],['RM','Rina Marlina','3215••••1142','rina.m@email.id','Nonaktif','12 transaksi']].map(u=><div key={u[0]}><span className="user-avatar">{u[0]}</span><span><b>{u[1]}</b><small>{u[2]}</small></span><span><small>EMAIL</small>{u[3]}</span><span><small>AKTIVITAS</small>{u[5]}</span><span className={`status ${u[4]==='Aktif'?'success':'danger'}`}><i/>{u[4]}</span><button aria-label={`Aksi untuk ${u[1]}`}>•••</button></div>)}</div></div></div>
}

function WasteTypes() {
 const categories=[['Botol Plastik PET','Plastik','Rp 5.000','126,4 kg','green'],['Kardus Bersih','Kertas','Rp 2.500','89,2 kg','orange'],['Kaleng Aluminium','Logam','Rp 15.000','42,8 kg','purple'],['Botol Kaca','Kaca','Rp 1.200','68,1 kg','blue']]
 return <div className="waste-types-page"><PageHead kicker="MASTER DATA" title="Jenis & Tarif Sampah" desc="Atur kategori, harga per kilogram, dan status penerimaan sampah."><button className="solid-btn"><Icon name="plus" size={17}/> Tambah jenis sampah</button></PageHead><div className="category-grid">{categories.map(c=><div className="card category-card" key={c[0]}><div><span className={`icon-tile ${c[4]}`}><Icon name="leaf" size={25}/></span><span className="status success"><i/> Aktif</span></div><small>{c[1].toUpperCase()}</small><h3>{c[0]}</h3><p>Harga per kilogram</p><b>{c[2]} <i>/ kg</i></b><div><span><small>Terkumpul bulan ini</small><b>{c[3]}</b></span><button type="button" aria-label={`Atur tarif ${c[0]}`} title={`Atur tarif ${c[0]}`}><Icon name="settings" size={18}/></button></div></div>)}</div><div className="info-banner"><Icon name="bell"/><div><b>Perubahan tarif akan tercatat dalam log sistem</b><small>Tarif baru hanya berlaku untuk transaksi setelah perubahan disimpan.</small></div></div></div>
}

const districtColors=['#D9F16D','#8EDCD2','#FFD166','#FF9E88','#AFC0FF','#E6A8D7']

function KarawangMap(){
 const [selected,setSelected]=useState(karawangDistricts.find(d=>d.name==='Karawang Barat')||karawangDistricts[0])
 const project=(lon:number,lat:number)=>{const b=karawangMapBounds.box;return [b.x+(lon-karawangMapBounds.minLon)/(karawangMapBounds.maxLon-karawangMapBounds.minLon)*b.w,b.y+(karawangMapBounds.maxLat-lat)/(karawangMapBounds.maxLat-karawangMapBounds.minLat)*b.h]}
 const markers=[['Galuh Mas',107.29,-6.32,'#D9F16D'],['Pasar Johar',107.33,-6.30,'#FF9E88'],['Pemda Karawang',107.30,-6.30,'#D9F16D'],['Cikampek Mall',107.45,-6.42,'#FFD166']] as const
 const formatNumber=(n:number)=>n.toLocaleString('id-ID')
 const select=(d:typeof karawangDistricts[number])=>setSelected(d)
 return <div className="card map-card"><CardTitle title="Peta perangkat Karawang" sub="30 kecamatan · klik area untuk rincian"/><div className="karawang-map-shell"><div className="karawang-map-canvas"><svg className="karawang-district-map" viewBox="0 0 560 556" role="group" aria-label="Peta interaktif kecamatan di Kabupaten Karawang"><defs><pattern id="map-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#111" strokeOpacity=".055" strokeWidth="1"/></pattern></defs><rect width="560" height="556" fill="#f3eedc"/><rect width="560" height="556" fill="url(#map-grid)"/><g>{karawangDistricts.map((d,i)=><path key={d.code} d={d.d} fill={districtColors[i%districtColors.length]} fillRule="evenodd" stroke="#161616" strokeWidth={selected.code===d.code?3.5:1.2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className={`district-area${selected.code===d.code?' selected':''}`} role="button" tabIndex={0} aria-label={`Pilih Kecamatan ${d.name}`} aria-pressed={selected.code===d.code} onClick={()=>select(d)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(d)}}}/>)}</g><g className="map-device-points" aria-label="Lokasi ECO ATM">{markers.map(([name,lon,lat,color])=>{const [x,y]=project(lon,lat);return <g key={name} transform={`translate(${x} ${y})`}><title>{name}</title><circle r="7" fill="#fff" stroke="#161616" strokeWidth="2.5"/><circle r="3.4" fill={color}/></g>})}</g></svg><div className="map-legend"><span><i className="green"/> Online</span><span><i className="red"/> Offline</span><span><i className="orange"/> Peringatan</span></div></div><aside className="map-detail-panel" aria-live="polite"><small>KECAMATAN TERPILIH</small><h3>{selected.name}</h3><span className="map-region-code">KODE {selected.code.replace(/(\d{2})(\d{2})(\d{2})/,'$1.$2.$3')}</span><div className="map-detail-stats"><span><small>PENDUDUK</small><b>{formatNumber(selected.population)}</b></span><span><small>DESA / KELURAHAN</small><b>{selected.villages} / {selected.urbanVillages}</b></span><span><small>KEPADATAN</small><b>{formatNumber(Math.round(selected.density))} jiwa/km²</b></span></div><small className="map-detail-hint">Klik kecamatan lain pada peta untuk melihat rinciannya.</small></aside></div><div className="map-attribution">Batas: BIG · nama wilayah: Kemendagri 2025 · penduduk: Dukcapil 2024</div></div>
}

function Devices(){
 const devices=[['ECO-ATM-008','Galuh Mas','Telukjambe Timur','Online','64%','1 menit lalu'],['ECO-ATM-014','Pasar Johar','Karawang Timur','Offline','42%','18 menit lalu'],['ECO-ATM-003','Pemda Karawang','Karawang Barat','Online','87%','Baru saja'],['ECO-ATM-019','Cikampek Mall','Cikampek','Peringatan','78%','3 menit lalu']]
 return <div className="device-monitoring-page"><PageHead kicker="IOT CONTROL CENTER" title="Monitoring ECO ATM" desc="Pantau konektivitas, kapasitas, sensor, dan aktivitas perangkat secara real-time."><span className="live-badge"><i/> LIVE</span><button className="solid-btn"><Icon name="plus" size={17}/> Tambah perangkat</button></PageHead><div className="kpi-grid five compact"><Kpi icon="atm" title="Total Perangkat" value="21"/><Kpi icon="atm" title="Online" value="18" color="green"/><Kpi icon="atm" title="Offline" value="2" color="red"/><Kpi icon="bell" title="Peringatan" value="1" color="orange"/><Kpi icon="history" title="Transaksi Aktif" value="7" color="purple"/></div><div className="device-layout"><KarawangMap/><div className="card device-health"><CardTitle title="Kesehatan jaringan" sub="Pembaruan langsung"/><div className="health-ring"><div><b>92%</b><small>SEHAT</small></div></div><div className="sensor-list"><span>Sensor berat <b>20 / 21</b></span><i><em style={{width:'95%'}}/></i><span>Kamera AI <b>19 / 21</b></span><i><em style={{width:'90%'}}/></i><span>Sinkronisasi data <b>18 / 21</b></span><i><em style={{width:'86%'}}/></i></div></div></div><div className="card table-card"><div className="device-filter-panel"><FilterBar search="Cari ID, nama, atau lokasi perangkat..."/></div><div className="device-table">{devices.map(d=><div key={d[0]}><span className="icon-tile green"><Icon name="atm"/></span><span className="device-identity"><b>{d[0]}</b><small>{d[1]}</small></span><span className="device-location"><small>LOKASI</small>{d[2]}</span><span className={`device-status status ${d[3]==='Online'?'success':d[3]==='Offline'?'danger':'pending'}`}><i/>{d[3]}</span><span className="device-capacity"><small>KAPASITAS TERISI</small><b>{d[4]}</b><i className="capacity"><em style={{width:d[4]}}/></i></span><span className="device-sync"><small>SINKRONISASI</small>{d[5]}</span><button>Detail <Icon name="arrow" size={14}/></button></div>)}</div></div></div>
}

function OpenData(){
 const sets=[['Persampahan','Rekapitulasi Pengelolaan Sampah per Kecamatan','Data agregat bulanan pengumpulan dan pengelolaan sampah di wilayah Karawang.','CSV · XLSX','24 Jun 2025','green'],['Kualitas Udara','Indeks Standar Pencemar Udara Karawang','Pemantauan parameter kualitas udara dari stasiun pengamatan lingkungan.','CSV · JSON','22 Jun 2025','blue'],['Kualitas Air','Pemantauan Kualitas Air Sungai Citarum','Hasil pengukuran berkala parameter fisika dan kimia pada titik pantau.','CSV · PDF','18 Jun 2025','purple'],['Tutupan Lahan','Perubahan Tutupan Lahan Kabupaten Karawang','Klasifikasi tutupan lahan berdasarkan citra dan observasi periodik.','GeoJSON · SHP','10 Jun 2025','orange']]
 return <div className="open-data-page"><div className="open-hero"><div><span>ENVIRONMENTAL OPEN DATA</span><h1>Data lingkungan untuk<br/>Karawang yang <em>terbuka.</em></h1><p>Jelajahi, akses, dan manfaatkan data lingkungan Kabupaten Karawang secara transparan.</p><label><Icon name="search"/><input placeholder="Cari dataset, topik, atau kata kunci..."/><button>Cari dataset</button></label></div><div className="data-orb"><Icon name="database" size={58}/><span></span><span></span><span></span></div></div><div className="category-chips">{['Semua dataset','Persampahan','Kualitas Udara','Kualitas Air','Emisi','Pengelolaan','Tutupan Lahan'].map((x,i)=><button key={x} className={i===0?'active':''}>{x}</button>)}</div><div className="dataset-head"><div><b>Dataset terbaru</b><small>64 dataset tersedia untuk diakses publik</small></div><NeoDropdown label="Urutkan dataset" defaultValue="latest" options={[{value:'latest',label:'Urutkan: Terbaru'},{value:'oldest',label:'Urutkan: Terlama'},{value:'name',label:'Urutkan: Nama A–Z'}]}/></div><div className="dataset-grid">{sets.map(s=><div className="card dataset-card" key={s[1]}><div><span className={`icon-tile ${s[5]}`}><Icon name="database"/></span><span>{s[0]}</span></div><h3>{s[1]}</h3><p>{s[2]}</p><div className="meta"><span><Icon name="history" size={14}/> Diperbarui {s[4]}</span><span><Icon name="download" size={14}/> {s[3]}</span></div><button>Jelajahi dataset <Icon name="arrow" size={16}/></button></div>)}</div></div>
}

function Intelligence({page}:{page:string}) {
 const [volume,setVolume]=useState(72),[recycle,setRecycle]=useState(68)
 const intelligenceRef=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  if(!intelligenceRef.current)return
  const motion=gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)',()=>{
   const sequence=gsap.timeline({defaults:{ease:'back.out(1.45)'}})
   sequence.from('.insight-banner',{autoAlpha:0,y:22,rotation:-1.5,scale:.97,duration:.55,clearProps:'transform,opacity,visibility'})
   sequence.from('.intelligence-page .kpi',{autoAlpha:0,y:24,rotation:(index:number)=>index%2===0?-2:2,scale:.94,duration:.58,stagger:.075,clearProps:'transform,opacity,visibility'},'-.22')
   sequence.from('.intel-grid>.card',{autoAlpha:0,y:22,rotation:(index:number)=>index%2===0?1.4:-1.4,scale:.975,duration:.54,stagger:.1,clearProps:'transform,opacity,visibility'},'-.16')
  })
  return ()=>motion.revert()
 },{scope:intelligenceRef,dependencies:[page],revertOnUpdate:true})
 if(page==='Open Data') return <OpenData/>
 if(page==='Simulasi Skenario') return <div className="scenario-page"><PageHead kicker="SCENARIO LAB" title="Simulasi Skenario" desc="Eksplorasi potensi dampak dengan mengubah parameter pengelolaan sampah."><button className="outline-btn">Simpan skenario</button></PageHead><div className="simulation-grid"><div className="card controls"><CardTitle title="Parameter skenario" sub="Sesuaikan nilai untuk melihat proyeksi"/><label className="scenario-control" htmlFor="scenario-volume"><span className="scenario-control-head"><span>Volume pengumpulan</span><b>{volume} <small>ton / bulan</small></b></span><input id="scenario-volume" type="range" min="10" max="120" value={volume} onChange={e=>setVolume(+e.target.value)}/><span className="range-labels"><i>10 ton</i><i>120 ton</i></span></label><label className="scenario-control" htmlFor="scenario-recycle"><span className="scenario-control-head"><span>Persentase daur ulang</span><b>{recycle}<small>%</small></b></span><input id="scenario-recycle" type="range" min="10" max="95" value={recycle} onChange={e=>setRecycle(+e.target.value)}/><span className="range-labels"><i>10%</i><i>95%</i></span></label><div className="composition"><div className="composition-heading"><small>KOMPOSISI SAMPAH</small><span>Komposisi saat ini</span></div><div className="composition-grid">{[['Plastik','38%'],['Kertas','26%'],['Logam','19%'],['Lainnya','17%']].map((x,i)=><span className={`composition-item composition-${i+1}`} key={x[0]}><b>{x[0]}</b><i>{x[1]}</i></span>)}</div></div></div><div className="card projection"><span className="estimate-pill">HASIL PROYEKSI · ESTIMASI</span><h2>Dampak lingkungan skenario</h2><div className="projection-main"><Icon name="leaf" size={38}/><span><small>Estimasi reduksi emisi</small><b>{Math.round(volume*recycle*.018)} ton CO₂e</b><em>per bulan</em></span></div><div className="project-kpis"><span><small>SAMPAH DIDAUR ULANG</small><b>{(volume*recycle/100).toFixed(1)} ton</b></span><span><small>RESIDU DIALIHKAN</small><b>{(volume*(100-recycle)/100).toFixed(1)} ton</b></span><span><small>SETARA POHON</small><b>± {Math.round(volume*recycle*.22)}</b></span></div><p className="methodology-note"><Icon name="bell" size={16}/><span><b>Catatan metodologi</b><small>Hasil merupakan estimasi skenario, bukan pengukuran aktual. Faktor emisi mengacu pada parameter model yang dapat diperbarui.</small></span></p></div></div></div>
 return <div className="intelligence-page" ref={intelligenceRef}><PageHead kicker="ENVIRONMENTAL INTELLIGENCE" title={page==='Overview Intelligence'?'Intelligence Overview':page} desc="Analisis historis, estimasi dampak, dan prediksi untuk keputusan lingkungan yang lebih baik."><button className="outline-btn"><Icon name="download" size={17}/> Unduh analisis</button></PageHead><div className="insight-banner"><span><Icon name="chart"/></span><div><small>INSIGHT UTAMA · MODEL JUNI 2025</small><b>Volume sampah terkelola diproyeksikan meningkat 8,7% dalam 30 hari.</b><p>Prediksi berbasis pola historis 18 bulan. Interval kepercayaan 86%.</p></div><button>Lihat metodologi</button></div><div className="kpi-grid four"><Kpi icon="leaf" title="Data Historis Terakhir" value="2,84 ton" delta="+12,4%" sub="Pengukuran aktual"/><Kpi icon="chart" title="Prediksi 30 Hari" value="3,09 ton" delta="+8,7%" color="purple" sub="Prediksi ML"/><Kpi icon="leaf" title="Estimasi Reduksi" value="1,16 tCO₂e" color="blue" sub="Estimasi model"/><Kpi icon="database" title="Akurasi Model" value="91,2%" color="orange" sub="MAPE 8,8%"/></div><div className="dashboard-grid intel-grid"><div className="card chart-card span2"><CardTitle title="Historis aktual & prediksi volume sampah" sub="Jan 2024 - Jul 2025"/><div className="chart-legend"><span><i className="green"/> Aktual</span><span><i className="purple"/> Prediksi ML</span><span><i className="gray"/> Interval prediksi</span></div><Chart purple/><div className="prediction-zone">PERIODE PREDIKSI</div></div><div className="card model-card"><CardTitle title="Informasi model"/><span><small>MODEL AKTIF</small><b>Gradient Boosting v2.4</b></span><span><small>DILATIH TERAKHIR</small><b>01 Juni 2025</b></span><div className="metric"><span><b>91,2%</b><small>Akurasi</small></span><span><b>8,8%</b><small>MAPE</small></span></div><p>Prediksi bukan data aktual dan dapat berubah seiring pembaruan data.</p></div></div></div>
}

function Environment(){return <Intelligence page="Estimasi Emisi"/>}
function Reports(){return <div className="reports-page"><PageHead kicker="REPORTING CENTER" title="Laporan & Ekspor Data" desc="Susun laporan operasional dan lingkungan sesuai periode."><button className="outline-btn"><Icon name="history" size={17}/> 1 - 24 Juni 2025</button></PageHead><div className="report-grid">{[['history','Laporan Setoran','Ringkasan transaksi, berat, dan nilai setoran.','green'],['wallet','Laporan Penarikan','Status dan nilai penarikan nasabah.','purple'],['leaf','Koleksi Sampah','Distribusi jenis dan volume pengumpulan.','blue'],['atm','Performa Perangkat','Uptime, kapasitas, dan kesehatan perangkat.','orange'],['chart','Laporan Lingkungan','Estimasi emisi dan indikator kontribusi.','green']].map(r=><div className="card report-card" key={r[1]}><span className={`icon-tile ${r[3]}`}><Icon name={r[0] as IconName}/></span><h3>{r[1]}</h3><p>{r[2]}</p><div><button><Icon name="download" size={16}/> PDF</button><button><Icon name="download" size={16}/> Excel</button></div></div>)}</div></div>}
function Settings({title}:{title:string}){return <div className="settings-page"><PageHead kicker="KONFIGURASI" title={title} desc="Kelola informasi akun, notifikasi, dan preferensi sistem."><button className="solid-btn">Simpan perubahan</button></PageHead><div className="settings-grid"><div className="card settings-nav">{['Profil & Akun','Notifikasi','Keamanan','Hak Akses','Konfigurasi Sistem'].map((x,i)=><button key={x} className={i===0?'active':''}><Icon name={i===0?'user':i===1?'bell':i===2?'settings':i===3?'users':'database'}/>{x}</button>)}</div><div className="card settings-form"><CardTitle title="Informasi profil" sub="Perbarui informasi yang ditampilkan pada akun"/><div className="profile-edit"><span>AR</span><button>Ubah foto</button></div><div className="form-grid"><label>Nama lengkap<input value="Aulia Rahman" readOnly/></label><label>Email<input value="aulia.rahman@eco.id" readOnly/></label><label>Nomor telepon<input value="+62 812 4456 8821" readOnly/></label><label>Peran<input value="Super Administrator" readOnly/></label></div><hr/><CardTitle title="Preferensi notifikasi" sub="Pilih informasi yang ingin Anda terima"/>{['Perangkat ATM offline','Pengajuan penarikan baru','Laporan mingguan','Peringatan sinkronisasi'].map((x,i)=><label className="toggle-row" key={x}><span><b>{x}</b><small>{i===2?'Dikirim setiap Senin pukul 08.00':'Tampilkan di pusat notifikasi dan email'}</small></span><input type="checkbox" defaultChecked={i!==2}/><i/></label>)}</div></div></div>}

function Auth({onDone,onBack}:{onDone:(role:WorkspaceRole)=>void,onBack:()=>void}) {
 const [register,setRegister]=useState(false)
 const [selectedRole,setSelectedRole]=useState<WorkspaceRole>('admin')
 const [showPassword,setShowPassword]=useState(false)
 const [showConfirmPassword,setShowConfirmPassword]=useState(false)
 const authFormRef=useRef<HTMLDivElement>(null)
 const hasMountedAuth=useRef(false)
 useGSAP(()=>{
  if(!hasMountedAuth.current){hasMountedAuth.current=true;return}
  if(!authFormRef.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  gsap.fromTo(authFormRef.current,
   {autoAlpha:0,x:register?18:-18,y:6,scale:.99},
   {autoAlpha:1,x:0,y:0,scale:1,duration:.32,ease:'power2.out'},
  )
 },{scope:authFormRef,dependencies:[register],revertOnUpdate:true})
 return <div className="auth"><div className="auth-art"><button className="back-link" onClick={onBack}>← Kembali ke beranda</button><Logo light/><div className="auth-art-copy"><span className="section-kicker">GERAKAN KECIL, DAMPAK BESAR</span><h1>Sampahmu punya<br/><em>nilai lebih.</em></h1><p>Setor, pantau, dan lihat kontribusimu untuk Karawang yang lebih hijau.</p><div className="auth-quote"><Icon name="leaf"/><span><b>126,8 kg</b><small>Rata-rata kontribusi nasabah aktif</small></span></div></div><img src={publicAsset('eco-footer-mascot.png')} alt="Relawan daur ulang pria bergaya kartun neo-brutalis membawa botol bekas dan daun"/></div><div className="auth-form"><div className="mobile-logo"><Logo/></div><div className="form-inner" ref={authFormRef}><span className="welcome">{register?'BERGABUNG BERSAMA KAMI':'SELAMAT DATANG KEMBALI'}</span><h2>{register?'Buat akun nasabah':'Masuk ke akunmu'}</h2><p>{register?'Mulai kelola sampah dan lihat dampakmu.':'Lanjutkan kontribusi baikmu untuk lingkungan.'}</p>{!register&&<fieldset className="role-picker"><legend>Masuk sebagai</legend><div>{([['customer','Nasabah','Portal setoran dan saldo','user'],['admin','Administrator','Kelola operasional','settings'],['intelligence','Intelijen','Data dan analisis','chart']] as [WorkspaceRole,string,string,IconName][]).map(([value,title,description,icon])=><button key={value} type="button" className={selectedRole===value?'selected':''} role="radio" aria-checked={selectedRole===value} onClick={()=>setSelectedRole(value)}><Icon name={icon} size={18}/><span><b>{title}</b><small>{description}</small></span></button>)}</div></fieldset>}{register&&<label>Nama lengkap<input placeholder="Masukkan nama lengkap"/></label>}<label>Email<input type="email" placeholder="nama@email.com"/></label>{register&&<><label>NIK <em>Opsional</em><input placeholder="16 digit NIK"/></label><label>Nomor telepon<input placeholder="+62 812 3456 7890"/></label></>}<label className="password-label">Password {!register&&<button type="button">Lupa password?</button>}<span className="password-field"><input type={showPassword?'text':'password'} placeholder="Minimal 8 karakter"/><button className="password-toggle" type="button" aria-label={showPassword?'Sembunyikan password':'Tampilkan password'} aria-pressed={showPassword} onClick={()=>setShowPassword(!showPassword)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>{showPassword&&<path d="m4 4 16 16"/>}</svg></button></span></label>{register&&<label className="password-label">Konfirmasi password<span className="password-field"><input type={showConfirmPassword?'text':'password'} placeholder="Ulangi password"/><button className="password-toggle" type="button" aria-label={showConfirmPassword?'Sembunyikan konfirmasi password':'Tampilkan konfirmasi password'} aria-pressed={showConfirmPassword} onClick={()=>setShowConfirmPassword(!showConfirmPassword)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>{showConfirmPassword&&<path d="m4 4 16 16"/>}</svg></button></span></label>}<label className="check"><input type="checkbox"/> <span>{register?'Saya menyetujui syarat dan kebijakan privasi':'Ingat saya di perangkat ini'}</span></label><button className="solid-btn full" onClick={()=>onDone(register?'customer':selectedRole)}>{register?'Daftar sekarang':'Masuk ke akun'} <Icon name="arrow" size={17}/></button><div className="or"><span/> atau <span/></div><button className="demo-btn" onClick={()=>onDone('customer')}>Lihat demo sebagai Nasabah</button><p className="switch-auth">{register?'Sudah memiliki akun?':'Belum punya akun?'} <button onClick={()=>setRegister(!register)}>{register?'Masuk':'Daftar sekarang'}</button></p></div></div></div>
}

function LandingLoader({leaving=false}:{leaving?:boolean}){
  const words=['Selamat Datang.','Wilujeng Sumping.','Sugeng Rawuh.','Welcome.']
  const [firstCard,setFirstCard]=useState(0)
  const [cardLeaving,setCardLeaving]=useState(false)
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const timers:number[]=[]
    words.slice(1).forEach((_,index)=>{
      const switchAt=(index+1)*750
      timers.push(window.setTimeout(()=>setCardLeaving(true),switchAt-350))
      timers.push(window.setTimeout(()=>{setFirstCard(index+1);setCardLeaving(false)},switchAt))
    })
    return ()=>timers.forEach(window.clearTimeout)
  },[])
  return <div className={`landing-loader${leaving?' splash-leaving':''}`} role="status" aria-label="Memuat landing page EcoKarawang">
    <div className="landing-loader-card-wrap" aria-hidden="true">
      {words.map((word,index)=>index<firstCard?null:<div key={word} className={`landing-loader-card-deal${index===firstCard?' is-top':''}${index===firstCard&&(cardLeaving||leaving)?' is-leaving':''}`} data-word-index={index} style={{'--stack-depth':index-firstCard,'--stack-offset':`${(index-firstCard)*4}px`} as React.CSSProperties}>
        <div className="landing-loader-card"><small className="landing-loader-kicker">ECO KARAWANG · BANK SAMPAH DIGITAL</small><span className="landing-loader-greeting">{word}</span><span className="landing-loader-mark"><i/><i/><i/></span></div>
      </div>)}
    </div>
  </div>
}

export default function App() {
  const [view,setView]=useState<'landing'|'auth'|'workspace'>('landing')
  const [workspaceRole,setWorkspaceRole]=useState<WorkspaceRole>('admin')
  const [isLandingLoading,setIsLandingLoading]=useState(true)
  const [isLandingLoaderLeaving,setIsLandingLoaderLeaving]=useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const previousView = useRef<typeof view | null>(null)
  useLayoutEffect(()=>{
    window.scrollTo({top:0,left:0,behavior:'instant'})
  },[view])
  useEffect(()=>{
    if(view!=='landing'){setIsLandingLoading(false);setIsLandingLoaderLeaving(false);return}
    setIsLandingLoading(true)
    setIsLandingLoaderLeaving(false)
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const leaveTimeout=window.setTimeout(()=>setIsLandingLoaderLeaving(true),reducedMotion?0:3000)
    const hideTimeout=window.setTimeout(()=>setIsLandingLoading(false),reducedMotion?250:3800)
    return ()=>{window.clearTimeout(leaveTimeout);window.clearTimeout(hideTimeout)}
  },[view])
  const page=useMemo(()=>view==='landing'?<Landing onEnter={()=>setView('workspace')} onLogin={()=>setView('auth')}/>:view==='auth'?<Auth onDone={(role)=>{setWorkspaceRole(role);setView('workspace')}} onBack={()=>window.location.reload()}/>:<Workspace initialRole={workspaceRole} onHome={()=>window.location.reload()}/>,[view,workspaceRole])
  useGSAP(() => {
    const stage = stageRef.current
    const previous = previousView.current
    previousView.current = view
    if (!stage || previous === null || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const direction = view === 'landing' ? -1 : 1
    gsap.fromTo(stage,
      { autoAlpha: 0, x: direction * 14, y: 6 },
      { autoAlpha: 1, x: 0, y: 0, duration: .42, ease: 'power2.out', clearProps: 'transform' },
    )
  }, { scope: stageRef, dependencies: [view], revertOnUpdate: true })

  return <div className="app-stage" ref={stageRef}>{page}{view==='landing'&&isLandingLoading&&<LandingLoader leaving={isLandingLoaderLeaving}/>}</div>
}

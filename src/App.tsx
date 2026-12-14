import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import ecoHeroCharacter from './assets/eco-hero-mascot.png'
import ecoMascotIntelligence from './assets/eco-mascot-intelligence.png'
import ecoMascotLogin from './assets/eco-mascot-login.png'
import ecoMascotOpenData from './assets/eco-mascot-open-data.png'
import ecoMascotRegister from './assets/eco-mascot-register.png'
import ecoMascotSorting from './assets/eco-mascot-sorting.png'
import ecoMascotDetection from './assets/eco-mascot-detection.png'
import ecoMascotImpact from './assets/eco-mascot-impact.png'
import ecoMascotSavings from './assets/eco-mascot-savings.png'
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
    <img className="logo-emblem" src={publicAsset('unsika-logo.png')} alt="" aria-hidden="true" />
    {!compact && <span><b>RESIKA</b><small>RECYCLE UNSIKA</small></span>}
  </div>
}

const format = new Intl.NumberFormat('id-ID')
const PUBLIC_NAV: [string,string][] = [['/beranda','Beranda'],['/bank-sampah','Bank Sampah'],['/data-lingkungan','Data Lingkungan'],['/dataset','Dataset']]
const PUBLIC_FOOTER_NAV: [string,string][] = [...PUBLIC_NAV,['/tentang','Tentang']]
const ABOUT_NAV: [string,string][] = [['/tentang','Tentang RESIKA'],['/panduan','Panduan Penggunaan'],['/faq','FAQ'],['/kebijakan-data','Kebijakan Data'],['/kebijakan-privasi','Kebijakan Privasi']]
const PUBLIC_PAGE_TITLES: Record<string,string> = Object.fromEntries([...PUBLIC_FOOTER_NAV,...ABOUT_NAV])
const publicHref=(path:string)=>path==='/bank-sampah'&&localStorage.getItem('resika-role')==='customer'?'/dashboard':path==='/bank-sampah'?'/login':path

function PublicNavLinks({activePath,onNavigate}:{activePath:string,onNavigate?:()=>void}){
 const [aboutOpen,setAboutOpen]=useState(false)
 const dropdownRef=useRef<HTMLDetailsElement>(null)
 useEffect(()=>{
  if(!aboutOpen)return
  const closeOutside=(event:PointerEvent)=>{if(!dropdownRef.current?.contains(event.target as Node))setAboutOpen(false)}
  const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==='Escape'){setAboutOpen(false);dropdownRef.current?.querySelector('summary')?.focus()}}
  document.addEventListener('pointerdown',closeOutside)
  document.addEventListener('keydown',closeOnEscape)
  return ()=>{document.removeEventListener('pointerdown',closeOutside);document.removeEventListener('keydown',closeOnEscape)}
 },[aboutOpen])
 const aboutActive=ABOUT_NAV.some(([path])=>path===activePath)
 return <>
  {PUBLIC_NAV.map(([path,label])=><a key={path} href={publicHref(path)} className={path===activePath?'active':''} aria-current={path===activePath?'page':undefined} onClick={onNavigate}>{label}</a>)}
  <details className={`nav-dropdown${aboutOpen?' is-open':''}`} ref={dropdownRef} open={aboutOpen} onToggle={event=>setAboutOpen(event.currentTarget.open)} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setAboutOpen(false)}}>
   <summary className={`nav-dropdown-trigger${aboutActive?' active':''}`}>Tentang <svg className="nav-dropdown-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></summary>
   <div id="about-submenu" className="nav-dropdown-menu" aria-label="Halaman Tentang">{ABOUT_NAV.map(([path,label])=><a key={path} href={path} className={path===activePath?'active':''} aria-current={path===activePath?'page':undefined} onClick={()=>{setAboutOpen(false);onNavigate?.()}}>{label}</a>)}</div>
  </details>
 </>
}

function SiteNavbar({activePath,onLogin}:{activePath:string,onLogin:()=>void}){
 const [islandOpen,setIslandOpen]=useState(false)
 const navRef=useRef<HTMLElement>(null)
 const linksId='primary-links'
 useGSAP(()=>{
  const media=gsap.matchMedia()
  media.add('(min-width: 781px)',()=>{
   const navbar=navRef.current
   if(!navbar)return
   const trigger=ScrollTrigger.create({start:72,end:()=>ScrollTrigger.maxScroll(window)+1,toggleClass:{targets:navbar,className:'nav-island'},invalidateOnRefresh:true,onLeaveBack:()=>setIslandOpen(false)})
   return ()=>trigger.kill()
  })
  return ()=>media.revert()
 },{scope:navRef})
 useEffect(()=>{
  if(!islandOpen)return
  const closeOutside=(event:PointerEvent)=>{
   if(!navRef.current?.contains(event.target as Node))setIslandOpen(false)
  }
  const closeOnEscape=(event:KeyboardEvent)=>{
   if(event.key!=='Escape')return
   setIslandOpen(false)
   requestAnimationFrame(()=>{
    const toggles=navRef.current?.querySelectorAll<HTMLButtonElement>('.island-logo,.island-toggle')
    Array.from(toggles??[]).find(toggle=>toggle.getClientRects().length>0)?.focus()
   })
  }
  document.addEventListener('pointerdown',closeOutside)
  document.addEventListener('keydown',closeOnEscape)
  return ()=>{
   document.removeEventListener('pointerdown',closeOutside)
   document.removeEventListener('keydown',closeOnEscape)
  }
 },[islandOpen])
 return <header ref={navRef} className={`nav${islandOpen?' island-open':''}`}>
  <div className="nav-brand"><Logo light/></div>
  <button className="island-logo" type="button" aria-label={islandOpen?'Tutup navigasi':'Buka navigasi'} aria-expanded={islandOpen} aria-controls={linksId} onClick={()=>setIslandOpen(open=>!open)}><Logo light compact/></button>
  <nav id={linksId} aria-label="Navigasi utama"><PublicNavLinks activePath={activePath} onNavigate={()=>setIslandOpen(false)}/></nav>
  <div className="nav-actions"><button className="text-btn" onClick={onLogin}>Masuk</button><button className="pill-btn" onClick={onLogin}>Daftar <Icon name="arrow" size={16}/></button><button className="island-toggle" type="button" aria-label={islandOpen?'Tutup menu':'Buka menu'} aria-expanded={islandOpen} aria-controls={linksId} onClick={()=>setIslandOpen(open=>!open)}><Icon name={islandOpen?'close':'menu'} size={18}/></button></div>
 </header>
}

function SiteFooter({onLogin,onEnter}:{onLogin:()=>void,onEnter:()=>void}){
 return <footer className="site-footer" id="tentang">
  <section className="footer-promo" aria-label="Ajakan bergabung">
   <div className="footer-promo-copy"><h2>Sampahmu punya<br/><em>cerita baru.</em></h2><p>Mulai pilah, setor, dan lihat dampak baiknya tumbuh bersama.</p></div>
   <img className="footer-mascot" src={ecoMascotSavings} alt="" aria-hidden="true"/>
   <div className="footer-promo-action"><button onClick={onLogin}>Gabung sekarang <Icon name="arrow" size={18}/></button></div>
   <span className="footer-spark" aria-hidden="true"><Icon name="plus" size={48}/></span>
  </section>
  <div className="footer-main">
   <div className="footer-brand"><Logo light/><p>Teknologi untuk Karawang yang lebih hijau, cerdas, dan berkelanjutan.</p><span className="footer-note"><Icon name="leaf" size={16}/> Dampak lokal, masa depan lebih baik.</span></div>
   <nav className="footer-links" aria-label="Navigasi footer">
    <div><b>Jelajahi</b>{PUBLIC_FOOTER_NAV.map(([path,label])=><a href={publicHref(path)} key={path}>{label}</a>)}</div>
    <div><b>Mulai</b><button onClick={onEnter}>Jelajahi dashboard</button><button onClick={onLogin}>Masuk atau daftar</button><a href="/tentang">Tentang platform</a></div>
   </nav>
  </div>
  <div className="footer-bottom"><small>© 2026 RESIKA · Recycle UNSIKA</small><button type="button" onClick={()=>window.scrollTo({top:0,left:0,behavior:'smooth'})}>Kembali ke atas ↑</button></div>
 </footer>
}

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
  const [activeNav, setActiveNav] = useState('beranda')

  useEffect(()=>{
    const sectionIds=['beranda','bank-sampah','environment-data','dataset','tentang']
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
      if (conditions?.reduceMotion) return

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro
        .from('.hero-copy .eyebrow', { autoAlpha: 0, duration: .45 })
        .from('.hero-copy h1', { autoAlpha: 0, y: 24, duration: .65 }, '-=.22')
        .from('.hero-copy h1 .type-char', { autoAlpha: 0, y: 8, stagger: .055, duration: .08, ease: 'none' }, '-=.08')
        .from('.hero-copy>p', { autoAlpha: 0, y: 18, duration: .5 }, '-=.34')
        .from('.hero-actions>*', { autoAlpha: 0, y: 14, stagger: .1, duration: .4 }, '-=.22')
        .from('.trust', { autoAlpha: 0, y: 10, duration: .4 }, '-=.16')
        .from('.hero-visual>img', { autoAlpha: 0, scale: .94, y: 18, duration: .8 }, '-=.7')
        .from('.hero-visual .float-card', { autoAlpha: 0, y: 18, stagger: .12, duration: .45 }, '-=.5')

      const revealGroups = [
        { targets: '.public-stat', trigger: '.public-stats' },
        { targets: '.feature-section .section-head > *', trigger: '.feature-section' },
        { targets: '.feature-card', trigger: '.feature-grid' },
        { targets: '.process-section .section-head > *', trigger: '.process-section' },
        { targets: '.waste-calculator .preview-copy, .waste-calculator .calculator-card', trigger: '.waste-calculator' },
        { targets: '.environment-data-section .preview-copy, .environment-data-section .preview-dashboard', trigger: '.environment-data-section' },
        { targets: '.open-source-intro > *', trigger: '.open-source-intro' },
        { targets: '.environment-intro > *', trigger: '.environment-intro' },
        { targets: '.cta > *', trigger: '.cta' },
        { targets: '.footer-promo', trigger: '.footer-promo' },
        { targets: '.footer-main > *', trigger: '.footer-main' },
      ]

      revealGroups.forEach(({ targets: selector, trigger: triggerSelector }) => {
        const targets = gsap.utils.toArray<HTMLElement>(selector, root)
        const trigger = root.querySelector(triggerSelector)
        if (!targets.length || !trigger) return
        const isFooterReveal = triggerSelector === '.footer-promo' || triggerSelector === '.footer-main'

        gsap.from(targets, {
          autoAlpha: 0,
          y: triggerSelector === '.public-stats' ? 0 : 24,
          duration: .65,
          stagger: triggerSelector === '.public-stats' ? 0 : .1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger,
            start: 'top 88%',
            toggleActions: isFooterReveal ? 'play none none none' : 'play reverse play reverse',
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
          { autoAlpha: 0, y: 16, scale: .98 },
          { autoAlpha: 1, y: 0, scale: 1, duration: .5, stagger: .24, ease: 'power2.out' },
          0,
        )
        sequence.fromTo('.process-step .step-icon',
          { scale: .55, rotation: -24 },
          { scale: 1, rotation: 0, duration: .55, stagger: .32, ease: 'back.out(2)' },
          .18,
        )
      }

      const typingTitles = gsap.utils.toArray<HTMLElement>(
        '.feature-section .section-head h2, .process-section .section-head h2, .waste-calculator .preview-copy h2, .environment-data-section .preview-copy h2, .cta h2, .footer-promo h2',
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
        '.nav .text-btn, .nav .pill-btn, .feature-card, .feature-card button, .preview-copy button, .cta button, .footer-promo-action button, .footer-links a, .public-stat, .process-step, .preview-dashboard, .footer-stamp',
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

  const activePath=activeNav==='environment-data'?'/data-lingkungan':`/${activeNav}`
  return <div className="landing" ref={landingRef}>
    <SiteNavbar activePath={activePath} onLogin={onLogin}/>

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
          <img src={ecoHeroCharacter} alt="Maskot botol plastik bekas yang menumbuhkan tunas dan memegang koin, simbol sampah bernilai"/>
          <div className="float-card fc-one"><span className="icon-tile green"><Icon name="atm"/></span><div><b>Setor Sampah</b><small>Terhubung ATM IoT</small></div><span className="live-dot"></span></div>
          <div className="float-card fc-two"><span className="icon-tile blue"><Icon name="database"/></span><div><b>Data Lingkungan</b><small>Terbuka & transparan</small></div></div>
          <div className="float-card fc-three"><span className="icon-tile purple"><Icon name="chart"/></span><div><b>Analisis & Prediksi</b><small>Ditenagai machine learning</small></div></div>
        </div>
      </section>

      <section className="public-stats">
        {[['1.240','Nasabah terdaftar'],['8.492','Total setoran'],['1,16 tCO₂e','Estimasi emisi tereduksi']].map((s,i)=><div className="public-stat" key={s[1]}><span className={`stat-symbol s${i}`}><Icon name={i===0?'users':i===1?'history':'chart'} size={21}/></span><div><small>{s[1]}</small><b>{s[0]}</b></div></div>)}
      </section>

      <section className="section feature-section" id="bank-sampah">
        <div className="section-head"><div><span className="section-kicker">SATU PLATFORM, TIGA KEKUATAN</span><h2 aria-label="Teknologi yang mengubah cara kita menjaga lingkungan."><span aria-hidden="true">{'Teknologi yang mengubah'.split('').map((char, index) => <span className="type-char" key={`feature-first-${index}`}>{char === ' ' ? '\u00a0' : char}</span>)}</span><br/><span aria-hidden="true">{'cara kita menjaga lingkungan.'.split('').map((char, index) => <span className="type-char" key={`feature-second-${index}`}>{char === ' ' ? '\u00a0' : char}</span>)}</span></h2></div><p>Dari sampah rumah tangga hingga wawasan lingkungan berskala kabupaten, semua saling terhubung.</p></div>
        <div className="feature-grid">
          <FeatureCard num="01" icon="atm" title="Smart Waste Bank" text="Pengelolaan bank sampah digital terintegrasi dengan mesin ATM sampah berbasis IoT." accent="green" mascot={ecoMascotSorting}/>
          <FeatureCard num="02" icon="database" title="Environmental Open Data" text="Akses transparan ke dataset lingkungan Karawang yang mudah dieksplorasi dan digunakan." accent="blue" mascot={ecoMascotOpenData}/>
          <FeatureCard num="03" icon="chart" title="Environmental Intelligence" text="Analisis dampak, estimasi lingkungan, dan prediksi berbasis machine learning." accent="purple" mascot={ecoMascotIntelligence}/>
        </div>
      </section>

      <section className="section process-section">
        <div className="section-head centered"><div><span className="section-kicker">MUDAH DIMULAI</span><h2>Lima langkah untuk dampak nyata.</h2></div></div>
        <div className="process-line"><span className="process-track" aria-hidden="true"/>{[
          ['users','Registrasi','Buat akun nasabah',ecoMascotRegister],
          ['atm','Setor Sampah','Datang ke ECO ATM',ecoMascotSorting],
          ['database','Deteksi Otomatis','Sensor mengenali sampah',ecoMascotDetection],
          ['wallet','Transaksi Tercatat','Saldo masuk otomatis',ecoMascotSavings],
          ['leaf','Dampak Lingkungan','Pantau kontribusimu',ecoMascotImpact],
        ].map(([icon,title,description,mascot],i)=><div className="process-step" key={title}>
          <img className="process-mascot" src={mascot} alt="" aria-hidden="true"/>
          <div className="process-step-top"><span className="step-number">{String(i+1).padStart(2,'0')}</span><span className="step-icon"><Icon name={icon as IconName} size={22}/></span></div>
          <b>{title}</b><small>{description}</small><span className="step-arrow" aria-hidden="true">↗</span>
        </div>)}</div>
      </section>

      <WasteValueCalculator/>
      <section className="saving-cta" aria-labelledby="saving-cta-title">
        <div><span className="section-kicker">BANK SAMPAH RESIKA</span><h2 id="saving-cta-title">Mulai menabung dari sampahmu.</h2><p>Setorkan sampah terpilah, kumpulkan saldo, dan pantau tabunganmu melalui dashboard nasabah.</p></div>
        <a className="primary-btn" href={publicHref('/bank-sampah')}>Mulai menabung <Icon name="arrow" size={18}/></a>
      </section>
      <section className="section data-preview environment-data-section" id="environment-data">
        <div className="preview-copy"><span className="section-kicker">PANTAU LINGKUNGAN</span><h2><span className="environment-title-line">Pantau Karawang.</span><br/><span className="environment-title-line">Pahami dampaknya.</span></h2><p>Lihat ringkasan data terbuka, kondisi lingkungan, dan proyeksi pengelolaan sampah Karawang. Angka di bawah ini masih simulasi untuk pratinjau.</p><button className="dark-btn" onClick={onEnter}>Jelajahi dashboard <Icon name="arrow" size={17}/></button></div>
        <div className="preview-dashboard">
          <div className="mock-top"><span>Ringkasan Lingkungan Karawang</span><i>CONTOH · DATA SIMULASI</i></div>
          <div className="landing-module-labels"><span>PORTAL OPEN DATA</span><span>DASHBOARD LINGKUNGAN</span><span>HASIL PREDIKSI</span></div>
          <div className="mock-kpis"><div><small>Sampah Terkelola</small><b>2.840 <i>kg</i></b><em>↑ 12,4%</em></div><div><small>Reduksi Emisi</small><b>1,16 <i>tCO₂e</i></b><em>Estimasi</em></div><div><small>Kualitas Udara</small><b>42 <i>AQI</i></b><em>Baik · PM2.5 12 µg/m³</em></div></div>
          <div className="mock-chart"><div className="chart-title"><b>Tren Pengumpulan Sampah</b><span><i></i> Aktual <i></i> Target</span></div><Chart/></div>
          <div className="landing-module-details"><article id="dataset"><small>PORTAL OPEN DATA</small><b>Dataset lingkungan Karawang</b><span>Persampahan · Udara · Air · Tutupan lahan</span><em>CSV · JSON · XLSX</em></article><article><small>HASIL PREDIKSI · 30 HARI</small><b>3,09 ton <i>↑ 8,7%</i></b><span>Proyeksi volume sampah · interval kepercayaan 86%</span><em>Estimasi model, bukan data aktual</em></article></div>
          <div className="mock-bottom"><div className="donut"><div><b>68%</b><small>Didaur ulang</small></div></div><div className="mini-map"><Icon name="map" size={50}/><span className="pin p1"></span><span className="pin p2"></span><span className="pin p3"></span><b>12 Kecamatan</b></div></div>
        </div>
      </section>

      <section className="open-source-intro" aria-labelledby="open-source-intro-title">
        <div className="open-source-copy"><span className="section-kicker">OPEN SOURCE DATASET SAMPAH</span><h2 id="open-source-intro-title">Data sampah terbuka untuk semua.</h2><p>Lihat pratinjau dan unduh dataset sampah dalam format CSV. Dataset RESIKA dapat digunakan kembali dengan atribusi sesuai lisensi CC BY 4.0.</p><a className="primary-btn" href="/dataset">Jelajahi dataset <Icon name="arrow" size={18}/></a></div>
        <div className="open-source-visual" aria-hidden="true"><span><Icon name="database" size={30}/><b>DATASET</b></span><i>CSV</i><i>CC BY 4.0</i><i>TERBUKA</i></div>
      </section>
      <section className="environment-intro" aria-labelledby="environment-intro-title">
        <div className="environment-intro-visual" aria-hidden="true"><div><span><Icon name="database"/></span><b>Data historis</b></div><i>→</i><div><span><Icon name="settings"/></span><b>Data mining</b></div><i>→</i><div><span><Icon name="chart"/></span><b>Hasil & prediksi</b></div></div>
        <div className="environment-intro-copy"><span className="section-kicker">DATA LINGKUNGAN</span><h2 id="environment-intro-title">Pahami tren lingkungan Karawang.</h2><p>Data historis sampah diolah dengan metode data mining untuk menampilkan tren, prediksi volume, dan evaluasi model. Lihat hasil pengolahannya di halaman Data Lingkungan.</p><a className="dark-btn" href="/data-lingkungan">Lihat hasil data mining <Icon name="arrow" size={17}/></a></div>
      </section>
    </main>
    <SiteFooter onLogin={onLogin} onEnter={onEnter}/>
  </div>
}

function PublicPage({ path, onLogin, onEnter }: { path:string, onLogin:()=>void, onEnter:()=>void }) {
  const contentRef=useRef<HTMLDivElement>(null)
  useGSAP(()=>{
    const content=contentRef.current
    if(!content||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    gsap.fromTo(content,{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.34,ease:'power2.out',clearProps:'transform,opacity,visibility'})
  },{scope:contentRef,dependencies:[path],revertOnUpdate:true})
  return <div className={`public-page${path==='/dataset'?' dataset-public-page':''}${path==='/tentang'?' about-public-page':''}${path==='/panduan'?' guide-public-page':''}${path==='/faq'?' faq-public-page':''}${path==='/kebijakan-data'||path==='/kebijakan-privasi'?' policy-public-page':''}`}>
    <div className="public-nav-shell"><SiteNavbar activePath={path} onLogin={onLogin}/></div>
    <div className="public-page-content" ref={contentRef}>{path==='/dataset' ? <main className="public-content dataset-route"><PageHead kicker="SATU DATA KARAWANG" title="Dataset" desc="Jelajahi dan manfaatkan dataset lingkungan Karawang secara terbuka."/><OpenData/></main>
    : path==='/bank-sampah' ? <main className="public-content"><PageHead kicker="LAYANAN PENGELOLAAN SAMPAH" title="Bank Sampah Digital" desc="Kelola setoran, pantau saldo, dan lihat dampak lingkungan dari setiap transaksi."/><div className="feature-grid public-feature-grid"><FeatureCard num="01" icon="atm" title="Setor Sampah" text="Setorkan sampah terpilah melalui bank sampah dan ECO ATM terintegrasi." accent="green"/><FeatureCard num="02" icon="wallet" title="Saldo Transparan" text="Pantau nilai setoran dan riwayat transaksi dalam satu akun." accent="blue"/><FeatureCard num="03" icon="leaf" title="Dampak Terukur" text="Lihat kontribusi pengelolaan sampah terhadap lingkungan." accent="purple"/></div><WasteValueCalculator/><button className="primary-btn public-cta" onClick={onLogin}>Mulai sekarang <Icon name="arrow" size={18}/></button></main>
    : path==='/data-lingkungan' ? <main className="public-content"><Intelligence page="Data Lingkungan"/></main>
    : ABOUT_NAV.some(([url])=>url===path)&&path!=='/tentang' ? <AboutSubpage path={path}/>
     : <main className="public-content about-route"><PageHead kicker="TENTANG RESIKA" title="Teknologi untuk Karawang yang lebih hijau." desc="RESIKA menghubungkan pengelolaan bank sampah, data lingkungan, dan partisipasi warga dalam satu ekosistem digital."/><section className="public-info-card about-overview"><span className="section-kicker">RECYCLE UNSIKA</span><h2>Data dan layanan lingkungan, terhubung dalam satu portal.</h2><p>RESIKA membantu warga mengakses layanan bank sampah, memahami informasi lingkungan, dan menggunakan dataset persampahan. Informasi dan angka pratinjau diberi keterangan agar konteks dan sumbernya jelas.</p><a className="primary-btn" href="/dataset">Jelajahi dataset <Icon name="arrow" size={18}/></a></section><section className="about-services" aria-labelledby="about-services-title"><div><span className="section-kicker">LAYANAN PORTAL</span><h2 id="about-services-title">Pilih layanan yang kamu butuhkan.</h2></div><div className="about-service-grid"><a href={publicHref('/bank-sampah')}><span className="icon-tile green"><Icon name="atm"/></span><b>Bank Sampah</b><p>Setor sampah dan pantau tabungan nasabah.</p><span className="about-service-link">Buka layanan <Icon name="arrow" size={15}/></span></a><a href="/data-lingkungan"><span className="icon-tile blue"><Icon name="chart"/></span><b>Data Lingkungan</b><p>Lihat hasil pengolahan data dan prediksi lingkungan.</p><span className="about-service-link">Lihat hasil <Icon name="arrow" size={15}/></span></a><a href="/dataset"><span className="icon-tile purple"><Icon name="database"/></span><b>Dataset Sampah</b><p>Pratinjau dan unduh dataset terbuka dalam format CSV.</p><span className="about-service-link">Jelajahi data <Icon name="arrow" size={15}/></span></a></div></section><section className="about-workflow"><span className="section-kicker">CARA MENGGUNAKAN DATA</span><h2>Dari pencarian sampai pemanfaatan.</h2><ol><li><b>Temukan</b><span>Cari dataset berdasarkan topik atau kategori.</span></li><li><b>Tinjau</b><span>Buka pratinjau dan periksa metadata serta catatan data.</span></li><li><b>Unduh</b><span>Ambil berkas CSV dan gunakan sesuai lisensi yang tercantum.</span></li></ol></section></main>}</div>
    <SiteFooter onLogin={onLogin} onEnter={onEnter}/>
  </div>
}

function AboutSubpage({path}:{path:string}){
  if(path==='/panduan')return <main className="public-content guide-route"><PageHead kicker="PUSAT BANTUAN" title="Panduan Penggunaan" desc="Langkah singkat untuk menemukan, meninjau, dan menggunakan data terbuka RESIKA."/><section className="about-workflow"><span className="section-kicker">ALUR EKSPLORASI DATA</span><h2>Mulai dari kebutuhanmu.</h2><ol><li><b>Cari dataset</b><span>Masukkan kata kunci atau pilih kategori di halaman Dataset.</span></li><li><b>Periksa detail</b><span>Buka pratinjau untuk melihat kolom dan catatan status data.</span></li><li><b>Unduh CSV</b><span>Unduh berkas lalu olah dengan perangkat yang kamu gunakan.</span></li></ol><p className="about-policy-note">Perhatikan keterangan simulasi atau estimasi pada setiap dataset. Data contoh RESIKA bukan data resmi terverifikasi.</p><a className="primary-btn" href="/dataset">Buka Dataset <Icon name="arrow" size={18}/></a></section></main>
 if(path==='/faq')return <FaqPage/>
 if(path==='/kebijakan-data')return <main className="public-content policy-route"><PageHead kicker="TRANSPARANSI DATA" title="Kebijakan Data" desc="Keterangan tentang sumber, status, penggunaan, dan lisensi dataset di RESIKA."/><section className="public-info-card about-policy"><h2>Status dan sumber data</h2><p>Dataset yang tersedia pada pratinjau portal ini berasal dari contoh data aplikasi RESIKA. Angka berstatus simulasi atau estimasi bukan statistik resmi yang telah diverifikasi.</p><h3>Penggunaan dataset</h3><p>File CSV pada katalog menggunakan lisensi CC BY 4.0. Cantumkan atribusi RESIKA saat menggunakan atau membagikan ulang dataset, dan sertakan keterangan status datanya.</p><h3>Pembaruan</h3><p>Tanggal pembaruan ditampilkan pada setiap kartu dataset. Periksa metadata dan status pada pratinjau sebelum memakai data untuk analisis atau keputusan.</p></section></main>
 return <main className="public-content policy-route"><PageHead kicker="TRANSPARANSI PORTAL" title="Kebijakan Privasi" desc="Informasi tentang data akun yang digunakan dalam prototipe RESIKA."/><section className="public-info-card about-policy"><h2>Data akun pada prototipe</h2><p>Alur masuk saat ini merupakan prototipe antarmuka. Aplikasi hanya menyimpan jenis peran yang dipilih di penyimpanan browser untuk membuka tampilan dashboard. Formulir masuk tidak mengirim nama, email, atau kata sandi ke layanan autentikasi.</p><h3>Kelola penyimpanan browser</h3><p>Keluar dari dashboard untuk menghapus penanda sesi RESIKA dari browser. Menghapus data situs pada pengaturan browser juga akan menghapus penyimpanan tersebut.</p><p>Jangan masukkan kata sandi atau informasi pribadi yang sebenarnya pada prototipe ini.</p></section></main>
}

function FaqPage(){
 const [openQuestion,setOpenQuestion]=useState<string|null>(null)
 const questions=[['Apa itu RESIKA?','RESIKA menghubungkan layanan bank sampah dengan informasi lingkungan dan dataset persampahan Karawang.'],['Bagaimana cara mengunduh dataset?','Buka halaman Dataset, pilih dataset untuk melihat pratinjau, lalu tekan Unduh CSV.'],['Apakah semua angka merupakan data resmi?','Tidak. Beberapa angka pada pratinjau adalah simulasi atau estimasi dan diberi keterangan. Periksa status data pada pratinjau sebelum menggunakannya.'],['Bagaimana cara menabung dari sampah?','Masuk ke akun nasabah melalui menu Bank Sampah untuk membuka dashboard dan layanan setoran.']]
 return <main className="public-content faq-route"><PageHead kicker="PUSAT BANTUAN" title="Pertanyaan Umum" desc="Jawaban singkat tentang layanan, dataset, dan informasi lingkungan di RESIKA."/><section className="about-faq" aria-label="Pertanyaan yang sering diajukan">{questions.map(([question,answer],index)=>{const isOpen=openQuestion===question;const answerId=`faq-answer-${index}`;return <article className="about-faq-item" key={question}><button id={`faq-question-${index}`} className="faq-question" type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={()=>setOpenQuestion(isOpen?null:question)}>{question}<span aria-hidden="true">{isOpen?'−':'+'}</span></button><div id={answerId} className={`faq-answer${isOpen?' is-open':''}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={!isOpen}><div><p>{answer}</p></div></div></article>})}</section></main>
}

function WasteValueCalculator(){
 const materials=[{id:'pet',label:'Botol Plastik PET',rate:5000},{id:'cardboard',label:'Kardus Bersih',rate:2500},{id:'aluminum',label:'Kaleng Aluminium',rate:15000},{id:'glass',label:'Botol Kaca',rate:1200}]
 const [materialId,setMaterialId]=useState(materials[0].id)
 const [weight,setWeight]=useState('1')
 const material=materials.find(item=>item.id===materialId)??materials[0]
 const numericWeight=Math.max(0,Number(weight)||0)
 const estimatedValue=Math.round(numericWeight*material.rate)
 const rupiah=new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(estimatedValue)
 return <section className="section data-preview waste-calculator" id="data">
  <div className="preview-copy"><span className="section-kicker">KALKULATOR SAMPAH</span><h2>Hitung nilai<br/>sampahmu.</h2><p>Pilih jenis sampah dan masukkan beratnya untuk melihat perkiraan nilai tukar sebelum kamu menyetor ke ECO-ATM.</p><div className="calculator-reassurance"><Icon name="leaf" size={18}/><span>Lebih mudah memilah, lebih jelas nilai setornya.</span></div></div>
  <div className="calculator-card" aria-labelledby="calculator-title"><div className="calculator-card-head"><span className="icon-tile green"><Icon name="chart" size={21}/></span><div><small>ESTIMASI SETORAN</small><h3 id="calculator-title">Berapa nilai sampahmu?</h3></div><span className="estimate-tag">KALKULATOR</span></div><div className="calculator-inputs"><label htmlFor="waste-material">Jenis sampah<select id="waste-material" value={materialId} onChange={event=>setMaterialId(event.target.value)}>{materials.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}</select></label><label htmlFor="waste-weight">Berat sampah<div className="calculator-weight-input"><input id="waste-weight" type="number" min="0.1" max="1000" step="0.1" value={weight} onChange={event=>setWeight(event.target.value)} inputMode="decimal"/><span>kg</span></div></label></div><div className="calculator-result"><small>PERKIRAAN NILAI TUKAR</small><b>{rupiah}</b><span>{material.label} · {numericWeight.toLocaleString('id-ID',{maximumFractionDigits:1})} kg × Rp {new Intl.NumberFormat('id-ID').format(material.rate)}/kg</span></div><div className="calculator-rate-list"><small>HARGA ACUAN PER KILOGRAM</small><div>{materials.map(item=><button type="button" key={item.id} className={item.id===materialId?'active':''} onClick={()=>setMaterialId(item.id)}><span>{item.label}</span><b>Rp {new Intl.NumberFormat('id-ID').format(item.rate)}</b></button>)}</div></div><p className="calculator-note">Nilai ini merupakan estimasi. Nilai akhir ditentukan dari berat dan kondisi sampah yang diterima ECO-ATM.</p></div>
 </section>
}

function FeatureCard({ num, icon, title, text, accent, mascot }: { num:string, icon:IconName, title:string, text:string, accent:string, mascot?:string }) {
  return <article className={`feature-card ${accent}${mascot?' with-mascot':''}`}>{mascot&&<img className="feature-mascot" src={mascot} alt="" aria-hidden="true"/>}<div className="feature-top"><span className={`icon-tile ${accent}`}><Icon name={icon} size={25}/></span><small>{num}</small></div><h3>{title}</h3><p>{text}</p><button>Pelajari lebih lanjut <Icon name="arrow" size={16}/></button><div className="feature-art"><span></span><span></span><span></span></div></article>
}

function Chart({ purple = false }: { purple?: boolean }) {
  const color=purple?'#7565F5':'#16A36A'
  return <svg viewBox="0 0 600 160" className="line-chart" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor={color} stopOpacity=".26"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient></defs><path className="gridline" d="M0 30H600M0 75H600M0 120H600"/><path className="line-chart-area" d="M0 135 C60 120 75 128 120 98 S205 114 245 73 S330 94 370 57 S450 72 490 38 S550 45 600 15 V160H0Z" fill="url(#area)"/><path className="line-chart-primary" d="M0 135 C60 120 75 128 120 98 S205 114 245 73 S330 94 370 57 S450 72 490 38 S550 45 600 15" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"/><g className="chart-points" fill={color} stroke="#fff" strokeWidth="3"><circle className="chart-point" cx="0" cy="135" r="5"/><circle className="chart-point" cx="120" cy="98" r="5"/><circle className="chart-point" cx="245" cy="73" r="5"/><circle className="chart-point" cx="370" cy="57" r="5"/><circle className="chart-point" cx="490" cy="38" r="5"/><circle className="chart-point" cx="600" cy="15" r="5"/></g><path d="M0 115 C80 108 120 100 180 85 S300 70 360 58 S480 45 600 30" fill="none" stroke="#9BA9A5" strokeWidth="2" strokeDasharray="6 7"/></svg>
}

const adminNav = [
  ['Dashboard','home'],['Manajemen Nasabah','users'],['Jenis & Tarif Sampah','leaf'],['Transaksi Setoran','history'],['Penarikan Dana','wallet'],['Perangkat ATM IoT','atm'],['Analytics & Prediction','chart'],['Laporan','download'],['Pengaturan','settings']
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
      if (!root || isPageLoading) return
      if (!root.querySelector('.page-wrap > .customer-dashboard')) {
        const entranceTargets = root.querySelectorAll<HTMLElement>([
          '.page-wrap > :not(.customer-dashboard) .page-head',
          '.page-wrap > :not(.customer-dashboard) .kpi-grid > .kpi',
          '.page-wrap > :not(.customer-dashboard) .mini-summary > span',
          '.page-wrap > :not(.customer-dashboard) .insight-banner',
          '.page-wrap > :not(.customer-dashboard) .stepper > div',
          '.page-wrap > :not(.customer-dashboard) .dashboard-grid > .card',
          '.page-wrap > :not(.customer-dashboard) .admin-grid > .card',
          '.page-wrap > :not(.customer-dashboard) .intel-grid > .card',
          '.page-wrap > :not(.customer-dashboard) .savings-page > .balance-card',
          '.page-wrap > :not(.customer-dashboard) .savings-grid > .card',
          '.page-wrap > :not(.customer-dashboard) .settings-grid > *',
          '.page-wrap > :not(.customer-dashboard) .deposit-grid > .card',
          '.page-wrap > :not(.customer-dashboard) .transactions-page .filter-bar > *',
          '.page-wrap > :not(.customer-dashboard) .table-card',
          '.page-wrap > :not(.customer-dashboard) .report-grid > .report-card',
          '.page-wrap > :not(.customer-dashboard) .simulation-grid > .card',
          '.page-wrap > :not(.customer-dashboard) .category-grid > .card',
        ].join(', '))
        if (entranceTargets.length) gsap.from(entranceTargets, {
          autoAlpha: 0,
          y: 16,
          duration: .48,
          stagger: .065,
          ease: 'power2.out',
          clearProps: 'transform,opacity,visibility',
        })
      }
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
        autoAlpha: 0, scale: .94, duration: .52, stagger: .1, ease: 'power2.out', clearProps: 'transform,opacity,visibility',
      })
      gsap.fromTo('.page-wrap .progress i, .page-wrap .sensor-list em, .page-wrap .capacity em',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: .64, stagger: .08, ease: 'power2.out', clearProps: 'transform' },
      )
    }, workspaceRef)
    return () => media.revert()
  }, { scope: workspaceRef, dependencies: [page, role, isPageLoading], revertOnUpdate: true })

  return <div className="workspace" ref={workspaceRef}>
    <button className={`sidebar-backdrop ${mobile?'visible':''}`} type="button" aria-label="Tutup menu" tabIndex={mobile?0:-1} onClick={()=>setMobile(false)} />
    <aside className={`sidebar ${mobile?'open':''} ${collapsed?'collapsed':''}`}>
      <div className="side-brand"><Logo light/><button className="sidebar-collapse" title={collapsed?'Perlebar sidebar':'Kecilkan sidebar'} aria-label={collapsed?'Perlebar sidebar':'Kecilkan sidebar'} aria-expanded={!collapsed} onClick={()=>setCollapsed(!collapsed)}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d={collapsed?'M8 4v16':'M10 4v16'}/><path d="M5.5 8h1M5.5 12h1M5.5 16h1"/></svg></button><button className="sidebar-close" aria-label="Tutup menu" onClick={()=>setMobile(false)}><Icon name="close"/></button></div>
      <nav>{nav.map(([label,icon])=><button key={label} title={collapsed?label:undefined} aria-label={label} className={page===label?'active':''} onClick={()=>{navigatePage(label);setMobile(false)}}><Icon name={icon}/><span>{label}</span>{page===label&&<i/>}</button>)}</nav>
      <button className="logout" type="button" title="Keluar dari akun" aria-label="Keluar dari akun" onClick={onHome}><Icon name="logout"/><span>Keluar</span></button>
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
   const sequence=gsap.timeline({defaults:{ease:'power2.out'}})
   sequence.from('.customer-dashboard .kpi',{
    autoAlpha:0,y:16,
    duration:.58,stagger:.075,clearProps:'transform,opacity,visibility',
   })
   sequence.from('.customer-quick-actions .quick-row button',{
    autoAlpha:0,y:14,
    duration:.5,stagger:.08,clearProps:'transform,opacity,visibility',
   },'-=.2')
   sequence.from('.customer-dashboard .dashboard-grid>.card, .customer-dashboard .table-card',{
    autoAlpha:0,y:16,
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

function QrScannerDialog({onClose,onDetected}:{onClose:()=>void,onDetected:(value:string)=>void}){
 const videoRef=useRef<HTMLVideoElement>(null)
 const detectedRef=useRef(onDetected)
 const [message,setMessage]=useState('Mengakses kamera…')
 const [manualCode,setManualCode]=useState('')
 const [error,setError]=useState('')
 detectedRef.current=onDetected
 useEffect(()=>{
  let cancelled=false,frame=0,stream:MediaStream|undefined,checking=false
  const Detector=(window as Window & {BarcodeDetector?:new(options:{formats:string[]})=>{detect:(video:HTMLVideoElement)=>Promise<Array<{rawValue:string}>>}}).BarcodeDetector
  const stop=()=>{if(frame)window.cancelAnimationFrame(frame);stream?.getTracks().forEach(track=>track.stop())}
  if(!Detector){setMessage('Pemindai kamera tidak tersedia. Masukkan kode dari QR secara manual.');return stop}
  navigator.mediaDevices?.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false}).then(async media=>{
   if(cancelled){media.getTracks().forEach(track=>track.stop());return}
   stream=media
   const video=videoRef.current
   if(!video)return
   video.srcObject=media
   await video.play().catch(()=>undefined)
   const detector=new Detector({formats:['qr_code']})
   setMessage('Arahkan kamera ke QR pada ECO-ATM.')
   const scan=async()=>{
    if(cancelled)return
    if(!checking&&video.readyState>=HTMLMediaElement.HAVE_CURRENT_DATA){
     checking=true
     try{const result=await detector.detect(video);if(result[0]?.rawValue){detectedRef.current(result[0].rawValue);return}}
     catch{setMessage('QR belum terbaca. Atur posisi kamera dan coba lagi.')}
     finally{checking=false}
    }
    if(!cancelled)frame=window.requestAnimationFrame(scan)
   }
   frame=window.requestAnimationFrame(scan)
  }).catch(()=>setMessage('Kamera tidak dapat dibuka. Izinkan akses kamera atau masukkan kode QR manual.'))
  return ()=>{cancelled=true;stop()}
 },[])
 const submitManual=(event:React.FormEvent)=>{event.preventDefault();if(!manualCode.trim()){setError('Masukkan kode yang tercantum pada QR.');return}onDetected(manualCode.trim())}
 return <div className="qr-dialog-backdrop" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)onClose()}}><section className="qr-dialog" role="dialog" aria-modal="true" aria-labelledby="qr-dialog-title"><div className="qr-dialog-head"><div><small>HUBUNGKAN ECO-ATM</small><h2 id="qr-dialog-title">Pindai kode QR</h2></div><button type="button" className="qr-dialog-close" aria-label="Tutup pemindai QR" onClick={onClose}><Icon name="close"/></button></div><video ref={videoRef} className="qr-camera" playsInline muted aria-label="Kamera pemindai QR"/><p className="qr-scan-state" aria-live="polite">{message}</p><form className="qr-manual-form" onSubmit={submitManual}><label htmlFor="qr-manual-code">Kode perangkat / hasil pindai</label><div><input id="qr-manual-code" value={manualCode} onChange={event=>{setManualCode(event.target.value);setError('')}} placeholder="Contoh: ECO-ATM-008"/><button type="submit" className="solid-btn">Hubungkan</button></div>{error&&<small role="alert">{error}</small>}</form><button type="button" className="qr-cancel" onClick={onClose}>Batal</button></section></div>
}

function Deposit(){
 const [step,setStep]=useState(0)
 const [scannerOpen,setScannerOpen]=useState(false)
 const [connected,setConnected]=useState(false)
 const [connectionError,setConnectionError]=useState('')
 const connectDevice=(payload:string)=>{
  const normalized=payload.toUpperCase().replace(/[^A-Z0-9]/g,'')
  if(!normalized.includes('ECOATM008')){setConnectionError('QR ini bukan ECO-ATM 008. Pindai QR perangkat kampus atau masukkan kode ECO-ATM-008.');return}
  setConnected(true);setConnectionError('');setScannerOpen(false);setStep(1)
 }
 const stepContent=[['LANGKAH 01 · HUBUNGKAN AKUN','Pindai QR pada ECO-ATM','Arahkan kamera ke kode QR perangkat untuk menghubungkan akun dan memulai sesi setoran.'],['LANGKAH 02 · MASUKKAN SAMPAH','Masukkan sampah satu per satu','Letakkan sampah pada slot ECO-ATM. Setelah selesai, mulai proses deteksi dan penimbangan.'],['LANGKAH 03 · DETEKSI OTOMATIS','Sensor mendeteksi dan menimbang','Jenis sampah dan berat dibaca otomatis oleh sensor perangkat.'],['LANGKAH 04 · KONFIRMASI','Periksa ringkasan setoran','Pastikan jenis sampah, berat, dan estimasi saldo sudah sesuai sebelum mengonfirmasi.'],['LANGKAH 05 · SELESAI','Setoran berhasil dicatat','Saldo akan diperbarui setelah transaksi diverifikasi.']]
 return <><PageHead kicker="SETORAN SAMPAH" title="Terhubung dengan ECO ATM" desc="Ikuti panduan di bawah untuk menyelesaikan setoran sampahmu."><span className="online-pill"><i/> Perangkat online</span></PageHead>
 <div className="stepper">{['Hubungkan Akun','Masukkan Sampah','Deteksi & Timbang','Konfirmasi','Selesai'].map((x,i)=><div className={`${i<step?'done':''} ${i===step?'active':''}`} key={x}><span>{i<step?'✓':i+1}</span><b>{x}</b><small className="step-label-short">{['Hubungkan','Masukkan','Timbang','Konfirmasi','Selesai'][i]}</small></div>)}</div>
 <div className="deposit-grid"><div className="card atm-stage"><div className="atm-mini"><div className="atm-screen"><span></span><b>{step===0?'SCAN QR':step===2?'MEMINDAI':step===4?'SELESAI':'SIAP'}</b><small>ECO-ATM 008</small></div><div className="atm-hole"></div><div className="bottle"><Icon name="leaf" size={44}/></div><i></i></div><div className="atm-stage-copy"><span className="atm-stage-kicker">{stepContent[step][0]}</span><h2>{stepContent[step][1]}</h2><p>{stepContent[step][2]}</p></div></div>
 <div className="card live-panel"><CardTitle title="Status transaksi langsung" sub={connected?'Sesi #SES-250624-0917':'Belum ada sesi aktif'}/>{step===0?<div className="qr-connect-panel"><div className="qr-frame"><span className="qr-corner tl"/><span className="qr-corner tr"/><span className="qr-corner bl"/><Icon name="atm" size={34}/></div><b>Hubungkan akun ke perangkat</b><p>Gunakan kamera untuk memindai QR yang terpasang pada ECO-ATM kampus.</p><button type="button" className="solid-btn full" onClick={()=>{setConnectionError('');setScannerOpen(true)}}><Icon name="search" size={17}/> Buka pemindai QR</button>{connectionError&&<small className="qr-connect-error" role="alert">{connectionError}</small>}<small className="secure-note">Pastikan kode QR berada pada perangkat resmi sebelum memulai transaksi.</small></div>:<><div className="device-select"><span className="icon-tile green"><Icon name="atm"/></span><div><small>PERANGKAT TERPILIH</small><b>ECO ATM 008 · Area Kampus</b><em>Perangkat kampus · ECO-ATM-008</em></div><span className="status success"><i/> Online</span></div>{step===1?<div className="deposit-next-step"><span className="icon-tile blue"><Icon name="leaf"/></span><div><b>Perangkat berhasil terhubung</b><small>Masukkan sampah satu per satu ke slot. Sensor akan mulai bekerja setelah kamu selesai.</small></div><button type="button" className="solid-btn full" onClick={()=>setStep(2)}>Selesai memasukkan sampah <Icon name="arrow" size={17}/></button></div>:step===4?<div className="deposit-complete"><span>✓</span><h3>Setoran berhasil dicatat</h3><p>Estimasi saldo <b>Rp 24.100</b> akan diperbarui setelah transaksi diverifikasi.</p><button type="button" className="outline-btn" onClick={()=>{setConnected(false);setStep(0)}}>Mulai setoran baru</button></div>:<><div className="detection"><div><span className="pulse"></span><small>HASIL DETEKSI TERBARU</small><h3>Botol Plastik PET</h3><p>Akurasi deteksi <b>98,4%</b></p></div><div className="detected-values"><span><small>BERAT TERDETEKSI</small><b>2,40 <i>kg</i></b></span><span><small>ESTIMASI NILAI</small><b>Rp 12.000</b></span></div></div><div className="session-summary"><span><small>Total item</small><b>8 item</b></span><span><small>Total berat</small><b>4,82 kg</b></span><span><small>Estimasi saldo</small><b>Rp 24.100</b></span></div><button type="button" className="solid-btn full" onClick={()=>setStep(step===2?3:4)}>{step===2?'Selesai memasukkan sampah':'Konfirmasi setoran'} <Icon name="arrow" size={17}/></button><small className="secure-note">Data sensor diperbarui secara real-time dan akan diverifikasi sebelum transaksi tercatat.</small></>}</>}</div></div>{scannerOpen&&<QrScannerDialog onClose={()=>setScannerOpen(false)} onDetected={connectDevice}/>}</>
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
 if(admin)return <AdminWithdrawals/>
 return <div className="savings-page"><PageHead kicker="KEUANGAN" title={admin?'Pengajuan Penarikan':'Tabungan & Penarikan'} desc={admin?'Tinjau dan kelola pengajuan penarikan nasabah.':'Kelola saldo hasil setoran sampahmu dengan aman.'}><button className="outline-btn"><Icon name="history" size={17}/> Riwayat penarikan</button></PageHead><div className="balance-card"><div><small>SALDO TABUNGAN TERSEDIA</small><b>Rp 284.500</b><p>Diperbarui 24 Juni 2025, 09:47 WIB</p></div><Icon name="wallet" size={60}/><span></span></div><div className="savings-grid"><div className="card withdrawal"><CardTitle title="Ajukan penarikan" sub="Dana diproses maksimal 2 hari kerja"/><label>Jumlah penarikan<div className="money-input"><span>Rp</span><input value="150.000" readOnly/></div><small>Saldo tersedia Rp 284.500</small></label><label className="dropdown-field">Tujuan pembayaran<NeoDropdown label="Tujuan pembayaran" defaultValue="bca" options={[{value:'bca',label:'Bank BCA · 0871 22•• ••19'},{value:'gopay',label:'GoPay · 0812 •••• 4210'}]}/></label><label>Catatan (opsional)<textarea placeholder="Tambahkan catatan untuk administrator..."/></label><button className="solid-btn full">Ajukan penarikan <Icon name="arrow" size={17}/></button></div><div className="card status-list"><CardTitle title="Status penarikan terbaru"/>{[['Rp 100.000','20 Jun 2025','Selesai'],['Rp 75.000','12 Jun 2025','Disetujui'],['Rp 120.000','28 Mei 2025','Selesai'],['Rp 50.000','14 Mei 2025','Ditolak']].map(x=><div key={x[0]}><span className="icon-tile purple"><Icon name="wallet" size={18}/></span><div><b>{x[0]}</b><small>{x[1]}</small></div><span className={`status ${x[2]==='Ditolak'?'danger':x[2]==='Disetujui'?'pending':'success'}`}><i/>{x[2]}</span></div>)}</div></div></div>
}

function AdminWithdrawals(){
 type Request={id:string,name:string,initials:string,date:string,amount:number,bank:string,account:string,status:'Menunggu'|'Disetujui'|'Ditolak'}
 const [requests,setRequests]=useState<Request[]>([
  {id:'WD-250624-018',name:'Yayan Suherman',initials:'YS',date:'24 Jun 2025 · 09:18',amount:150000,bank:'BCA',account:'•••• 2219',status:'Menunggu'},
  {id:'WD-250624-017',name:'Ayu Ningsih',initials:'AN',date:'24 Jun 2025 · 08:42',amount:75000,bank:'GoPay',account:'•••• 4210',status:'Menunggu'},
  {id:'WD-250623-016',name:'Dedi Setiawan',initials:'DS',date:'23 Jun 2025 · 16:05',amount:250000,bank:'BRI',account:'•••• 6084',status:'Menunggu'},
  {id:'WD-250623-015',name:'Rina Marlina',initials:'RM',date:'23 Jun 2025 · 11:32',amount:100000,bank:'Mandiri',account:'•••• 7742',status:'Disetujui'},
 ])
 const [filter,setFilter]=useState<'Semua'|'Menunggu'|'Diproses'>('Semua')
 const updateRequest=(id:string,status:'Disetujui'|'Ditolak')=>setRequests(current=>current.map(request=>request.id===id?{...request,status}:request))
 const visibleRequests=requests.filter(request=>filter==='Semua'||(filter==='Menunggu'?request.status==='Menunggu':request.status!=='Menunggu'))
 const pending=requests.filter(request=>request.status==='Menunggu').length
 const currency=(amount:number)=>`Rp ${new Intl.NumberFormat('id-ID').format(amount)}`
 return <div className="admin-withdrawals-page"><PageHead kicker="KEUANGAN · ADMINISTRATOR" title="Pengajuan Penarikan" desc="Periksa detail pengajuan nasabah, lalu setujui atau tolak pencairan dana."><button className="outline-btn" onClick={()=>setFilter('Semua')}><Icon name="history" size={17}/> Riwayat pengajuan</button></PageHead><div className="kpi-grid three compact"><Kpi icon="history" title="Menunggu keputusan" value={String(pending)} color="orange" sub="Perlu ditinjau admin"/><Kpi icon="wallet" title="Total diajukan" value={currency(requests.reduce((sum,item)=>sum+item.amount,0))} sub="Pada daftar contoh ini"/><Kpi icon="users" title="Pengajuan diproses" value={String(requests.filter(item=>item.status!=='Menunggu').length)} color="blue" sub="Disetujui atau ditolak"/></div><div className="card admin-withdrawal-card"><div className="admin-withdrawal-toolbar"><div><b>Daftar pengajuan</b><small>{pending} pengajuan menunggu keputusan</small></div><div className="admin-withdrawal-filters" role="group" aria-label="Filter pengajuan">{(['Semua','Menunggu','Diproses'] as const).map(option=><button type="button" key={option} className={filter===option?'active':''} aria-pressed={filter===option} onClick={()=>setFilter(option)}>{option}</button>)}</div></div><div className="admin-withdrawal-list">{visibleRequests.map(request=><article key={request.id}><span className="user-avatar">{request.initials}</span><div className="withdraw-request-person"><b>{request.name}</b><small>{request.id} · {request.date}</small></div><div className="withdraw-request-destination"><small>TUJUAN</small><b>{request.bank} · {request.account}</b></div><div className="withdraw-request-amount"><small>NILAI PENARIKAN</small><b>{currency(request.amount)}</b></div><span className={`status ${request.status==='Menunggu'?'pending':request.status==='Disetujui'?'success':'danger'}`}><i/>{request.status}</span>{request.status==='Menunggu'?<div className="withdraw-request-actions"><button type="button" className="approve-withdrawal" onClick={()=>updateRequest(request.id,'Disetujui')}>Setujui</button><button type="button" className="reject-withdrawal" onClick={()=>updateRequest(request.id,'Ditolak')}>Tolak</button></div>:<small className="withdraw-request-complete">Pengajuan sudah diproses</small>}</article>)}{visibleRequests.length===0&&<p className="withdraw-empty">Tidak ada pengajuan pada filter ini.</p>}</div></div><p className="withdrawal-demo-note">Data di halaman ini merupakan contoh untuk pratinjau fungsi admin.</p></div>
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
 const [maintenance,setMaintenance]=useState(false)
 const [lastSync,setLastSync]=useState('1 menit lalu')
 const [feedback,setFeedback]=useState('')
 const syncDevice=()=>{setLastSync('Baru saja');setFeedback('Sinkronisasi ECO-ATM kampus berhasil diperbarui.')}
 const toggleMaintenance=()=>{setMaintenance(value=>!value);setFeedback(maintenance?'Mode pemeliharaan dinonaktifkan.':'Mode pemeliharaan diaktifkan untuk ECO-ATM kampus.')}
 return <div className="device-monitoring-page campus-device-page"><PageHead kicker="MONITORING PERANGKAT · AREA KAMPUS" title="ECO-ATM Kampus" desc="Pantau kondisi satu perangkat bank sampah yang beroperasi di lingkungan kampus."><span className={`live-badge${maintenance?' maintenance-badge':''}`}><i/> {maintenance?'PEMELIHARAAN':'ONLINE'}</span></PageHead><div className="kpi-grid four compact"><Kpi icon="atm" title="Perangkat terpasang" value="1" sub="ECO-ATM kampus"/><Kpi icon="database" title="Kapasitas terisi" value="64%" delta="36% tersedia" color="blue" sub="Volume wadah saat ini"/><Kpi icon="settings" title="Kondisi sensor" value="Normal" color="purple" sub="Sensor berat dan identifikasi"/><Kpi icon="history" title="Setoran hari ini" value="7" color="orange" sub="Transaksi tercatat"/></div><div className="campus-device-layout"><section className="card campus-device-card"><div className="campus-device-heading"><span className="icon-tile green"><Icon name="atm" size={24}/></span><div><small>IDENTITAS PERANGKAT</small><h2>ECO-ATM-008</h2></div><span className={`status ${maintenance?'pending':'success'}`}><i/>{maintenance?'Pemeliharaan':'Beroperasi'}</span></div><div className="campus-device-info"><span><small>LOKASI</small><b>Area Kampus</b></span><span><small>KONEKSI IoT</small><b>{maintenance?'Dijeda sementara':'Terhubung · Stabil'}</b></span><span><small>SINKRONISASI TERAKHIR</small><b>{lastSync}</b></span></div><div className="campus-capacity"><div><span>Kapasitas wadah</span><b>64% terisi</b></div><i><em style={{width:'64%'}}/></i><small>36% kapasitas masih tersedia</small></div><div className="campus-device-actions"><button className="outline-btn" onClick={syncDevice}><Icon name="history" size={17}/> Sinkronkan perangkat</button><button className={maintenance?'solid-btn':'outline-btn'} onClick={toggleMaintenance}><Icon name="settings" size={17}/>{maintenance?'Akhiri pemeliharaan':'Jadwalkan pemeliharaan'}</button></div>{feedback&&<p className="campus-device-feedback" role="status">{feedback}</p>}</section><section className="card campus-sensor-card"><CardTitle title="Pemeriksaan perangkat" sub="Status sensor dan konektivitas"/><div className="campus-sensor-row"><span className="sensor-check-icon">✓</span><span><b>Sensor berat</b><small>Siap membaca bobot setoran</small></span><em>Normal</em></div><div className="campus-sensor-row"><span className="sensor-check-icon">✓</span><span><b>Sensor identifikasi</b><small>Pengenalan kategori sampah aktif</small></span><em>Aktif</em></div><div className="campus-sensor-row"><span className="sensor-check-icon">✓</span><span><b>Koneksi perangkat</b><small>Jaringan IoT dan sinkronisasi data</small></span><em>{maintenance?'Dijeda':'Stabil'}</em></div><div className="campus-activity"><b>Aktivitas terakhir</b><span><small>09:42</small> Setoran botol PET · 4,8 kg</span><span><small>09:18</small> Setoran kardus · 7,2 kg</span><span><small>08:56</small> Sinkronisasi data berhasil</span></div></section></div></div>
}
type OpenDataset={id:string;category:string;title:string;description:string;updated:string;color:string;headers:string[];rows:string[][]}
const openWasteDatasets:OpenDataset[]=[
 {id:'setoran',category:'Setoran Sampah',title:'Contoh Catatan Setoran Sampah',description:'Contoh catatan transaksi setoran dengan jenis, berat, nilai, dan status.',updated:'24 Jun 2025',color:'green',headers:['id_transaksi','tanggal','jenis_sampah','berat','nilai_setoran','status'],rows:txRows.map(row=>[row[0],row[1],row[2],row[3],row[4],row[5]])},
 {id:'komposisi',category:'Komposisi Sampah',title:'Komposisi Sampah Terkelola',description:'Ringkasan komposisi sampah yang ditampilkan pada pratinjau dashboard RESIKA.',updated:'24 Jun 2025',color:'blue',headers:['jenis_sampah','persentase','berat_kg','status_data'],rows:[['Plastik','38%','1079.2','simulasi'],['Kertas','26%','738.4','simulasi'],['Logam','19%','539.6','simulasi'],['Lainnya','17%','482.8','simulasi']]},
 {id:'tarif',category:'Tarif Sampah',title:'Tarif Acuan Jenis Sampah',description:'Daftar tarif per kilogram yang digunakan pada kalkulator sampah RESIKA.',updated:'20 Jun 2025',color:'purple',headers:['jenis_sampah','kategori','tarif_rupiah_per_kg','status_data'],rows:[['Botol Plastik PET','Plastik','5000','contoh aplikasi'],['Kardus Bersih','Kertas','2500','contoh aplikasi'],['Kaleng Aluminium','Logam','15000','contoh aplikasi'],['Botol Kaca','Kaca','1200','contoh aplikasi']]},
 {id:'prediksi',category:'Prediksi Sampah',title:'Ringkasan Prediksi Volume Sampah',description:'Ringkasan angka historis dan proyeksi pada pratinjau model lingkungan RESIKA.',updated:'18 Jun 2025',color:'orange',headers:['indikator','periode','volume_ton','status_data'],rows:[['Volume terkelola','Historis terakhir','2.84','contoh aplikasi'],['Volume terkelola','Prediksi 30 hari','3.09','estimasi model']]},
]

function OpenData(){
 const [query,setQuery]=useState('')
 const [category,setCategory]=useState('Semua dataset')
 const [sort,setSort]=useState('latest')
 const [selectedId,setSelectedId]=useState<string|null>(null)
 const resultsRef=useRef<HTMLDivElement>(null)
 const categories=['Semua dataset',...openWasteDatasets.map(dataset=>dataset.category)]
 const filtered=openWasteDatasets.filter(dataset=>(category==='Semua dataset'||dataset.category===category)&&`${dataset.title} ${dataset.description} ${dataset.category}`.toLowerCase().includes(query.trim().toLowerCase()))
 const sorted=[...filtered].sort((a,b)=>sort==='name'?a.title.localeCompare(b.title):sort==='oldest'?Date.parse(a.updated)-Date.parse(b.updated):Date.parse(b.updated)-Date.parse(a.updated))
 const selected=openWasteDatasets.find(dataset=>dataset.id===selectedId)
 const download=(dataset:OpenDataset)=>{
  const escape=(value:string)=>`"${value.replace(/"/g,'""')}"`
  const csv=[dataset.headers,...dataset.rows].map(row=>row.map(escape).join(',')).join('\r\n')
  const blob=new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'})
  const url=URL.createObjectURL(blob)
  const link=document.createElement('a')
  link.href=url;link.download=`resika-${dataset.id}.csv`;link.click()
  window.setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
 return <div className="open-data-page"><div className="open-hero"><div><span>OPEN DATA · SAMPAH</span><h1>Dataset sampah<br/>Karawang yang <em>terbuka.</em></h1><p>Lihat isi dataset, temukan data yang dibutuhkan, lalu unduh untuk diolah kembali.</p><form className="dataset-search" role="search" onSubmit={event=>{event.preventDefault();resultsRef.current?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});resultsRef.current?.focus()}}><Icon name="search"/><input value={query} onChange={event=>setQuery(event.target.value)} aria-label="Cari dataset sampah" placeholder="Cari dataset, topik, atau kata kunci..."/><button type="submit">Cari dataset</button></form></div><div className="data-orb"><Icon name="database" size={58}/><span></span><span></span><span></span></div></div>
  <div className="category-chips" role="group" aria-label="Filter kategori dataset">{categories.map(item=><button type="button" key={item} className={category===item?'active':''} aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div>
  <div className="dataset-head" ref={resultsRef} tabIndex={-1}><div><b>Dataset sampah</b><small aria-live="polite">Menampilkan {filtered.length} dari {openWasteDatasets.length} dataset · CSV · Lisensi CC BY 4.0</small></div><label className="dataset-sort">Urutkan<select aria-label="Urutkan dataset" value={sort} onChange={event=>setSort(event.target.value)}><option value="latest">Terbaru</option><option value="oldest">Terlama</option><option value="name">Nama A–Z</option></select></label></div>
  <div className="dataset-grid">{sorted.map(dataset=><article className="card dataset-card" key={dataset.id}><div><span className={`icon-tile ${dataset.color}`}><Icon name="database"/></span><span>{dataset.category}</span></div><h3>{dataset.title}</h3><p>{dataset.description}</p><div className="meta"><span><Icon name="history" size={14}/> Diperbarui {dataset.updated}</span><span><Icon name="download" size={14}/> CSV · {dataset.rows.length} baris</span></div><div className="dataset-actions"><button type="button" aria-expanded={selectedId===dataset.id} onClick={()=>setSelectedId(selectedId===dataset.id?null:dataset.id)}>{selectedId===dataset.id?'Tutup pratinjau':'Lihat dataset'} <Icon name="arrow" size={16}/></button><button type="button" className="dataset-download" onClick={()=>download(dataset)}><Icon name="download" size={15}/> Unduh CSV</button></div></article>)}</div>
  {sorted.length===0&&<div className="card dataset-empty" role="status"><p>Tidak ada dataset yang cocok dengan pencarian atau filter ini.</p><button type="button" className="outline-btn" onClick={()=>{setQuery('');setCategory('Semua dataset')}}>Hapus pencarian dan filter</button></div>}
  {selected&&<section className="card dataset-preview" aria-label={`Pratinjau ${selected.title}`} aria-live="polite"><div className="dataset-preview-head"><div><small>PRATINJAU DATASET · {selected.category.toUpperCase()}</small><h2>{selected.title}</h2><p>{selected.description}</p></div><button className="solid-btn" type="button" onClick={()=>download(selected)}><Icon name="download" size={16}/> Unduh CSV</button></div><div className="table-scroll"><table><thead><tr>{selected.headers.map(header=><th key={header}>{header.replace(/_/g,' ')}</th>)}</tr></thead><tbody>{selected.rows.map((row,index)=><tr key={`${selected.id}-${index}`}>{row.map((value,column)=><td key={`${selected.id}-${index}-${column}`}>{value}</td>)}</tr>)}</tbody></table></div><p className="dataset-license">Lisensi CC BY 4.0 · Data contoh dari pratinjau RESIKA. Angka berstatus simulasi atau estimasi bukan data resmi terverifikasi.</p></section>}
 </div>
}

function Intelligence({page}:{page:string}) {
 const [volume,setVolume]=useState(72),[recycle,setRecycle]=useState(68)
 const intelligenceRef=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  if(!intelligenceRef.current)return
  const motion=gsap.matchMedia()
  motion.add('(prefers-reduced-motion: no-preference)',()=>{
    const sequence=gsap.timeline({defaults:{ease:'power2.out'}})
    sequence.from('.insight-banner',{autoAlpha:0,y:14,duration:.45,clearProps:'transform,opacity,visibility'})
    sequence.from('.intelligence-page .kpi',{autoAlpha:0,y:16,scale:.985,duration:.48,stagger:.06,clearProps:'transform,opacity,visibility'},'-.18')
    sequence.from('.intel-grid>.card',{autoAlpha:0,y:14,duration:.45,stagger:.08,clearProps:'transform,opacity,visibility'},'-.12')
  })
  return ()=>motion.revert()
 },{scope:intelligenceRef,dependencies:[page],revertOnUpdate:true})
 if(page==='Open Data') return <OpenData/>
 if(page==='Simulasi Skenario') return <div className="scenario-page"><PageHead kicker="SCENARIO LAB" title="Simulasi Skenario" desc="Eksplorasi potensi dampak dengan mengubah parameter pengelolaan sampah."><button className="outline-btn">Simpan skenario</button></PageHead><div className="simulation-grid"><div className="card controls"><CardTitle title="Parameter skenario" sub="Sesuaikan nilai untuk melihat proyeksi"/><label className="scenario-control" htmlFor="scenario-volume"><span className="scenario-control-head"><span>Volume pengumpulan</span><b>{volume} <small>ton / bulan</small></b></span><input id="scenario-volume" type="range" min="10" max="120" value={volume} onChange={e=>setVolume(+e.target.value)}/><span className="range-labels"><i>10 ton</i><i>120 ton</i></span></label><label className="scenario-control" htmlFor="scenario-recycle"><span className="scenario-control-head"><span>Persentase daur ulang</span><b>{recycle}<small>%</small></b></span><input id="scenario-recycle" type="range" min="10" max="95" value={recycle} onChange={e=>setRecycle(+e.target.value)}/><span className="range-labels"><i>10%</i><i>95%</i></span></label><div className="composition"><div className="composition-heading"><small>KOMPOSISI SAMPAH</small><span>Komposisi saat ini</span></div><div className="composition-grid">{[['Plastik','38%'],['Kertas','26%'],['Logam','19%'],['Lainnya','17%']].map((x,i)=><span className={`composition-item composition-${i+1}`} key={x[0]}><b>{x[0]}</b><i>{x[1]}</i></span>)}</div></div></div><div className="card projection"><span className="estimate-pill">HASIL PROYEKSI · ESTIMASI</span><h2>Dampak lingkungan skenario</h2><div className="projection-main"><Icon name="leaf" size={38}/><span><small>Estimasi reduksi emisi</small><b>{Math.round(volume*recycle*.018)} ton CO₂e</b><em>per bulan</em></span></div><div className="project-kpis"><span><small>SAMPAH DIDAUR ULANG</small><b>{(volume*recycle/100).toFixed(1)} ton</b></span><span><small>RESIDU DIALIHKAN</small><b>{(volume*(100-recycle)/100).toFixed(1)} ton</b></span><span><small>SETARA POHON</small><b>± {Math.round(volume*recycle*.22)}</b></span></div><p className="methodology-note"><Icon name="bell" size={16}/><span><b>Catatan metodologi</b><small>Hasil merupakan estimasi skenario, bukan pengukuran aktual. Faktor emisi mengacu pada parameter model yang dapat diperbarui.</small></span></p></div></div></div>
 return <div className="intelligence-page" ref={intelligenceRef}><PageHead kicker="ENVIRONMENTAL INTELLIGENCE · DATA MINING" title={page==='Overview Intelligence'?'Intelligence Overview':page} desc={page==='Hasil Data Mining'||page==='Data Lingkungan'?'Hasil pengolahan data historis sampah Karawang menggunakan model machine learning, disertai prediksi dan evaluasi akurasi.':'Analisis historis, estimasi dampak, dan prediksi untuk keputusan lingkungan yang lebih baik.'}><button className="outline-btn"><Icon name="download" size={17}/> Unduh analisis</button></PageHead><div className="insight-banner"><span><Icon name="chart"/></span><div><small>INSIGHT UTAMA · MODEL JUNI 2025</small><b>Volume sampah terkelola diproyeksikan meningkat 8,7% dalam 30 hari.</b><p>Prediksi berbasis pola historis 18 bulan. Interval kepercayaan 86%.</p></div><button>Lihat metodologi</button></div><div className="kpi-grid four"><Kpi icon="leaf" title="Data Historis Terakhir" value="2,84 ton" delta="+12,4%" sub="Pengukuran aktual"/><Kpi icon="chart" title="Prediksi 30 Hari" value="3,09 ton" delta="+8,7%" color="purple" sub="Prediksi ML"/><Kpi icon="leaf" title="Estimasi Reduksi" value="1,16 tCO₂e" color="blue" sub="Estimasi model"/><Kpi icon="database" title="Akurasi Model" value="91,2%" color="orange" sub="MAPE 8,8%"/></div><div className="dashboard-grid intel-grid"><div className="card chart-card span2"><CardTitle title="Historis aktual & prediksi volume sampah" sub="Jan 2024 - Jul 2025"/><div className="chart-legend"><span><i className="green"/> Aktual</span><span><i className="purple"/> Prediksi ML</span><span><i className="gray"/> Interval prediksi</span></div><Chart purple/><div className="prediction-zone">PERIODE PREDIKSI</div></div><div className="card model-card"><CardTitle title="Informasi model"/><span><small>MODEL AKTIF</small><b>Gradient Boosting v2.4</b></span><span><small>DILATIH TERAKHIR</small><b>01 Juni 2025</b></span><div className="metric"><span><b>91,2%</b><small>Akurasi</small></span><span><b>8,8%</b><small>MAPE</small></span></div><p>Prediksi bukan data aktual dan dapat berubah seiring pembaruan data.</p></div></div></div>
}

function Environment(){return <Intelligence page="Estimasi Emisi"/>}
function Reports(){return <div className="reports-page"><PageHead kicker="REPORTING CENTER" title="Laporan & Ekspor Data" desc="Susun laporan operasional dan lingkungan sesuai periode."><button className="outline-btn"><Icon name="history" size={17}/> 1 - 24 Juni 2025</button></PageHead><div className="report-grid">{[['history','Laporan Setoran','Ringkasan transaksi, berat, dan nilai setoran.','green'],['wallet','Laporan Penarikan','Status dan nilai penarikan nasabah.','purple'],['leaf','Koleksi Sampah','Distribusi jenis dan volume pengumpulan.','blue'],['atm','Performa Perangkat','Uptime, kapasitas, dan kesehatan perangkat.','orange'],['chart','Laporan Lingkungan','Estimasi emisi dan indikator kontribusi.','green']].map(r=><div className="card report-card" key={r[1]}><span className={`icon-tile ${r[3]}`}><Icon name={r[0] as IconName}/></span><h3>{r[1]}</h3><p>{r[2]}</p><div><button><Icon name="download" size={16}/> PDF</button><button><Icon name="download" size={16}/> Excel</button></div></div>)}</div></div>}
function Settings({title}:{title:string}){
 const isCustomer=title==='Profil Nasabah'
 const sections=(isCustomer?['Profil & Akun','Notifikasi','Keamanan']:['Profil & Akun','Notifikasi','Keamanan','Hak Akses','Konfigurasi Sistem'])
 const sectionIcons:IconName[]=['user','bell','settings','users','database']
 const [activeSection,setActiveSection]=useState(sections[0])
 const [saved,setSaved]=useState(false)
 const save=()=>{setSaved(true);window.setTimeout(()=>setSaved(false),2600)}
 return <div className="settings-page"><PageHead kicker="KONFIGURASI" title={title} desc="Kelola informasi akun, notifikasi, dan preferensi sistem."><button className="solid-btn" onClick={save}>Simpan perubahan</button></PageHead><div className="settings-grid"><nav className="card settings-nav" aria-label="Halaman pengaturan">{sections.map((name,index)=><button type="button" key={name} className={activeSection===name?'active':''} aria-current={activeSection===name?'page':undefined} onClick={()=>{setActiveSection(name);setSaved(false)}}><Icon name={sectionIcons[index]}/>{name}</button>)}</nav><section className="card settings-form" aria-live="polite">
  {activeSection==='Profil & Akun'&&<><CardTitle title="Informasi profil" sub="Perbarui informasi yang ditampilkan pada akun"/><div className="profile-edit"><span>{isCustomer?'YS':'AR'}</span><button type="button">Ubah foto</button></div><div className="form-grid"><label>Nama lengkap<input defaultValue={isCustomer?'Yayan Suherman':'Aulia Rahman'}/></label><label>Email<input type="email" defaultValue={isCustomer?'yayan.s@email.id':'aulia.rahman@eco.id'}/></label><label>Nomor telepon<input defaultValue={isCustomer?'+62 812 3456 8821':'+62 812 4456 8821'}/></label><label>Peran<input value={isCustomer?'Nasabah':'Super Administrator'} readOnly/></label></div></>}
  {activeSection==='Notifikasi'&&<><CardTitle title="Preferensi notifikasi" sub="Pilih pembaruan yang ingin ditampilkan pada akun"/>{(isCustomer?['Setoran berhasil','Saldo dan penarikan','Program lingkungan','Info ECO ATM']:['Perangkat ATM offline','Pengajuan penarikan baru','Laporan mingguan','Peringatan sinkronisasi']).map((name,index)=><label className="toggle-row" key={name}><span><b>{name}</b><small>{index===2?'Ringkasan dikirim setiap Senin pukul 08.00':'Tampilkan di pusat notifikasi dan email'}</small></span><input type="checkbox" defaultChecked={index!==2}/><i/></label>)}</>}
  {activeSection==='Keamanan'&&<><CardTitle title="Keamanan akun" sub="Atur kata sandi dan perlindungan akun"/><div className="form-grid"><label>Kata sandi saat ini<input type="password" placeholder="Masukkan kata sandi saat ini"/></label><label>Kata sandi baru<input type="password" placeholder="Minimal 8 karakter"/></label><label>Konfirmasi kata sandi baru<input type="password" placeholder="Ulangi kata sandi baru"/></label></div><hr/><label className="toggle-row"><span><b>Verifikasi dua langkah</b><small>Tambahkan lapisan perlindungan saat masuk</small></span><input type="checkbox"/><i/></label></>}
  {activeSection==='Hak Akses'&&<><CardTitle title="Hak akses administrator" sub="Ringkasan peran yang tersedia di platform"/><div className="access-list">{[['Super Administrator','Akses penuh ke konfigurasi dan seluruh data.'],['Operator','Mengelola transaksi, nasabah, dan perangkat.'],['Analis Lingkungan','Mengakses Open Data, analisis, dan prediksi.'],['Nasabah','Mengelola akun dan aktivitas setoran pribadi.']].map(([role,description],index)=><article key={role}><span className={`icon-tile ${['green','blue','purple','orange'][index]}`}><Icon name={index===0?'settings':index===1?'users':index===2?'chart':'user'}/></span><div><b>{role}</b><small>{description}</small></div>{index===0&&<em>Peran Anda</em>}</article>)}</div></>}
  {activeSection==='Konfigurasi Sistem'&&<><CardTitle title="Konfigurasi platform" sub="Informasi umum layanan RESIKA — Recycle UNSIKA"/><div className="form-grid"><label>Nama platform<input defaultValue="RESIKA — Recycle UNSIKA"/></label><label>Email layanan<input type="email" defaultValue="layanan@resika.id"/></label><label>Wilayah operasional<input defaultValue="Kabupaten Karawang"/></label><label>Zona waktu<select defaultValue="Asia/Jakarta"><option value="Asia/Jakarta">WIB · Asia/Jakarta</option><option value="Asia/Makassar">WITA · Asia/Makassar</option><option value="Asia/Jayapura">WIT · Asia/Jayapura</option></select></label></div><hr/><CardTitle title="Status layanan" sub="Ringkasan sistem saat ini"/><div className="system-status"><span><i/> API platform <b>Beroperasi</b></span><span><i/> Sinkronisasi ECO ATM <b>Aktif · 18 dari 21 perangkat</b></span></div></>}
  {saved&&<p className="settings-saved" role="status">Perubahan tersimpan pada pratinjau ini.</p>}
 </section></div></div>
}

function Auth({onDone,onBack,adminMode=false}:{onDone:(role:WorkspaceRole)=>void,onBack:()=>void,adminMode?:boolean}) {
 const [register,setRegister]=useState(false)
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
 return <div className="auth"><div className="auth-art"><button className="back-link" onClick={onBack}>← Kembali ke beranda</button><Logo light/><div className="auth-art-copy"><span className="section-kicker">{adminMode?"PUSAT KENDALI ADMINISTRATOR":"GERAKAN KECIL, DAMPAK BESAR"}</span><h1>{adminMode?<>Kelola operasional<br/><em>RESIKA.</em></>:<>Sampahmu punya<br/><em>nilai lebih.</em></>}</h1><p>{adminMode?"Pantau layanan, data nasabah, dan dampak lingkungan dalam satu dashboard.":"Setor, pantau, dan lihat kontribusimu untuk Karawang yang lebih hijau."}</p><div className="auth-quote"><Icon name={adminMode?"users":"leaf"}/><span><b>{adminMode?"18 / 21":"126,8 kg"}</b><small>{adminMode?"Perangkat ECO-ATM online":"Rata-rata kontribusi nasabah aktif"}</small></span></div></div><img src={register ? ecoMascotRegister : ecoMascotLogin} alt={register ? "Maskot botol RESIKA sedang mengisi formulir pendaftaran" : "Maskot botol RESIKA menyambut pengguna"}/></div><div className="auth-form"><div className="mobile-logo"><Logo/></div><div className="form-inner" ref={authFormRef}><span className="welcome">{adminMode?"PORTAL ADMINISTRATOR":register?"BERGABUNG BERSAMA KAMI":"SELAMAT DATANG KEMBALI"}</span><h2>{adminMode?"Masuk ke dashboard admin":register?"Buat akun nasabah":"Masuk ke akunmu"}</h2><p>{adminMode?"Masuk untuk mengelola operasional RESIKA — Recycle UNSIKA.":register?"Mulai kelola sampah dan lihat dampakmu.":"Lanjutkan kontribusi baikmu untuk lingkungan."}</p>{register&&<label>Nama lengkap<input placeholder="Masukkan nama lengkap"/></label>}<label>Email<input type="email" placeholder="nama@email.com"/></label>{register&&<><label>NIK <em>Opsional</em><input placeholder="16 digit NIK"/></label><label>Nomor telepon<input placeholder="+62 812 3456 7890"/></label></>}<label className="password-label">Password {!register&&<button type="button">Lupa password?</button>}<span className="password-field"><input type={showPassword?'text':'password'} placeholder="Minimal 8 karakter"/><button className="password-toggle" type="button" aria-label={showPassword?'Sembunyikan password':'Tampilkan password'} aria-pressed={showPassword} onClick={()=>setShowPassword(!showPassword)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>{showPassword&&<path d="m4 4 16 16"/>}</svg></button></span></label>{register&&<label className="password-label">Konfirmasi password<span className="password-field"><input type={showConfirmPassword?'text':'password'} placeholder="Ulangi password"/><button className="password-toggle" type="button" aria-label={showConfirmPassword?'Sembunyikan konfirmasi password':'Tampilkan konfirmasi password'} aria-pressed={showConfirmPassword} onClick={()=>setShowConfirmPassword(!showConfirmPassword)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>{showConfirmPassword&&<path d="m4 4 16 16"/>}</svg></button></span></label>}<label className="check"><input type="checkbox"/> <span>{register?'Saya menyetujui syarat dan kebijakan privasi':'Ingat saya di perangkat ini'}</span></label><button className="solid-btn full" onClick={()=>onDone(adminMode?"admin":"customer")}>{adminMode?"Masuk sebagai admin":register?"Daftar sekarang":"Masuk ke akun"} <Icon name="arrow" size={17}/></button>{!adminMode&&<p className="switch-auth">{register?"Sudah memiliki akun?":"Belum punya akun?"} <button onClick={()=>setRegister(!register)}>{register?"Masuk":"Daftar sekarang"}</button></p>}</div></div></div>
}

function LandingLoader({leaving=false}:{leaving?:boolean}){
  return <div className={`landing-loader${leaving?' splash-leaving':''}`} role="status" aria-label="Memuat landing page RESIKA">
    <div className="landing-loader-content">
      <div className="landing-loader-scene" aria-hidden="true">
        <img className="landing-loader-mascot" src={ecoMascotSorting} alt=""/>
      </div>
      <i className="landing-loader-progress" aria-hidden="true"><i/></i>
    </div>
  </div>
}

export default function App() {
  const [currentPath,setCurrentPath]=useState(()=>window.location.pathname.replace(/\/+$/,'')||'/')
  const isAdminRoute=currentPath.startsWith('/admin')
  const isAdminLoginRoute=currentPath==='/admin'||currentPath==='/admin/login'
  const isAdminDashboardRoute=currentPath==='/admin/dashboard'
  const isLoginRoute=currentPath==='/login'
  const isCustomerDashboardRoute=currentPath==='/dashboard'
  const isBankSampahRoute=currentPath==='/bank-sampah'
  const hasCustomerSession=localStorage.getItem('resika-role')==='customer'
  const [view,setView]=useState<'landing'|'auth'|'workspace'>(isAdminLoginRoute||isLoginRoute||isBankSampahRoute&&!hasCustomerSession?'auth':isAdminDashboardRoute||isCustomerDashboardRoute||isBankSampahRoute?'workspace':'landing')
  const [workspaceRole,setWorkspaceRole]=useState<WorkspaceRole>(isAdminRoute?'admin':'customer')
  const [isLandingLoading,setIsLandingLoading]=useState(true)
  const [isLandingLoaderLeaving,setIsLandingLoaderLeaving]=useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const previousView = useRef<typeof view | null>(null)
  const hasPlayedLandingLoader = useRef(view!=='landing')
  const syncRoute=useCallback((nextPath:string)=>{
    setCurrentPath(nextPath)
    if(nextPath==='/login'||nextPath==='/admin'||nextPath==='/admin/login')setView('auth')
    else if(nextPath==='/dashboard'||nextPath==='/admin/dashboard'){
      setWorkspaceRole(nextPath.startsWith('/admin')?'admin':'customer')
      setView('workspace')
    }else setView('landing')
  },[])
  const navigateTo=useCallback((destination:string)=>{
    const target=new URL(destination,window.location.href)
    if(target.origin!==window.location.origin){window.location.assign(target.href);return}
    const nextPath=target.pathname.replace(/\/+$/,'')||'/'
    const nextUrl=`${nextPath}${target.search}${target.hash}`
    if(nextUrl===`${window.location.pathname}${window.location.search}${window.location.hash}`){syncRoute(nextPath);window.scrollTo({top:0,left:0,behavior:'instant'});return}
    window.history.pushState({},'',nextUrl)
    syncRoute(nextPath)
    window.scrollTo({top:0,left:0,behavior:'instant'})
  },[syncRoute])
  useEffect(()=>{
    const restoreRoute=()=>{
      const nextPath=window.location.pathname.replace(/\/+$/,'')||'/'
      syncRoute(nextPath)
      window.scrollTo({top:0,left:0,behavior:'instant'})
    }
    window.addEventListener('popstate',restoreRoute)
    return ()=>window.removeEventListener('popstate',restoreRoute)
  },[syncRoute])
  useEffect(()=>{
    if(isCustomerDashboardRoute&&localStorage.getItem('resika-role')!=='customer')navigateTo('/login')
    if(isBankSampahRoute)navigateTo(localStorage.getItem('resika-role')==='customer'?'/dashboard':'/login')
  },[isCustomerDashboardRoute,isBankSampahRoute,navigateTo])
  useLayoutEffect(()=>{
    if(window.location.hash){
      window.history.replaceState(window.history.state,'',`${window.location.pathname}${window.location.search}`)
    }
    window.scrollTo({top:0,left:0,behavior:'instant'})
  },[view])
  useEffect(()=>{
    if(view!=='landing'){setIsLandingLoading(false);setIsLandingLoaderLeaving(false);return}
    if(hasPlayedLandingLoader.current){setIsLandingLoading(false);setIsLandingLoaderLeaving(false);return}
    hasPlayedLandingLoader.current=true
    setIsLandingLoading(true)
    setIsLandingLoaderLeaving(false)
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const leaveTimeout=window.setTimeout(()=>setIsLandingLoaderLeaving(true),reducedMotion?0:3000)
    const hideTimeout=window.setTimeout(()=>setIsLandingLoading(false),reducedMotion?250:3800)
    return ()=>{window.clearTimeout(leaveTimeout);window.clearTimeout(hideTimeout)}
  },[view])
  const isPublicDetailRoute=Object.prototype.hasOwnProperty.call(PUBLIC_PAGE_TITLES,currentPath)&&currentPath!=='/beranda'&&!isBankSampahRoute
  const page=useMemo(()=>view==='landing'?isPublicDetailRoute?<PublicPage path={currentPath} onLogin={()=>navigateTo('/login')} onEnter={()=>setView('workspace')}/>:<Landing onEnter={()=>setView('workspace')} onLogin={()=>navigateTo('/login')}/>:view==='auth'?<Auth adminMode={isAdminLoginRoute} onDone={(role)=>{localStorage.setItem('resika-role',role);setWorkspaceRole(role);navigateTo(role==='admin'?'/admin/dashboard':'/dashboard')}} onBack={()=>navigateTo(isAdminRoute?'/':'/beranda')}/>:<Workspace initialRole={workspaceRole} onHome={()=>{localStorage.removeItem('resika-role');navigateTo('/beranda')}}/>,[view,workspaceRole,isAdminRoute,isAdminLoginRoute,isPublicDetailRoute,currentPath,navigateTo])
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

  return <div className="app-stage" ref={stageRef} onClick={event=>{
    const target=event.target as Element
    const anchor=target.closest('a[href]') as HTMLAnchorElement|null
    if(!anchor||event.defaultPrevented||anchor.hasAttribute('download')||anchor.target==='_blank'||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
    const href=anchor.getAttribute('href')
    if(!href||href.startsWith('#'))return
    const url=new URL(href,window.location.href)
    if(url.origin!==window.location.origin)return
    event.preventDefault()
    navigateTo(`${url.pathname}${url.search}${url.hash}`)
  }}>{page}{view==='landing'&&!isPublicDetailRoute&&isLandingLoading&&<LandingLoader leaving={isLandingLoaderLeaving}/>}</div>
}

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function useSiteEffects() {
  const location = useLocation()

  useEffect(() => {
    // close mobile nav on route change
    document.body.classList.remove('nav-open')
    const toggle = document.querySelector('.menu-toggle')
    const mobileNav = document.getElementById('mobile-nav')
    if (toggle) {
      toggle.classList.remove('is-open')
      toggle.setAttribute('aria-expanded', 'false')
      toggle.setAttribute('aria-label', 'Open menu')
    }
    if (mobileNav) {
      mobileNav.classList.remove('is-open')
      mobileNav.setAttribute('aria-hidden', 'true')
    }
    const servicesToggle = document.querySelector('.mobile-accordion-trigger')
    const servicesPanel = document.getElementById('mobile-services-panel')
    if (servicesToggle) servicesToggle.setAttribute('aria-expanded', 'false')
    if (servicesPanel) servicesPanel.classList.remove('is-open')
    // scroll to hash or top
    if (location.hash) {
      const id = location.hash.slice(1)
      // wait for page render
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      }, 0)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    const header = document.querySelector('.site-header')
    function handleHeaderScroll() {
      if (!header) return
      header.classList.toggle('scrolled', window.scrollY > 20)
    }
    window.addEventListener('scroll', handleHeaderScroll, { passive: true })
    handleHeaderScroll()

    const menuToggle = document.querySelector('.menu-toggle')
    const mobileNav = document.getElementById('mobile-nav')
    const servicesToggle = document.querySelector('.mobile-accordion-trigger')
    const servicesPanel = document.getElementById('mobile-services-panel')

    function openMobileNav() {
      if (!menuToggle || !mobileNav) return
      menuToggle.classList.add('is-open')
      mobileNav.classList.add('is-open')
      menuToggle.setAttribute('aria-expanded', 'true')
      menuToggle.setAttribute('aria-label', 'Close menu')
      mobileNav.setAttribute('aria-hidden', 'false')
      document.body.classList.add('nav-open')
    }
    function closeMobileNav() {
      if (!menuToggle || !mobileNav) return
      menuToggle.classList.remove('is-open')
      mobileNav.classList.remove('is-open')
      menuToggle.setAttribute('aria-expanded', 'false')
      menuToggle.setAttribute('aria-label', 'Open menu')
      mobileNav.setAttribute('aria-hidden', 'true')
      document.body.classList.remove('nav-open')
    }

    function onToggleClick() {
      if (!menuToggle) return
      if (menuToggle.classList.contains('is-open')) closeMobileNav()
      else openMobileNav()
    }
    function onDocKey(e) {
      if (e.key === 'Escape' && menuToggle && menuToggle.classList.contains('is-open')) {
        closeMobileNav()
        menuToggle.focus()
      }
    }
    let resizeTimer
    function onResize() {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 1120) {
          closeMobileNav()
          if (servicesToggle && servicesPanel) {
            servicesToggle.setAttribute('aria-expanded', 'false')
            servicesPanel.classList.remove('is-open')
          }
        }
      }, 100)
    }
    if (menuToggle) menuToggle.addEventListener('click', onToggleClick)
    document.addEventListener('keydown', onDocKey)
    window.addEventListener('resize', onResize)

    function onServicesClick() {
      if (!servicesToggle || !servicesPanel) return
      const expanded = servicesToggle.getAttribute('aria-expanded') === 'true'
      servicesToggle.setAttribute('aria-expanded', String(!expanded))
      servicesPanel.classList.toggle('is-open', !expanded)
    }
    if (servicesToggle) servicesToggle.addEventListener('click', onServicesClick)

    // close mobile nav when clicking inner links (delegation)
    function onMobileNavClick(e) {
      const a = e.target.closest('a.mobile-nav-link, a.mobile-mega-link')
      if (a) closeMobileNav()
    }
    if (mobileNav) mobileNav.addEventListener('click', onMobileNavClick)

    // Mega menu accessibility
    const megaItems = Array.from(document.querySelectorAll('.nav-item.has-mega'))
    const cleanups = []
    function setMegaOpen(item, open) {
      item.classList.toggle('is-open', open)
      const trigger = item.querySelector('.nav-link[aria-haspopup]')
      if (trigger) trigger.setAttribute('aria-expanded', String(open))
    }
    megaItems.forEach((item) => {
      const trigger = item.querySelector('.nav-link')
      const menu = item.querySelector('.mega-menu')
      if (!trigger || !menu) return
      const onTriggerKey = (e) => {
        if (e.key === 'Escape') { setMegaOpen(item, false); trigger.blur() }
        if (e.key === 'ArrowDown') { e.preventDefault(); setMegaOpen(item, true); const first = menu.querySelector('a'); if (first) first.focus() }
      }
      const onMenuKey = (e) => { if (e.key === 'Escape') { setMegaOpen(item, false); trigger.focus() } }
      const onFocusOut = () => { setTimeout(() => { if (!item.contains(document.activeElement)) setMegaOpen(item, false) }, 0) }
      const onFocusIn = () => setMegaOpen(item, true)
      const onEnter = () => setMegaOpen(item, true)
      const onLeave = () => { if (!item.contains(document.activeElement)) setMegaOpen(item, false) }
      trigger.addEventListener('keydown', onTriggerKey)
      menu.addEventListener('keydown', onMenuKey)
      item.addEventListener('focusout', onFocusOut)
      item.addEventListener('focusin', onFocusIn)
      item.addEventListener('mouseenter', onEnter)
      item.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        trigger.removeEventListener('keydown', onTriggerKey)
        menu.removeEventListener('keydown', onMenuKey)
        item.removeEventListener('focusout', onFocusOut)
        item.removeEventListener('focusin', onFocusIn)
        item.removeEventListener('mouseenter', onEnter)
        item.removeEventListener('mouseleave', onLeave)
      })
    })

    return () => {
      window.removeEventListener('scroll', handleHeaderScroll)
      if (menuToggle) menuToggle.removeEventListener('click', onToggleClick)
      document.removeEventListener('keydown', onDocKey)
      window.removeEventListener('resize', onResize)
      if (servicesToggle) servicesToggle.removeEventListener('click', onServicesClick)
      if (mobileNav) mobileNav.removeEventListener('click', onMobileNavClick)
      cleanups.forEach((fn) => fn())
    }
  }, [])

  useEffect(() => {
    // per-page effects (scroll lines, hero network, process reveal, sliders, active nav)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    // Active nav
    const path = location.pathname.replace(/\/+$/, '') || '/'
    document.querySelectorAll('[data-nav]').forEach((link) => {
      const target = link.getAttribute('data-nav')
      // target stored as "/about" style
      if (target === path) link.classList.add('active')
      else link.classList.remove('active')
    })

    // Scroll-drawn lines
    const linePaths = Array.from(document.querySelectorAll('.scroll-line-path[data-draw="scroll"]'))
    function initScrollLines() {
      linePaths.forEach((path) => {
        let length
        try { length = path.getTotalLength() } catch (e) { return }
        path._lineLength = length
        path.style.strokeDasharray = length
        path.style.strokeDashoffset = length
      })
    }
    function updateScrollLines() {
      if (prefersReduced.matches) { linePaths.forEach((p) => { p.style.strokeDashoffset = 0 }); return }
      const viewportH = window.innerHeight
      linePaths.forEach((path) => {
        const length = path._lineLength
        if (!length) return
        const svg = path.ownerSVGElement
        if (!svg) return
        const rect = svg.getBoundingClientRect()
        const pageProgress = svg.classList.contains('scroll-line-page')
        let progress
        if (pageProgress) {
          const scrollable = Math.max(1, rect.height - viewportH * 0.4)
          progress = (viewportH * 0.6 - rect.top) / scrollable
        } else {
          const start = viewportH * 0.9
          const end = -rect.height * 0.2
          progress = (start - rect.top) / (start - end)
        }
        progress = Math.max(0, Math.min(1, progress))
        path.style.strokeDashoffset = length * (1 - progress)
      })
    }
    let onScrollLines, onResizeLines, onLoadLines
    if (linePaths.length > 0) {
      initScrollLines(); updateScrollLines()
      onScrollLines = () => updateScrollLines()
      onResizeLines = () => { initScrollLines(); updateScrollLines() }
      onLoadLines = () => { initScrollLines(); updateScrollLines() }
      window.addEventListener('scroll', onScrollLines, { passive: true })
      window.addEventListener('resize', onResizeLines)
      window.addEventListener('load', onLoadLines)
    }

    // Hero network
    let heroCleanup = () => {}
    const canvas = document.getElementById('hero-network')
    if (canvas) {
      const ctx = canvas.getContext('2d')
      if (ctx) {
        const hero = canvas.closest('.home-hero') || canvas.parentElement
        const reduced = prefersReduced.matches
        const ORANGE = '#F26B1D'
        const GREEN = '#0F3D2E'
        const LEAF = '#2FA36B'
        const LINK_DIST = 145
        const MOUSE_DIST = 190
        let width = 0, height = 0, dpr = 1, points = [], rafId = null, visible = true
        const mouse = { x: -9999, y: -9999, active: false }
        function buildPoints() {
          const count = Math.max(38, Math.min(92, Math.round((width * height) / 17000)))
          points = []
          for (let i = 0; i < count; i++) {
            const tone = i % 5 === 0 ? GREEN : (i % 3 === 0 ? LEAF : ORANGE)
            points.push({ x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, radius: tone === ORANGE ? 2.6 : 2.2, color: tone, push: 0 })
          }
        }
        function draw() {
          ctx.clearRect(0, 0, width, height)
          for (let i = 0; i < points.length; i++) {
            const a = points[i]
            if (!reduced) {
              a.x += a.vx; a.y += a.vy
              if (a.x < -20) a.x = width + 20
              if (a.x > width + 20) a.x = -20
              if (a.y < -20) a.y = height + 20
              if (a.y > height + 20) a.y = -20
            }
            if (mouse.active) {
              const dx = a.x - mouse.x, dy = a.y - mouse.y, dist = Math.hypot(dx, dy)
              if (dist > 0.1 && dist < MOUSE_DIST) { const force = (1 - dist / MOUSE_DIST) * 1.6; a.x += (dx / dist) * force; a.y += (dy / dist) * force; a.push = Math.max(a.push, 1 - dist / MOUSE_DIST) } else { a.push *= 0.9 }
            } else { a.push *= 0.9 }
            for (let j = i + 1; j < points.length; j++) {
              const b = points[j]
              const d = Math.hypot(a.x - b.x, a.y - b.y)
              if (d < LINK_DIST) {
                const alpha = (1 - d / LINK_DIST) * 0.2
                const boost = Math.max(a.push, b.push) * 0.35
                ctx.strokeStyle = 'rgba(15, 61, 46,' + Math.min(0.5, alpha + boost).toFixed(3) + ')'
                ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
              }
            }
            if (mouse.active) {
              const md = Math.hypot(a.x - mouse.x, a.y - mouse.y)
              if (md < MOUSE_DIST) {
                const alpha = (1 - md / MOUSE_DIST) * 0.35
                ctx.strokeStyle = (a.color === ORANGE ? 'rgba(242,107,29,' : 'rgba(47,163,107,') + alpha.toFixed(3) + ')'
                ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke()
              }
            }
            ctx.globalAlpha = 0.55 + a.push * 0.45
            ctx.fillStyle = a.color
            ctx.beginPath(); ctx.arc(a.x, a.y, a.radius + a.push * 2.2, 0, Math.PI * 2); ctx.fill()
            ctx.globalAlpha = 1
          }
        }
        function loop() { draw(); if (!reduced && visible) rafId = window.requestAnimationFrame(loop) }
        function resize() {
          const rect = hero.getBoundingClientRect()
          width = rect.width; height = rect.height
          dpr = Math.min(window.devicePixelRatio || 1, 2)
          canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr)
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
          buildPoints(); draw()
        }
        const onMove = (e) => { const rect = hero.getBoundingClientRect(); mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; mouse.active = true }
        const onLeave = () => { mouse.active = false; mouse.x = -9999; mouse.y = -9999 }
        let resizeTimer
        const onHeroResize = () => { window.clearTimeout(resizeTimer); resizeTimer = window.setTimeout(resize, 120) }
        hero.addEventListener('pointermove', onMove)
        hero.addEventListener('pointerleave', onLeave)
        window.addEventListener('resize', onHeroResize)
        let io
        if ('IntersectionObserver' in window && !reduced) {
          io = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; if (visible && rafId === null) loop(); else if (!visible && rafId !== null) { window.cancelAnimationFrame(rafId); rafId = null } }, { threshold: 0 })
          io.observe(hero)
        }
        resize(); if (!reduced) loop()
        heroCleanup = () => {
          hero.removeEventListener('pointermove', onMove)
          hero.removeEventListener('pointerleave', onLeave)
          window.removeEventListener('resize', onHeroResize)
          if (io) io.disconnect()
          if (rafId !== null) window.cancelAnimationFrame(rafId)
        }
      }
    }

    // Process timeline reveal
    const processSteps = Array.from(document.querySelectorAll('.process-step'))
    let stepObserver
    if (processSteps.length > 0) {
      if ('IntersectionObserver' in window && !prefersReduced.matches) {
        stepObserver = new IntersectionObserver((entries, obs) => {
          entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target) } })
        }, { threshold: 0.25 })
        processSteps.forEach((step) => stepObserver.observe(step))
      } else {
        processSteps.forEach((step) => step.classList.add('is-visible'))
      }
    }

    // Before/after sliders
    const sliderCleanups = []
    document.querySelectorAll('.ba-slider').forEach((slider) => {
      const range = slider.querySelector('.ba-range')
      if (!range) return
      const sync = () => { slider.style.setProperty('--pos', range.value + '%') }
      range.addEventListener('input', sync); sync()
      sliderCleanups.push(() => range.removeEventListener('input', sync))
    })

    return () => {
      if (onScrollLines) window.removeEventListener('scroll', onScrollLines)
      if (onResizeLines) window.removeEventListener('resize', onResizeLines)
      if (onLoadLines) window.removeEventListener('load', onLoadLines)
      heroCleanup()
      if (stepObserver) stepObserver.disconnect()
      sliderCleanups.forEach((fn) => fn())
    }
  }, [location.pathname])
}

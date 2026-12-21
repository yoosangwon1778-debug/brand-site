import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { smooth, scrollToTarget } from './smoothScroll'
import Header from './components/layout/Header'
import HeroSlider from './components/sections/HeroSlider'
import AboutStats from './components/sections/AboutStats'
import BusinessTabs from './components/sections/BusinessTabs'
import ServiceCarousel from './components/sections/ServiceCarousel'
import CsrZigzag from './components/sections/CsrZigzag'
import VisionBand from './components/sections/VisionBand'
import HistoryCards from './components/sections/HistoryCards'
import Footer from './components/layout/Footer'

const App = () => {
  const { t } = useTranslation()
  const get = (key) => t(key, { returnObjects: true })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ duration: 1.2, autoRaf: true, autoToggle: true })
    smooth.lenis = lenis

    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]')
      if (!link || e.defaultPrevented) return
      const hash = link.getAttribute('href')
      const target = hash === '#' || hash === '#top' ? 0 : document.querySelector(hash)
      if (target === null) return
      e.preventDefault()
      setTimeout(() => scrollToTarget(target), 50)
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      lenis.destroy()
      smooth.lenis = null
    }
  }, [])

  const menus = get('menus')
  const vision = get('vision')
  const footer = get('footer')

  return (
    <>
      <Header
        logo={t('logo')}
        menus={menus}
        menuButtons={vision.buttons}
        copyright={footer.copyright}
      />
      <main>
        <HeroSlider {...get('hero')} />
        <AboutStats {...get('about')} />
        <BusinessTabs {...get('business')} />
        <ServiceCarousel {...get('service')} />
        <CsrZigzag {...get('csr')} />
        <VisionBand {...vision} />
        <HistoryCards {...get('history')} />
      </main>
      <Footer logo={t('logo')} menus={menus} {...footer} />
    </>
  )
}

export default App

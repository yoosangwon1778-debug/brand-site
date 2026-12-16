import React from 'react'
import { useTranslation } from 'react-i18next'
import Header from './components/layout/Header'
import HeroSlider from './components/sections/HeroSlider'
import AboutStats from './components/sections/AboutStats'
import BusinessTabs from './components/sections/BusinessTabs'
import ServiceCarousel from './components/sections/ServiceCarousel'
import CsrZigzag from './components/sections/CsrZigzag'
import VisionBand from './components/sections/VisionBand'
import Container from './components/common/Container'
import Footer from './components/layout/Footer'

const App = () => {
  const { t } = useTranslation()
  const get = (key) => t(key, { returnObjects: true })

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
        <section id="history"><Container>History</Container></section>
      </main>
      <Footer logo={t('logo')} menus={menus} {...footer} />
    </>
  )
}

export default App

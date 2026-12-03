import React from 'react'
import NoticeBar from './components/common/NoticeBar'
import Header from './components/Header/Header'
import HeroSlider from './components/HeroSlider/HeroSlider'
import AboutStats from './components/AboutStats/AboutStats'
import BusinessAccordion from './components/BusinessAccordion/BusinessAccordion'
import ServiceCarousel from './components/ServiceCarousel/ServiceCarousel'
import CsrZigzag from './components/CsrZigzag/CsrZigzag'
import VisionBand from './components/VisionBand/VisionBand'
import HistoryCards from './components/HistoryCards/HistoryCards'
import Footer from './components/Footer/Footer'
import {
  notice,
  logo,
  menus,
  lang,
  hero,
  about,
  business,
  service,
  csr,
  vision,
  history,
  footer,
} from './data/content'

const App = () => {
  return (
    <>
      <Header
        logo={logo}
        menus={menus}
        lang={lang}
        menuButtons={vision.buttons}
        copyright={footer.copyright}
      />
      <main>
        <HeroSlider {...hero} />
        <AboutStats {...about} />
        <BusinessAccordion {...business} />
        <ServiceCarousel {...service} />
        <CsrZigzag {...csr} />
        <VisionBand {...vision} />
        <HistoryCards {...history} />
      </main>
      <Footer logo={logo} menus={menus} {...footer} />
      <NoticeBar text={notice} />
    </>
  )
}

export default App

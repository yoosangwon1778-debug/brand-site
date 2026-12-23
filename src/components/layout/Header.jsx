import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './Header.module.css'
import Container from '../common/Container'
import Logo from '../common/Logo'

const COMPACT = '(max-width: 1279px)'

const LANGS = [
  { code: 'ko', label: 'KOR' },
  { code: 'en', label: 'ENG' },
]

const Header = ({ logo, menus, menuButtons = [], copyright }) => {
  const { t, i18n } = useTranslation()
  const headerRef = useRef(null)
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')
  const [isCompact, setIsCompact] = useState(() => window.matchMedia(COMPACT).matches)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('hero')
      const header = headerRef.current
      if (!hero || !header) {
        setSolid(window.scrollY > 80)
        return
      }
      setSolid(hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const mq = window.matchMedia(COMPACT)
    const onChange = () => {
      setIsCompact(mq.matches)
      if (!mq.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [menuOpen])

  const headerClass = `${styles.header}${menuOpen ? ` ${styles.solid}` : solid ? ` ${styles.light}` : ''}`
  const close = () => setMenuOpen(false)

  const changeLang = (code) => {
    if (code === i18n.resolvedLanguage) return
    const html = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      i18n.changeLanguage(code)
      return
    }
    html.classList.add('lang-fade')
    setTimeout(() => {
      i18n.changeLanguage(code)
      html.classList.remove('lang-fade')
    }, 250)
  }

  const langSwitch = (
    <div className={styles.lang} role="group" aria-label={t('a11y.langGroup')}>
      {LANGS.map((item, i) => (
        <React.Fragment key={item.code}>
          {i > 0 && <span aria-hidden="true">|</span>}
          <button
            type="button"
            className={i18n.resolvedLanguage === item.code ? styles.active : undefined}
            aria-pressed={i18n.resolvedLanguage === item.code}
            onClick={() => changeLang(item.code)}
          >
            {item.label}
          </button>
        </React.Fragment>
      ))}
    </div>
  )

  return (
    <header ref={headerRef} className={headerClass}>
      <Container>
        <div className={styles.inner}>
          <Logo name={logo} />
          <nav className={styles.nav} aria-label={t('a11y.mainNav')}>
            {menus.map((menu) => (
              <a
                key={menu.href}
                href={menu.href}
                className={activeHref === menu.href ? styles.active : undefined}
                aria-current={activeHref === menu.href ? 'location' : undefined}
                onClick={() => setActiveHref(menu.href)}
              >
                {menu.label}
              </a>
            ))}
          </nav>
          <div className={styles.util}>
            {langSwitch}
            <button
              className={`${styles.burger}${menuOpen ? ` ${styles.burgerOpen}` : ''}`}
              type="button"
              aria-label={menuOpen ? t('a11y.menuClose') : t('a11y.menuOpen')}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-hidden={isCompact ? undefined : true}
              tabIndex={isCompact ? 0 : -1}
              onClick={() => isCompact && setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </Container>

      <div id="site-menu" className={`${styles.panel}${menuOpen ? ` ${styles.panelOpen}` : ''}`}>
        <Container>
          <nav className={styles.panelNav} aria-label={t('a11y.fullNav')}>
            {menus.map((menu, i) => (
              <a key={menu.href} href={menu.href} onClick={close} style={{ '--i': i }}>
                {menu.label}
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </nav>
          {menuButtons.length > 0 && (
            <div className={styles.panelBtns}>
              {menuButtons.map((btn, i) => (
                <a
                  key={btn.label}
                  href={btn.href}
                  className={i === 0 ? styles.panelBtnFill : styles.panelBtnLine}
                  onClick={close}
                >
                  {btn.label}
                </a>
              ))}
            </div>
          )}
          <div className={styles.panelFoot}>
            {langSwitch}
            {copyright && <small>{copyright}</small>}
          </div>
        </Container>
      </div>
    </header>
  )
}

export default Header

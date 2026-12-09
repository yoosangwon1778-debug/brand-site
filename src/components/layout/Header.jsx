import React, { useEffect, useState } from 'react'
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
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isCompact, setIsCompact] = useState(() => window.matchMedia(COMPACT).matches)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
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
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const headerClass = `${styles.header}${menuOpen ? ` ${styles.solid}` : solid ? ` ${styles.light}` : ''}`
  const close = () => setMenuOpen(false)

  const langSwitch = (
    <div className={styles.lang} role="group" aria-label={t('a11y.langGroup')}>
      {LANGS.map((item, i) => (
        <React.Fragment key={item.code}>
          {i > 0 && <span aria-hidden="true">|</span>}
          <button
            type="button"
            className={i18n.resolvedLanguage === item.code ? styles.active : undefined}
            aria-pressed={i18n.resolvedLanguage === item.code}
            onClick={() => i18n.changeLanguage(item.code)}
          >
            {item.label}
          </button>
        </React.Fragment>
      ))}
    </div>
  )

  return (
    <header className={headerClass}>
      <Container>
        <div className={styles.inner}>
          <Logo name={logo} />
          <nav className={styles.nav} aria-label={t('a11y.mainNav')}>
            {menus.map((menu) => (
              <a key={menu.href} href={menu.href}>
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

      {menuOpen && (
        <div id="site-menu" className={styles.panel}>
          <Container>
            <nav className={styles.panelNav} aria-label={t('a11y.fullNav')}>
              {menus.map((menu) => (
                <a key={menu.href} href={menu.href} onClick={close}>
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
      )}
    </header>
  )
}

export default Header

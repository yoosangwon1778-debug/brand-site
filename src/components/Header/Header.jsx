import React, { useEffect, useState } from 'react'
import styles from './Header.module.css'
import Container from '../common/Container'
import Logo from '../common/Logo'

const MOBILE = '(max-width: 900px)'

const Header = ({ logo, menus, lang }) => {
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE).matches)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia(MOBILE)
    const onChange = () => {
      setIsMobile(mq.matches)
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
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const headerClass = `${styles.header}${solid || menuOpen ? ` ${styles.solid}` : ''}`

  return (
    <header className={headerClass}>
      <Container>
        <div className={styles.inner}>
          <Logo name={logo} />
          <nav
            id="main-nav"
            className={`${styles.nav}${menuOpen ? ` ${styles.navOpen}` : ''}`}
            aria-label="주요 메뉴"
          >
            {menus.map((menu) => (
              <a key={menu.href} href={menu.href} onClick={() => setMenuOpen(false)}>
                {menu.label}
              </a>
            ))}
          </nav>
          <div className={styles.util}>
            <span className={styles.lang}>{lang}</span>
            <button
              className={`${styles.burger}${menuOpen ? ` ${styles.burgerOpen}` : ''}`}
              type="button"
              aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              aria-hidden={isMobile ? undefined : true}
              tabIndex={isMobile ? 0 : -1}
              onClick={() => isMobile && setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </Container>
    </header>
  )
}

export default Header

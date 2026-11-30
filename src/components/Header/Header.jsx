import React, { useEffect, useState } from 'react'
import styles from './Header.module.css'
import Container from '../common/Container'
import Logo from '../common/Logo'

const MOBILE = '(max-width: 900px)'

const Header = ({ logo, menus, lang }) => {
  // 스크롤이 80px를 넘으면 진한 배경
  const [solid, setSolid] = useState(false)
  // 모바일 메뉴 열림 / 닫힘
  const [menuOpen, setMenuOpen] = useState(false)
  // 지금 화면이 모바일 폭인지 (햄버거는 모바일에서만 동작)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE).matches)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 화면 폭이 바뀌면 isMobile 다시 계산, 데스크톱이 되면 메뉴 닫기
  useEffect(() => {
    const mq = window.matchMedia(MOBILE)
    const onChange = () => {
      setIsMobile(mq.matches)
      if (!mq.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // 메뉴가 열려 있을 때 Esc로 닫기
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // 메뉴가 열리면 헤더 배경도 진하게 (메뉴 글자가 사진 위에 뜨지 않게)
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
            {/* 데스크톱에서는 메뉴가 이미 보여서 햄버거는 모양만 (시안 그대로) */}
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

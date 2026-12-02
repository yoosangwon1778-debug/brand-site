import React from 'react'
import styles from './Footer.module.css'
import Container from '../common/Container'
import Logo from '../common/Logo'

const Footer = ({ logo, menus, familySite, info, copyright, credits, top }) => {
  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <button className={styles.topBtn} type="button" aria-label="맨 위로" onClick={scrollToTop}>
        {top}
      </button>
      <Container>
        <div className={styles.f1}>
          <Logo name={logo} />
          <div className={styles.family}>
            {familySite} <span aria-hidden="true">⌄</span>
          </div>
        </div>
        <nav className={styles.fnav} aria-label="푸터 메뉴">
          {menus.map((menu) => (
            <a key={menu.href} href={menu.href}>{menu.label}</a>
          ))}
        </nav>
        <div className={styles.f3}>
          <p>
            {info.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <p>{copyright}</p>
        </div>
        <p className={styles.credits}>
          {credits.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </Container>
    </footer>
  )
}

export default Footer

import React from 'react'
import { useTranslation } from 'react-i18next'
import styles from './Footer.module.css'
import Container from '../common/Container'
import Logo from '../common/Logo'

const Footer = ({ logo, menus, nav, familySite, info, legal = [], copyright, credits = [], top }) => {
  const { t } = useTranslation()
  const links = nav || menus
  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <button className={styles.topBtn} type="button" aria-label={t('a11y.toTop')} onClick={scrollToTop}>
        {top}
      </button>
      <Container>
        <div className={styles.f1}>
          <Logo name={logo} />
          <div className={styles.family}>
            {familySite} <span aria-hidden="true">⌄</span>
          </div>
        </div>
        <nav className={styles.fnav} aria-label={t('a11y.footerNav')}>
          {links.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <div className={styles.f3}>
          <p className={styles.info}>
            {info.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <ul className={styles.legal}>
            {legal.map((item) => (
              <li key={item.label}>
                <a href={item.href} className={item.strong ? styles.strong : undefined}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.copy}>{copyright}</p>
        {credits.map((line) => (
          <p key={line} className={styles.credits}>{line}</p>
        ))}
      </Container>
    </footer>
  )
}

export default Footer

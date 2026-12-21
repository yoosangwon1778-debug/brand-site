import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './Footer.module.css'
import Container from '../common/Container'
import Logo from '../common/Logo'
import { scrollToTarget } from '../../smoothScroll'

const Footer = ({ logo, menus, nav, familySite, familySites = [], info, legal = [], copyright, credits = [], top }) => {
  const { t } = useTranslation()
  const [familyOpen, setFamilyOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('main > section')
      const header = document.querySelector('header')
      const heroBottom = hero ? hero.offsetHeight - (header ? header.offsetHeight : 0) : 0
      setShowTop(window.scrollY > heroBottom)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = nav || menus
  const scrollToTop = () => scrollToTarget(0)

  return (
    <footer className={styles.footer}>
      <button className={`${styles.topBtn}${showTop ? ` ${styles.show}` : ''}`} type="button" aria-label={t('a11y.toTop')} onClick={scrollToTop}>
        {top}
      </button>
      <Container>
        <div className={styles.f1}>
          <Logo name={logo} />
          <div className={`${styles.familyWrap}${familyOpen ? ` ${styles.open}` : ''}`}>
            <button
              className={styles.family}
              type="button"
              aria-expanded={familyOpen}
              aria-controls="family-list"
              onClick={() => setFamilyOpen(!familyOpen)}
            >
              {familySite} <span aria-hidden="true">⌄</span>
            </button>
            {familyOpen && (
              <ul id="family-list" className={styles.familyList}>
                {familySites.map((site) => (
                  <li key={site}>
                    <a href="#" onClick={(e) => e.preventDefault()}>{site}</a>
                  </li>
                ))}
              </ul>
            )}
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

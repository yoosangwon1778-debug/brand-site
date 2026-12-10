import React from 'react'
import { useTranslation } from 'react-i18next'
import Container from '../common/Container'

const Footer = ({ logo, menus, nav, familySite, info, legal = [], copyright, credits = [], top }) => {
  const { t } = useTranslation()
  const links = nav || menus
  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer>
      <Container>
        <button type="button" aria-label={t('a11y.toTop')} onClick={scrollToTop}>
          {top}
        </button>
        <p>{logo}</p>
        <p>{familySite}</p>
        <nav aria-label={t('a11y.footerNav')}>
          {links.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <p>
          {info.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <ul>
          {legal.map((item) => (
            <li key={item.label}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <p>{copyright}</p>
        {credits.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </Container>
    </footer>
  )
}

export default Footer

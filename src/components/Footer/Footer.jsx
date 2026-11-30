import React from 'react'
import styles from './Footer.module.css'
import Container from '../common/Container'
import Logo from '../common/Logo'

const Footer = ({ logo, menus, familySite, info, copyright, credits, top }) => {
  return (
    <footer className={styles.footer}>
      <button className={styles.topBtn} type="button">{top}</button>
      <Container>
        <div className={styles.f1}>
          <Logo name={logo} />
          <div className={styles.family}>
            {familySite} <span>⌄</span>
          </div>
        </div>
        <nav className={styles.fnav}>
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
        <p className={styles.credits}>{credits}</p>
      </Container>
    </footer>
  )
}

export default Footer

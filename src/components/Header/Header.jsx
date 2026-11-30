import React from 'react'
import styles from './Header.module.css'
import Container from '../common/Container'
import Logo from '../common/Logo'

const Header = ({ logo, menus, lang }) => {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <Logo name={logo} />
          <nav className={styles.nav}>
            {menus.map((menu) => (
              <a key={menu.href} href={menu.href}>{menu.label}</a>
            ))}
          </nav>
          <div className={styles.util}>
            <span className={styles.lang}>{lang}</span>
            <button className={styles.burger} type="button">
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

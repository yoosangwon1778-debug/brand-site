import React from 'react'
import styles from './Logo.module.css'

const Logo = ({ name, href = '#' }) => {
  return (
    <a className={styles.logo} href={href}>
      <i className={styles.mark} aria-hidden="true"></i>
      {name}
    </a>
  )
}

export default Logo

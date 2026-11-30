import React from 'react'
import styles from './Logo.module.css'

// 로고: 연두 + 흰 막대 도형 + 글자 (헤더 · 푸터에서 같이 씀)
const Logo = ({ name, href = '#' }) => {
  return (
    <a className={styles.logo} href={href}>
      <i className={styles.mark} aria-hidden="true"></i>
      {name}
    </a>
  )
}

export default Logo

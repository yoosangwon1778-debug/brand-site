import React from 'react'
import styles from './Button.module.css'

// 알약 모양 링크 버튼. variant: 'outline'(기본) · 'white' · 'outlineLight'
const Button = ({ href = '#', variant = 'outline', children }) => {
  return (
    <a className={`${styles.btn} ${styles[variant]}`} href={href}>
      {children}
    </a>
  )
}

export default Button

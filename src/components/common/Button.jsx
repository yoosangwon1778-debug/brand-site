import React from 'react'
import styles from './Button.module.css'

const Button = ({ href = '#', variant = 'outline', children }) => {
  return (
    <a className={`${styles.btn} ${styles[variant]}`} href={href}>
      {children}
    </a>
  )
}

export default Button

import React from 'react'
import styles from './Eyebrow.module.css'

const Eyebrow = ({children, light=false}) => {
  return (
    <p className={`${styles.eyebrow}${light ? ` ${styles.light}` : ''}`}>
      {children}
    </p>
  )
}

export default Eyebrow

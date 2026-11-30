import React from 'react'
import styles from './ImageSlot.module.css'

const ImageSlot = ({ src, alt = '', ratio, className = '' }) => {
  return (
    <div
      className={`${styles.slot} ${ratio ? styles.ratio : styles.fill} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {src && <img className={styles.img} src={src} alt={alt} />}
    </div>
  )
}

export default ImageSlot

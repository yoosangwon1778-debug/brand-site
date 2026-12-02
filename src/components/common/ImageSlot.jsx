import React, { useState } from 'react'
import styles from './ImageSlot.module.css'

const ImageSlot = ({ src, alt = '', ratio, className = '' }) => {
  const [failed, setFailed] = useState(false)
  const showImage = src && !failed

  return (
    <div
      className={`${styles.slot} ${ratio ? styles.ratio : styles.fill} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      aria-hidden={showImage ? undefined : true}
    >
      {showImage && (
        <img className={styles.img} src={src} alt={alt} onError={() => setFailed(true)} />
      )}
    </div>
  )
}

export default ImageSlot

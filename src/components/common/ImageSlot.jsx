import React, { useState } from 'react'
import styles from './ImageSlot.module.css'

// 사진 자리. src가 없거나 못 불러오면 회색 상자만 보여 줌 (크기는 그대로)
// ratio를 주면 그 비율로, 안 주면 부모 상자를 꽉 채움 (부모에 position 필요)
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

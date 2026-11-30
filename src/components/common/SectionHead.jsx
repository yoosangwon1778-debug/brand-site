import React from 'react'
import styles from './SectionHead.module.css'
import Eyebrow from './Eyebrow'


const SectionHead = ({ eyebrow, title, more }) => {
  const lines = Array.isArray(title) ? title : [title]

  return (
    <div className={styles.head}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={styles.title}>
          {lines.map((line) => (
            <span key={line} className={styles.line}>{line}</span>
          ))}
        </h2>
      </div>
      {more && (
        <a className={styles.more} href={more.href}>{more.label}</a>
      )}
    </div>
  )
}

export default SectionHead

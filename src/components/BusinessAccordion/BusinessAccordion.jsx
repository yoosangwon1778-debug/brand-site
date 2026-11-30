import React, { useState } from 'react'
import styles from './BusinessAccordion.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import ImageSlot from '../common/ImageSlot'

// 책장: 선반에 꽂힌 책등 5권. hover · click · 키보드 포커스로 한 권만 꺼내져 펼쳐짐
const BusinessAccordion = ({ eyebrow, title, more, items }) => {
  const [open, setOpen] = useState(0)

  const onKeyDown = (e, i) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setOpen(i)
    }
  }

  return (
    <section className={styles.biz} id="biz">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} more={more} />
        <div className={styles.shelf}>
          {items.map((item, i) => {
            const isOpen = i === open
            return (
              <div
                key={item.no}
                className={`${styles.item}${isOpen ? ` ${styles.open}` : ''}`}
                style={{ background: item.spine }}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-label={`${item.no} ${item.title}`}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <ImageSlot src={item.image.src} alt={item.image.alt} className={styles.photo} />
                <span className={styles.no}>{item.no}</span>
                <div className={styles.txt}>
                  <small>{item.en}</small>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default BusinessAccordion

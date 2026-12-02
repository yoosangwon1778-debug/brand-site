import React, { useState } from 'react'
import styles from './BusinessAccordion.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import ImageSlot from '../common/ImageSlot'
import FadeUp from '../common/FadeUp'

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
        <FadeUp className={styles.shelf}>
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
                  <h3>
                    {item.title.split(' ').map((word) => (
                      <span key={word}>{word}</span>
                    ))}
                  </h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            )
          })}
        </FadeUp>
      </Container>
    </section>
  )
}

export default BusinessAccordion

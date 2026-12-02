import React, { useState } from 'react'
import styles from './ServiceCarousel.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import ImageSlot from '../common/ImageSlot'
import FadeUp from '../common/FadeUp'

const pad = (n) => String(n).padStart(2, '0')

const ServiceCarousel = ({ eyebrow, title, tagLabel, cards, startIndex = 0 }) => {
  const total = cards.length
  const [current, setCurrent] = useState(startIndex)

  const placeOf = (i) => {
    const d = (i - current + total) % total
    if (d === 0) return styles.center
    if (d === 1) return styles.right
    return styles.left
  }

  return (
    <section className={styles.service} id="service">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} />
      </Container>

      <FadeUp className={styles.carousel}>
        {cards.map((card, i) => (
          <div
            key={card.title}
            className={`${styles.card} ${placeOf(i)}`}
            aria-hidden={i !== current}
            onClick={i !== current ? () => setCurrent(i) : undefined}
          >
            <ImageSlot src={card.image.src} alt={card.image.alt} />
            <span className={styles.tag}>{tagLabel} {pad(i + 1)}</span>
            <div className={styles.desc}>
              <b>{card.title}</b>
              {card.desc}
            </div>
          </div>
        ))}
        <button
          className={`${styles.navBtn} ${styles.prev}`}
          type="button"
          aria-label="이전"
          onClick={() => setCurrent((current - 1 + total) % total)}
        >
          ←
        </button>
        <button
          className={`${styles.navBtn} ${styles.next}`}
          type="button"
          aria-label="다음"
          onClick={() => setCurrent((current + 1) % total)}
        >
          →
        </button>
      </FadeUp>

      <div className={styles.dots} aria-hidden="true">
        {cards.map((card, i) => (
          <span key={card.title} className={i === current ? styles.on : ''}></span>
        ))}
      </div>
    </section>
  )
}

export default ServiceCarousel

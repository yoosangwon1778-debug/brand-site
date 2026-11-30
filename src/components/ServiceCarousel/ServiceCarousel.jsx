import React from 'react'
import styles from './ServiceCarousel.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import ImageSlot from '../common/ImageSlot'

const ServiceCarousel = ({ eyebrow, title, cards, startIndex = 0 }) => {
  const total = cards.length

  const placeOf = (i) => {
    const d = (i - startIndex + total) % total
    if (d === 0) return styles.center
    if (d === 1) return styles.right
    return styles.left
  }

  return (
    <section className={styles.service} id="service">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} />
      </Container>

      <div className={styles.carousel}>
        {cards.map((card, i) => (
          <div key={card.title} className={`${styles.card} ${placeOf(i)}`}>
            <ImageSlot src={card.image.src} alt={card.image.alt} />
            <span className={styles.tag}>{card.title}</span>
            <div className={styles.desc}>
              <b>{card.title}</b>
              {card.desc}
            </div>
          </div>
        ))}
        <button className={`${styles.navBtn} ${styles.prev}`} type="button">←</button>
        <button className={`${styles.navBtn} ${styles.next}`} type="button">→</button>
      </div>

      <div className={styles.dots}>
        {cards.map((card, i) => (
          <span key={card.title} className={i === startIndex ? styles.on : ''}></span>
        ))}
      </div>
    </section>
  )
}

export default ServiceCarousel

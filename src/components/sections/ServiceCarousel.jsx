import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './ServiceCarousel.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import ImageSlot from '../common/ImageSlot'
import FadeUp from '../common/FadeUp'

const pad = (n) => String(n).padStart(2, '0')

const AUTO = '(max-width: 1279px)'

const ServiceCarousel = ({ eyebrow, title, tagLabel, cards, startIndex = 0 }) => {
  const { t } = useTranslation()
  const total = cards.length
  const [current, setCurrent] = useState(startIndex)
  const [playing, setPlaying] = useState(
    () =>
      window.matchMedia(AUTO).matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => setCurrent((i) => (i + 1) % total), 5000)
    return () => clearTimeout(id)
  }, [current, playing, total])

  const placeOf = (i) => {
    const d = (i - current + total) % total
    if (d === 0) return styles.center
    if (d === 1) return styles.right
    if (d === total - 1) return styles.left
    return d <= total / 2 ? styles.hideRight : styles.hideLeft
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
            <span className={styles.tag}>
              <span className={styles.tagNo}>{tagLabel} {pad(i + 1)}</span>
              <span className={styles.tagName}>{card.title}</span>
            </span>
            <div className={styles.desc}>
              <span className={styles.descNo}>{tagLabel} {pad(i + 1)}</span>
              <b>{card.title}</b>
              {card.desc}
            </div>
          </div>
        ))}
        <button
          className={`${styles.navBtn} ${styles.prev}`}
          type="button"
          aria-label={t('a11y.prev')}
          onClick={() => setCurrent((current - 1 + total) % total)}
        >
          ←
        </button>
        <button
          className={`${styles.navBtn} ${styles.next}`}
          type="button"
          aria-label={t('a11y.next')}
          onClick={() => setCurrent((current + 1) % total)}
        >
          →
        </button>
      </FadeUp>

      <div className={styles.dots}>
        {cards.map((card, i) => (
          <span key={card.title} className={i === current ? styles.on : ''} aria-hidden="true"></span>
        ))}
        <button
          className={styles.pause}
          type="button"
          aria-label={playing ? t('a11y.autoPause') : t('a11y.autoPlay')}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? '❚❚' : '▶'}
        </button>
      </div>

      <p className={styles.caption} aria-live="polite">{cards[current].desc}</p>
    </section>
  )
}

export default ServiceCarousel

import React, { useEffect, useState } from 'react'
import styles from './HeroSlider.module.css'
import Container from '../common/Container'
import Eyebrow from '../common/Eyebrow'
import ImageSlot from '../common/ImageSlot'

const pad = (n) => String(n).padStart(2, '0')

const Icon = ({ name }) => {
  const paths = {
    pause: 'M6 4v8M10 4v8',
    play: 'M5 3.5v9l7-4.5z',
    prev: 'M10 3 5 8l5 5',
    next: 'M6 3l5 5-5 5',
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

const HeroSlider = ({ eyebrow, title, desc, slides, scroll }) => {
  const total = slides.length
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const go = (n) => setIndex((n + total) % total)

  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % total), 5000)
    return () => clearTimeout(id)
  }, [index, playing, total])

  return (
    <section className={styles.hero} aria-roledescription="carousel" aria-label="메인 슬라이드">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`${styles.slide}${i === index ? ` ${styles.on}` : ''}`}
          aria-hidden={i !== index}
        >
          <ImageSlot src={slide.src} alt={slide.alt} />
        </div>
      ))}

      <div className={styles.copy}>
        <Container>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className={styles.title}>
            {title.map((line) => (
              <span key={line} className={styles.line}>{line}</span>
            ))}
          </h1>
          <p className={styles.desc}>
            {desc.map((line) => (
              <span key={line} className={styles.line}>{line}</span>
            ))}
          </p>
        </Container>
      </div>

      <div className={styles.ctrl}>
        <Container>
          <div className={styles.ctrlInner}>
            <span className={styles.count} aria-live="polite">
              {pad(index + 1)} <small>/ {pad(total)}</small>
            </span>
            <span className={styles.bar} aria-hidden="true">
              <i className={styles.barFill} style={{ width: `${((index + 1) / total) * 100}%` }}></i>
            </span>
            <button
              className={styles.circle}
              type="button"
              aria-label={playing ? '일시정지' : '재생'}
              onClick={() => setPlaying(!playing)}
            >
              <Icon name={playing ? 'pause' : 'play'} />
            </button>
            <button className={`${styles.circle} ${styles.step}`} type="button" aria-label="이전" onClick={() => go(index - 1)}>
              <Icon name="prev" />
            </button>
            <button className={`${styles.circle} ${styles.step}`} type="button" aria-label="다음" onClick={() => go(index + 1)}>
              <Icon name="next" />
            </button>
            <span className={styles.scroll}>{scroll}</span>
          </div>
        </Container>
      </div>
    </section>
  )
}

export default HeroSlider

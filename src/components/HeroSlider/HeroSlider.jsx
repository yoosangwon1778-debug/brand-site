import React, { useEffect, useState } from 'react'
import styles from './HeroSlider.module.css'
import Container from '../common/Container'
import Eyebrow from '../common/Eyebrow'
import ImageSlot from '../common/ImageSlot'

const pad = (n) => String(n).padStart(2, '0')

const HeroSlider = ({ eyebrow, title, desc, slides, scroll }) => {
  const total = slides.length
  const [index, setIndex] = useState(0)
  // 모션 줄이기를 켠 사용자는 자동 슬라이드를 멈춘 채로 시작
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  const go = (n) => setIndex((n + total) % total)

  // 5초마다 다음 장. 버튼으로 넘기면 index가 바뀌어 타이머도 처음부터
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
              {playing ? '❚❚' : '▶'}
            </button>
            <button className={styles.circle} type="button" aria-label="이전" onClick={() => go(index - 1)}>
              ‹
            </button>
            <button className={styles.circle} type="button" aria-label="다음" onClick={() => go(index + 1)}>
              ›
            </button>
            <span className={styles.scroll}>{scroll}</span>
          </div>
        </Container>
      </div>
    </section>
  )
}

export default HeroSlider

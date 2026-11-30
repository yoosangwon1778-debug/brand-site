import React from 'react'
import styles from './HeroSlider.module.css'
import Container from '../common/Container'
import Eyebrow from '../common/Eyebrow'
import ImageSlot from '../common/ImageSlot'

const HeroSlider = ({ eyebrow, title, desc, slides, scroll }) => {
  const slide = slides[0]

  return (
    <section className={styles.hero}>
      <div className={styles.slide}>
        <ImageSlot src={slide.src} alt={slide.alt} />
      </div>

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
            <span className={styles.count}>
              01 <small>/ 0{slides.length}</small>
            </span>
            <span className={styles.bar}>
              <i className={styles.barFill}></i>
            </span>
            <button className={styles.circle} type="button">❚❚</button>
            <button className={styles.circle} type="button">‹</button>
            <button className={styles.circle} type="button">›</button>
            <span className={styles.scroll}>{scroll}</span>
          </div>
        </Container>
      </div>
    </section>
  )
}

export default HeroSlider

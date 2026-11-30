import React from 'react'
import styles from './VisionBand.module.css'
import Container from '../common/Container'
import Button from '../common/Button'

// 야경 건물 높이 (장식이라 content.js가 아니라 여기에 둠)
const buildings = [46, 70, 38, 84, 56, 64, 40, 76, 50, 88, 44, 60]

// 광화문글판: 밤하늘 · 달 · 야경 위에 걸린 큰 글판
const VisionBand = ({ tag, en, title, values, buttons }) => {
  return (
    <section className={styles.band} id="vision">
      <div className={styles.moon} aria-hidden="true"></div>
      <div className={styles.skyline} aria-hidden="true">
        {buildings.map((h, i) => (
          <span key={i} style={{ height: `${h}%` }}></span>
        ))}
      </div>

      <Container>
        <div className={styles.inner}>
          <div className={styles.board}>
            <span className={styles.tag}>{tag}</span>
            <p className={styles.en}>{en}</p>
            <h2 className={styles.title}>{title}</h2>
            <ul className={styles.values}>
              {values.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
          <div className={styles.btns}>
            {buttons.map((btn) => (
              <Button key={btn.label} href={btn.href} variant={btn.variant}>
                {btn.label}
              </Button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default VisionBand

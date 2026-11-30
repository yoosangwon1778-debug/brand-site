import React from 'react'
import styles from './AboutStats.module.css'
import Container from '../common/Container'
import Eyebrow from '../common/Eyebrow'
import Button from '../common/Button'

const AboutStats = ({ eyebrow, title, button, paragraphs, stats, note }) => {
  return (
    <section className={styles.about} id="about">
      <Container>
        <div className={styles.top}>
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className={styles.title}>
              {title.map((line) => (
                <span key={line} className={styles.line}>{line}</span>
              ))}
            </h2>
            <Button href={button.href}>{button.label}</Button>
          </div>
          <div className={styles.text}>
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <ul className={styles.stats}>
          {stats.map((stat) => (
            <li key={stat.label} className={styles.stat}>
              <b className={styles.number}>
                {stat.number}
                {stat.unit && <small>{stat.unit}</small>}
              </b>
              <span className={styles.label}>{stat.label}</span>
            </li>
          ))}
        </ul>
        <p className={styles.note}>{note}</p>
      </Container>
    </section>
  )
}

export default AboutStats

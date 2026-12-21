import React from 'react'
import styles from './AboutStats.module.css'
import Container from '../common/Container'
import Eyebrow from '../common/Eyebrow'
import Button from '../common/Button'
import FadeUp from '../common/FadeUp'
import CountUp from './CountUp'
import useInView from '../../hooks/useInView'

const GAP = 400

const AboutStats = ({ eyebrow, title, button, paragraphs, stats, note }) => {
  const [statsRef, statsInView] = useInView()

  return (
    <section className={styles.about} id="about">
      <Container>
        <FadeUp className={styles.top}>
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
        </FadeUp>

        <ul ref={statsRef} className={styles.stats}>
          {stats.map((stat, index) => {
            const to = Number(stat.number)
            const from = to === 1980 ? 1900 : 0
            return (
            <li
              key={stat.label}
              className={`fadeUp${statsInView ? ' inView' : ''} ${styles.stat}`}
              style={{ transitionDelay: `${index * GAP}ms` }}
            >
              <b className={styles.number}>
                <span aria-hidden="true">
                  <CountUp from={from} to={to} start={statsInView} delay={index * GAP} />
                </span>
                <span className={styles.srOnly}>{stat.number}</span>
                {stat.unit && <small>{stat.unit}</small>}
              </b>
              <span className={styles.label}>{stat.label}</span>
            </li>
            )
          })}
        </ul>
        <p className={styles.note}>{note}</p>
      </Container>
    </section>
  )
}

export default AboutStats

import React from 'react'
import styles from './VisionBand.module.css'
import Container from '../common/Container'
import Button from '../common/Button'
import FadeUp from '../common/FadeUp'

const VisionBand = ({ tag, en, title, values, buttons, image }) => {
  return (
    <section className={styles.band} id="vision">
      {image && <img className={styles.bg} src={image.src} alt={image.alt} />}
      <span className={styles.shade} aria-hidden="true"></span>

      <Container>
        <FadeUp className={styles.inner}>
          <span className={styles.tag}>{tag}</span>
          <p className={styles.en}>{en}</p>
          <h2 className={styles.title}>{title}</h2>
          <ul className={styles.values}>
            {values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
          <div className={styles.btns}>
            {buttons.map((btn) => (
              <Button key={btn.label} href={btn.href} variant={btn.variant}>
                {btn.label}
              </Button>
            ))}
          </div>
        </FadeUp>
      </Container>
    </section>
  )
}

export default VisionBand

import React from 'react'
import styles from './CsrZigzag.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import Button from '../common/Button'
import FadeUp from '../common/FadeUp'

const CsrZigzag = ({ eyebrow, title, more, rows }) => {
  return (
    <section className={styles.csr} id="csr">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} more={more} />
        {rows.map((row, i) => (
          <FadeUp
            key={row.heading}
            className={`${styles.row}${i % 2 === 1 ? ` ${styles.reverse}` : ''}`}
          >
            <div className={styles.pic}>
              <div className={`${styles.art} ${styles[row.tone]}`} aria-hidden="true">
                {row.art.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
              <div className={styles.cap}>
                <b>{row.caption.title}</b>
                <small>{row.caption.sub}</small>
              </div>
            </div>
            <div className={styles.txt}>
              <h3>{row.heading}</h3>
              <p>{row.text}</p>
              <Button href={row.button.href}>{row.button.label}</Button>
            </div>
          </FadeUp>
        ))}
      </Container>
    </section>
  )
}

export default CsrZigzag

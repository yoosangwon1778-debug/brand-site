import React from 'react'
import styles from './HistoryCards.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'

const HistoryCards = ({ eyebrow, title, more, items }) => {
  return (
    <section className={styles.history} id="history">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} more={more} />
        <ol className={styles.row}>
          {items.map((item) => (
            <li key={item.year} className={styles.card} style={{ backgroundColor: item.color }}>
              <small className={styles.year}>{item.year}</small>
              <b className={styles.title}>
                {item.title.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </b>
              <em className={styles.memo}>{item.memo}</em>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export default HistoryCards

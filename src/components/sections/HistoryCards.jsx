import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './HistoryCards.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import FadeUp from '../common/FadeUp'

const HistoryCards = ({ eyebrow, title, more, items }) => {
  const { t } = useTranslation()
  const rowRef = useRef(null)
  const [bar, setBar] = useState({ left: 0, width: 100, atStart: true, atEnd: false })

  useEffect(() => {
    const row = rowRef.current
    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = row
      setBar({
        left: (scrollLeft / scrollWidth) * 100,
        width: (clientWidth / scrollWidth) * 100,
        atStart: scrollLeft <= 1,
        atEnd: scrollLeft + clientWidth >= scrollWidth - 1,
      })
    }
    update()
    row.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      row.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const move = (dir) => {
    const row = rowRef.current
    const card = row.querySelector('li')
    const step = card.offsetWidth + parseFloat(getComputedStyle(row).columnGap)
    const atStart = row.scrollLeft <= 1
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 1
    if (dir > 0 && atEnd) {
      row.scrollTo({ left: 0 })
    } else if (dir < 0 && atStart) {
      row.scrollTo({ left: row.scrollWidth })
    } else {
      row.scrollBy({ left: dir * step })
    }
  }

  return (
    <section className={styles.history} id="history">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} more={more} />
        <FadeUp>
        <ol
          ref={rowRef}
          className={styles.row}
          tabIndex={0}
          aria-label={t('a11y.historyList')}
        >
          {items.map((item) => (
            <li key={item.year} className={styles.card} style={{ backgroundColor: item.color }}>
              {item.image && <img className={styles.bg} src={item.image} alt="" />}
              <span className={styles.tint} style={{ backgroundColor: item.color }} aria-hidden="true"></span>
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

        <div className={styles.ctrl}>
          <span className={styles.bar} aria-hidden="true">
            <i style={{ left: `${bar.left}%`, width: `${bar.width}%` }}></i>
          </span>
          <button
            className={styles.navBtn}
            type="button"
            aria-label={t('a11y.prevHistory')}
            onClick={() => move(-1)}
          >
            ←
          </button>
          <button
            className={styles.navBtn}
            type="button"
            aria-label={t('a11y.nextHistory')}
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
        </FadeUp>
      </Container>
    </section>
  )
}

export default HistoryCards

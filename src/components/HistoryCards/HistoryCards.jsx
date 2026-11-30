import React from 'react'
import styles from './HistoryCards.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'

// 연도 카드가 오른쪽 화면 밖까지 이어지는 가로 줄 (모바일은 가로 스크롤)
const HistoryCards = ({ eyebrow, title, more, items }) => {
  return (
    <section className={styles.history} id="history">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} more={more} />
        {/* tabIndex: 키보드로도 이 줄에 와서 ← → 키로 스크롤 */}
        <ol className={styles.row} tabIndex={0} aria-label="회사 연혁, 옆으로 스크롤해서 더 보기">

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

import React from 'react'
import styles from './CsrZigzag.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import Button from '../common/Button'

// 2줄 지그재그: 1줄은 그림 왼쪽, 2줄은 그림 오른쪽
const CsrZigzag = ({ eyebrow, title, more, rows }) => {
  return (
    <section className={styles.csr} id="csr">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} more={more} />
        {rows.map((row, i) => (
          <div
            key={row.heading}
            className={`${styles.row}${i % 2 === 1 ? ` ${styles.reverse}` : ''}`}
          >
            <div className={styles.pic}>
              {/* 사진 대신 들어가는 글자 그림 */}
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
          </div>
        ))}
      </Container>
    </section>
  )
}

export default CsrZigzag

import React from 'react'
import styles from './BusinessAccordion.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import ImageSlot from '../common/ImageSlot'

const BusinessAccordion = ({ eyebrow, title, more, items }) => {
  return (
    <section className={styles.biz} id="biz">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} more={more} />
        <div className={styles.shelf}>
          {items.map((item, i) => (
            <div
              key={item.no}
              className={`${styles.item}${i === 0 ? ` ${styles.open}` : ''}`}
              style={{ background: item.spine }}
            >
              <ImageSlot src={item.image.src} alt={item.image.alt} className={styles.photo} />
              <span className={styles.no}>{item.no}</span>
              <div className={styles.txt}>
                <small>{item.en}</small>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default BusinessAccordion

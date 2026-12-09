import React, { useState } from 'react'
import styles from './BusinessTabs.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import ImageSlot from '../common/ImageSlot'
import useInView from '../../hooks/useInView'

const BusinessTabs = ({ eyebrow, title, more, items }) => {
  const [active, setActive] = useState(0)
  const [ref, inView] = useInView()

  return (
    <section className={styles.biz} id="biz">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} more={more} />
        <div ref={ref} className={`${styles.layout}${inView ? ` ${styles.inView}` : ''}`}>
          <ol className={styles.tabs}>
            {items.map((item, i) => {
              const on = i === active
              return (
                <li key={item.no} className={`${styles.tabItem}${on ? ` ${styles.on}` : ''}`} style={{ transitionDelay: `${0.1 + i * 0.06}s` }}>
                  <button type="button" className={styles.tab} aria-expanded={on} onClick={() => setActive(i)}>
                    <span className={styles.no}>{item.no}</span>
                    <span className={styles.name}>{item.title}</span>
                    <span className={styles.en}>{item.en}</span>
                  </button>
                  <div className={styles.descWrap} aria-hidden={!on}>
                    <p className={styles.desc}>{item.desc}</p>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className={styles.media}>
            {items.map((item, i) => (
              <ImageSlot
                key={item.no}
                src={item.image.src}
                alt={i === active ? item.image.alt : ''}
                className={`${styles.photo}${i === active ? ` ${styles.photoOn}` : ''}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default BusinessTabs

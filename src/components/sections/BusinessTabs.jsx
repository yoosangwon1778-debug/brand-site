import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import styles from './BusinessTabs.module.css'
import Container from '../common/Container'
import SectionHead from '../common/SectionHead'
import ImageSlot from '../common/ImageSlot'
import useInView from '../../hooks/useInView'

const INTERVAL = 6000

const BusinessTabs = ({ eyebrow, title, more, items }) => {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [run, setRun] = useState(false)
  const [ref, inView] = useInView()
  const timer = useRef(null)
  const count = items.length

  const go = useCallback((i) => setActive((i + count) % count), [count])

  useEffect(() => {
    clearTimeout(timer.current)
    if (!inView || paused) return undefined
    let raf2
    const raf1 = requestAnimationFrame(() => {
      setRun(false)
      raf2 = requestAnimationFrame(() => {
        setRun(true)
        timer.current = setTimeout(() => go(active + 1), INTERVAL)
      })
    })
    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
      clearTimeout(timer.current)
    }
  }, [active, paused, inView, go])

  const current = items[active]

  return (
    <section className={styles.biz} id="biz">
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} more={more} />
        <div
          ref={ref}
          className={`${styles.layout}${inView ? ` ${styles.inView}` : ''}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <ol className={styles.tabs}>
            {items.map((item, i) => {
              const on = i === active
              const barClass = on ? (paused ? styles.barHold : run ? styles.barRun : '') : ''
              return (
                <li key={item.no} className={styles.tabItem} style={{ transitionDelay: `${0.1 + i * 0.08}s` }}>
                  <button
                    type="button"
                    className={`${styles.tab}${on ? ` ${styles.on}` : ''}`}
                    aria-pressed={on}
                    onClick={() => go(i)}
                  >
                    <span className={styles.no}>{item.no}</span>
                    <span className={styles.name}>{item.title}</span>
                    <span className={styles.en}>{item.en}</span>
                    <span
                      className={`${styles.bar} ${barClass}`}
                      style={{ '--dur': `${INTERVAL}ms` }}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              )
            })}
          </ol>

          <div className={styles.view}>
            <div className={styles.media}>
              {items.map((item, i) => (
                <ImageSlot
                  key={item.no}
                  src={item.image.src}
                  alt={i === active ? item.image.alt : ''}
                  className={`${styles.photo}${i === active ? ` ${styles.photoOn}` : ''}`}
                />
              ))}
              <p className={styles.count}>{current.no} / {String(count).padStart(2, '0')}</p>
            </div>
            <div className={styles.foot}>
              <div className={styles.texts} aria-live="polite">
                {items.map((item, i) => (
                  <div
                    key={item.no}
                    className={`${styles.text}${i === active ? ` ${styles.textOn}` : ''}`}
                    aria-hidden={i !== active}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className={styles.arrows}>
                <button type="button" className={styles.arrow} aria-label={t('a11y.prevBiz')} onClick={() => go(active - 1)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button type="button" className={styles.arrow} aria-label={t('a11y.nextBiz')} onClick={() => go(active + 1)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default BusinessTabs

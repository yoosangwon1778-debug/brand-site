import React, { useEffect, useState } from 'react'

const DURATION = 1200
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const CountUp = ({ from = 0, to, start, delay = 0 }) => {
  const [value, setValue] = useState(() => (reduceMotion() ? to : from))

  useEffect(() => {
    if (!start || reduceMotion()) return
    let frame
    const begin = performance.now() + delay
    const tick = (now) => {
      const t = Math.max(0, Math.min((now - begin) / DURATION, 1))
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(from + (to - from) * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, from, to, delay])

  return value
}

export default CountUp

import { useEffect, useRef, useState } from 'react'

const startVisible = () =>
  typeof IntersectionObserver === 'undefined' ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const useInView = () => {
  const ref = useRef(null)
  const [inView, setInView] = useState(startVisible)

  useEffect(() => {
    if (inView) return
    const el = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [inView])

  return [ref, inView]
}

export default useInView

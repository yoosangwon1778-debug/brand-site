export const smooth = { lenis: null }

export const scrollToTarget = (target) => {
  if (smooth.lenis) {
    smooth.lenis.scrollTo(target, { force: true })
    return
  }
  if (target === 0) {
    window.scrollTo({ top: 0 })
  } else {
    target.scrollIntoView()
  }
}

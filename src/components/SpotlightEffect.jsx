import { useEffect } from 'react'

export default function SpotlightEffect() {
  useEffect(() => {
    let frame = 0
    let hideTimer
    const root = document.documentElement
    const move = (x, y) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--pointer-x', `${x}px`)
        root.style.setProperty('--pointer-y', `${y}px`)
        root.classList.add('spotlight-active')
      })
    }
    const onPointerMove = (event) => move(event.clientX, event.clientY)
    const onTouch = (event) => {
      const touch = event.touches[0] || event.changedTouches[0]
      if (!touch) return
      move(touch.clientX, touch.clientY)
      window.clearTimeout(hideTimer)
      hideTimer = window.setTimeout(() => root.classList.remove('spotlight-active'), 1600)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('touchstart', onTouch, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(hideTimer)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('touchstart', onTouch)
      window.removeEventListener('touchmove', onTouch)
    }
  }, [])

  return <div className="spotlight-layer" aria-hidden="true" />
}

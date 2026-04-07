import { useEffect, useRef, useState } from 'react'
import './Cursor.css'

const Cursor = () => {
  const dotRef   = useRef(null)
  const ringRef  = useRef(null)
  const pos      = useRef({ x: -200, y: -200 })
  const ring     = useRef({ x: -200, y: -200 })
  const [isHover, setIsHover] = useState(false)
  const [isClick, setIsClick] = useState(false)
  const [isHidden, setIsHidden] = useState(false)

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(hover: none)').matches) return

    let raf
    const onMove = e => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      }
    }
    const onDown  = () => setIsClick(true)
    const onUp    = () => setIsClick(false)
    const onEnter = () => setIsHidden(false)
    const onLeave = () => setIsHidden(true)

    // Hover detection
    const hoverEls = ['a', 'button', '[role=button]', '.hoverable']
    const addHover = () => {
      document.querySelectorAll(hoverEls.join(',')).forEach(el => {
        el.addEventListener('mouseenter', () => setIsHover(true))
        el.addEventListener('mouseleave', () => setIsHover(false))
      })
    }
    addHover()

    // Lazy ring follow
    const lerp = (a, b, t) => a + (b - a) * t
    const followRing = () => {
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.12)
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.12)
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`
      }
      raf = requestAnimationFrame(followRing)
    }
    followRing()

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup',   onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup',   onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot ${isClick ? 'click' : ''} ${isHidden ? 'hidden' : ''}`}
      />
      <div
        ref={ringRef}
        className={`cursor-ring ${isHover ? 'hover' : ''} ${isClick ? 'click' : ''} ${isHidden ? 'hidden' : ''}`}
      />
    </>
  )
}

export default Cursor

import { useEffect, useRef } from 'react'
import './CustomCursor.css'

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const hasPointerFine = window.matchMedia('(pointer: fine)').matches

  useEffect(() => {
    if (!hasPointerFine || isReducedMotion || !cursorRef.current) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!cursorRef.current) return
      cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    }

    const handleMouseOver = (e: Event) => {
      if (!cursorRef.current) return
      const target = e.target as HTMLElement
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.getAttribute('role') === 'button') {
        cursorRef.current.classList.add('active')
      }
    }

    const handleMouseOut = (e: Event) => {
      if (!cursorRef.current) return
      const target = e.target as HTMLElement
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.getAttribute('role') === 'button') {
        cursorRef.current.classList.remove('active')
      }
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver, true)
    document.addEventListener('mouseout', handleMouseOut, true)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver, true)
      document.removeEventListener('mouseout', handleMouseOut, true)
    }
  }, [hasPointerFine, isReducedMotion])

  if (!hasPointerFine || isReducedMotion) return null

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
}

import { useEffect, useRef, useState } from 'react'

export function useScrollSequence(totalFrames) {
  const [currentFrame, setCurrentFrame] = useState(0)
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const rect = container.getBoundingClientRect()
      const elementTop = rect.top
      const elementBottom = rect.bottom
      const windowHeight = window.innerHeight

      if (elementBottom < 0 || elementTop > windowHeight) return

      const visibleStart = Math.max(0, -elementTop)
      const visibleHeight = Math.min(elementBottom, windowHeight) - Math.max(0, elementTop)
      const progress = visibleStart / (windowHeight + rect.height)

      const frame = Math.min(Math.floor(progress * totalFrames), totalFrames - 1)
      setCurrentFrame(Math.max(0, frame))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [totalFrames])

  return { currentFrame, containerRef }
}

import { useState, useEffect } from 'react'

export const useWindowDimensions = () => {
  const hasWindow = typeof window !== 'undefined'
  const [windowDimensions, setWindowDimensions] = useState({
    width: null,
    height: null
  })

  useEffect(() => {
    if (hasWindow) {
      function handleResize () {
        const width = hasWindow ? window.innerWidth : null
        const height = hasWindow ? window.innerHeight : null
        setWindowDimensions({ width, height })
      }

      window.addEventListener('resize', handleResize)
      return () => window.removeEventListener('resize', handleResize)
    }
  }, [hasWindow])

  return windowDimensions
}

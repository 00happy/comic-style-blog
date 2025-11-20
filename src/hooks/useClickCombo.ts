import { useEffect, useRef, useState } from 'react'

export function useClickCombo(sequence: string[], onSuccess: () => void) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const timeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const clickedId = target.id || target.closest('[id]')?.id

      if (clickedId === sequence[currentIndex]) {
        const nextIndex = currentIndex + 1

        if (nextIndex === sequence.length) {
          onSuccess()
          setCurrentIndex(0)
        } else {
          setCurrentIndex(nextIndex)
          // Reset after 3 seconds
          clearTimeout(timeoutRef.current)
          timeoutRef.current = setTimeout(() => setCurrentIndex(0), 3000)
        }
      } else if (clickedId && sequence.includes(clickedId)) {
        // Clicked a sequence element but not in order
        setCurrentIndex(0)
      }
    }

    document.addEventListener('click', handleClick)
    return () => {
      document.removeEventListener('click', handleClick)
      clearTimeout(timeoutRef.current)
    }
  }, [currentIndex, sequence, onSuccess])

  return currentIndex
}


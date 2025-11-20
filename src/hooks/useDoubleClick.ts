import { useRef } from 'react'

export function useDoubleClick(onDoubleClick: () => void, delay = 300) {
  const clickTimeout = useRef<NodeJS.Timeout>()
  const clickCount = useRef(0)

  const handleClick = () => {
    clickCount.current += 1

    if (clickCount.current === 1) {
      clickTimeout.current = setTimeout(() => {
        clickCount.current = 0
      }, delay)
    } else if (clickCount.current === 2) {
      clearTimeout(clickTimeout.current)
      clickCount.current = 0
      onDoubleClick()
    }
  }

  return handleClick
}


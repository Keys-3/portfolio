import { useEffect, useState } from "react"

export function useTypingEffect(text: string, speed: number = 50) {
  const [displayText, setDisplayText] = useState("")

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  return displayText
}

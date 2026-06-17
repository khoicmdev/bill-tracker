import { useEffect, useState } from "react"

export function useLocalStorage<T>(key: string, initValue: T) {
  const [state, setState] = useState(() => {
    try {
      const item = localStorage.getItem(key)

      return item ? JSON.parse(item) : initValue
    } catch (err) {
      return initValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state))
  }, [key, state])

  return [state, setState]
}

import { useEffect, useRef, useState } from "react"

const LOCAL_STORAGE_EVENT = "local-storage"

export function useLocalStorage<T>(key: string, initValue: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : initValue
    } catch {
      return initValue
    }
  })

  // Track the last value we wrote/received to break the ping-pong loop
  const lastSerialized = useRef<string>(JSON.stringify(state))

  // Persist to localStorage and notify other instances in the same tab
  useEffect(() => {
    const serialized = JSON.stringify(state)
    // Skip if this value came from another instance (we already set lastSerialized when we received it)
    if (serialized === lastSerialized.current) return
    lastSerialized.current = serialized
    localStorage.setItem(key, serialized)
    window.dispatchEvent(new CustomEvent(LOCAL_STORAGE_EVENT, { detail: { key, value: serialized } }))
  }, [key, state])

  // Listen for updates from other hook instances in the same tab
  useEffect(() => {
    function onLocalStorage(e: Event) {
      const { key: changedKey, value } = (e as CustomEvent<{ key: string; value: string }>).detail
      if (changedKey !== key) return
      // Skip if we dispatched this event ourselves
      if (value === lastSerialized.current) return
      try {
        lastSerialized.current = value
        setState(JSON.parse(value))
      } catch {
        // ignore parse errors
      }
    }
    window.addEventListener(LOCAL_STORAGE_EVENT, onLocalStorage)
    return () => window.removeEventListener(LOCAL_STORAGE_EVENT, onLocalStorage)
  }, [key])

  return [state, setState] as const
}

import { useSyncExternalStore } from 'react'

/** A value shared between components that is not saved between visits. */
function signal<T>(initial: T) {
  let value = initial
  const listeners = new Set<() => void>()
  const subscribe = (l: () => void) => {
    listeners.add(l)
    return () => listeners.delete(l)
  }
  return {
    set: (next: T) => {
      value = next
      listeners.forEach((l) => l())
    },
    use: () => useSyncExternalStore(subscribe, () => value),
  }
}

export const cartOpen = signal(false)
export const dishOpen = signal<string | null>(null)

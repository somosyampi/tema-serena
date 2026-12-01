'use client'

import { useEffect } from 'react'

// O popover não leva o foco ao campo de busca, que o SearchBox desenha sem autofocus.
export function SearchFocus({ panel }: { panel: string }) {
  useEffect(() => {
    const element = document.getElementById(panel)
    const focus = (event: Event) => {
      if ((event as ToggleEvent).newState === 'open') element?.querySelector('input')?.focus()
    }
    element?.addEventListener('toggle', focus)
    return () => element?.removeEventListener('toggle', focus)
  }, [panel])

  return null
}

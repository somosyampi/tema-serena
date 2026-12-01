'use client'

import { useEffect } from 'react'

// O popover não leva o foco ao campo, que o SearchBox desenha sem autofocus, e o SearchBox cancela o Escape que o fecharia.
export function SearchFocus({ panel }: { panel: string }) {
  useEffect(() => {
    const element = document.getElementById(panel)
    const field = () => element?.querySelector('input')
    const focus = (event: Event) => {
      if ((event as ToggleEvent).newState === 'open') field()?.focus()
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && element?.matches(':popover-open') && field()?.getAttribute('aria-expanded') !== 'true') element.hidePopover()
    }
    element?.addEventListener('toggle', focus)
    element?.addEventListener('keydown', escape, true)
    return () => {
      element?.removeEventListener('toggle', focus)
      element?.removeEventListener('keydown', escape, true)
    }
  }, [panel])

  return null
}

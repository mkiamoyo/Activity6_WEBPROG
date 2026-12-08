import { useEffect, useState } from 'react'

// A tiny History-API router (no extra dependency).
// navigate() pushes a new URL, Link intercepts clicks, useLocation re-renders on change.
export function navigate(to) {
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo(0, 0)
}

export function goBack() {
  window.history.back()
}

export function useLocation() {
  const read = () => ({ path: window.location.pathname, search: window.location.search })
  const [location, setLocation] = useState(read)

  useEffect(() => {
    const onChange = () => setLocation(read())
    window.addEventListener('popstate', onChange)
    return () => window.removeEventListener('popstate', onChange)
  }, [])

  return location
}

export function Link({ to, children, onClick, ...rest }) {
  const handleClick = (e) => {
    onClick?.(e)
    // let the browser handle new-tab clicks etc.
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(to)
  }
  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}

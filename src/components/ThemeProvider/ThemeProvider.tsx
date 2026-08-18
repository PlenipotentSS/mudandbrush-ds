import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { cx } from '../../utils/cx'

export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'

export interface ThemeContextValue {
  /** What the user asked for — `'system'` defers to the OS. */
  preference: ThemePreference
  /** What is actually rendering right now, after resolving `'system'`. */
  theme: Theme
  setPreference: (preference: ThemePreference) => void
  /** Flip between light and dark, leaving `'system'` behind. */
  toggle: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * Read the current theme. Must be called inside a `<ThemeProvider>`.
 */
export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext)
  if (!value) {
    throw new Error('useTheme must be used within a <ThemeProvider>')
  }
  return value
}

/**
 * Read the current theme, or `null` outside a `<ThemeProvider>`.
 *
 * Use this instead of `useTheme` in components that must still work when the
 * host has not wrapped them — `<Logo>` does, so that placing a logo outside the
 * provider degrades to the positive lockup rather than throwing.
 */
export function useOptionalTheme(): ThemeContextValue | null {
  return useContext(ThemeContext)
}

export interface ThemeProviderProps {
  children?: ReactNode
  /**
   * Theme to start from.
   *
   * Defaults to `'light'`, not `'system'`: the brand guide specifies a white
   * web background, so following an operating system into dark mode would put
   * the studio on a ground the brand does not have. Pass `'system'` explicitly
   * to opt into following the OS.
   */
  defaultPreference?: ThemePreference
  /**
   * Element to render as the theme root.
   * @default 'div'
   */
  as?: 'div' | 'main' | 'section' | 'body'
  className?: string
  /**
   * Also stamp `data-mb-theme` on `<html>`, so portalled content (modals,
   * tooltips rendered outside this tree) inherits the same theme.
   * @default false
   */
  applyToDocument?: boolean
}

function systemTheme(): Theme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * Provides the Mud & Brush theme. Every component in this library expects to
 * render inside one — the tokens live here, so outside it components fall back
 * to the host page's styling and lose the palette entirely.
 */
export function ThemeProvider({
  children,
  defaultPreference = 'light',
  as: Tag = 'div',
  className,
  applyToDocument = false,
}: ThemeProviderProps) {
  const [preference, setPreference] = useState<ThemePreference>(defaultPreference)
  const [resolved, setResolved] = useState<Theme>(() =>
    // 'system' resolves after mount; light is the brand's ground until then,
    // and matching it here avoids a flash on hydration.
    defaultPreference === 'system' ? 'light' : defaultPreference,
  )

  // Track the OS preference only while we are actually deferring to it.
  useEffect(() => {
    if (preference !== 'system') {
      setResolved(preference)
      return
    }
    setResolved(systemTheme())

    if (typeof window === 'undefined' || !window.matchMedia) return
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event: MediaQueryListEvent) => {
      setResolved(event.matches ? 'dark' : 'light')
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [preference])

  useEffect(() => {
    if (!applyToDocument || typeof document === 'undefined') return
    const root = document.documentElement
    const previous = root.getAttribute('data-mb-theme')
    root.setAttribute('data-mb-theme', resolved)
    return () => {
      if (previous === null) root.removeAttribute('data-mb-theme')
      else root.setAttribute('data-mb-theme', previous)
    }
  }, [applyToDocument, resolved])

  const toggle = useCallback(() => {
    setPreference(resolved === 'dark' ? 'light' : 'dark')
  }, [resolved])

  const value = useMemo<ThemeContextValue>(
    () => ({ preference, theme: resolved, setPreference, toggle }),
    [preference, resolved, toggle],
  )

  return (
    <ThemeContext.Provider value={value}>
      <Tag data-mb-theme={resolved} className={cx('mb-root', className)}>
        {children}
      </Tag>
    </ThemeContext.Provider>
  )
}

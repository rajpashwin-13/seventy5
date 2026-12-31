import {
  useLayoutEffect,
  useState,
  type ReactNode,
} from 'react'

import {
  ThemeContext,
  type Theme,
} from '@/hooks/useTheme'

interface ThemeProviderProps {
  children: ReactNode
}

const STORAGE_KEY = 'seventy5-theme'

export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)

    if (
      stored === 'light' ||
      stored === 'dark' ||
      stored === 'system'
    ) {
      return stored
    }

    return 'system'
  })

  useLayoutEffect(() => {
    const root = document.documentElement

    const media = window.matchMedia(
      '(prefers-color-scheme: dark)'
    )

    function applyTheme() {
      const isDark =
        theme === 'dark' ||
        (theme === 'system' && media.matches)

      root.classList.toggle('dark', isDark)
    }

    applyTheme()

    localStorage.setItem(STORAGE_KEY, theme)

    media.addEventListener('change', applyTheme)

    return () => {
      media.removeEventListener('change', applyTheme)
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
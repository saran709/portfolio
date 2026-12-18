'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
  useTheme,
} from 'next-themes'

function DoubleClickThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  React.useEffect(() => {
    const handleDoubleClick = () => {
      setTheme(resolvedTheme === 'light' ? 'dark' : 'light')
    }

    document.addEventListener('dblclick', handleDoubleClick)
    return () => document.removeEventListener('dblclick', handleDoubleClick)
  }, [resolvedTheme, setTheme])

  return null
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <DoubleClickThemeToggle />
      {children}
    </NextThemesProvider>
  )
}

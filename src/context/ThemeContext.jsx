import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('space')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'cyber' ? 'cyber' : '')
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'space' ? 'cyber' : 'space')

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)

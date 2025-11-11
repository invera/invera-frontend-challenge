import { renderHook, act } from '@testing-library/react'
import { useTheme } from '@/lib/hooks/useTheme'

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
  })

  it('initializes with dark theme by default', () => {
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.theme).toBe('dark')
  })

  it('reads theme from localStorage', () => {
    localStorage.setItem('theme', 'light')
    
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.theme).toBe('light')
  })

  it('toggles theme from dark to light', () => {
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.theme).toBe('dark')
    
    act(() => {
      result.current.toggleTheme()
    })
    
    expect(result.current.theme).toBe('light')
  })

  it('toggles theme from light to dark', () => {
    localStorage.setItem('theme', 'light')
    const { result } = renderHook(() => useTheme())
    
    expect(result.current.theme).toBe('light')
    
    act(() => {
      result.current.toggleTheme()
    })
    
    expect(result.current.theme).toBe('dark')
  })

  it('saves theme to localStorage', () => {
    const { result } = renderHook(() => useTheme())
    
    act(() => {
      result.current.toggleTheme()
    })
    
    expect(localStorage.getItem('theme')).toBe('light')
  })

  it('applies theme class to document element', () => {
    const { result } = renderHook(() => useTheme())
    
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    
    act(() => {
      result.current.toggleTheme()
    })
    
    expect(document.documentElement.classList.contains('light')).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})


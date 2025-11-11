import { formatNumber, formatPhoneNumber, formatPercentage } from '@/lib/utils/formatters'

describe('formatters', () => {
  describe('formatNumber', () => {
    it('formats numbers in millions', () => {
      expect(formatNumber(1000000)).toBe('1.0M')
      expect(formatNumber(1500000)).toBe('1.5M')
      expect(formatNumber(2000000)).toBe('2.0M')
    })

    it('formats numbers in thousands', () => {
      expect(formatNumber(1000)).toBe('1.0K')
      expect(formatNumber(1500)).toBe('1.5K')
      expect(formatNumber(50000)).toBe('50.0K')
    })

    it('returns number as string for values less than 1000', () => {
      expect(formatNumber(0)).toBe('0')
      expect(formatNumber(1)).toBe('1')
      expect(formatNumber(100)).toBe('100')
      expect(formatNumber(999)).toBe('999')
    })

    it('handles edge cases', () => {
      expect(formatNumber(999999)).toBe('1000.0K')
      expect(formatNumber(1000001)).toBe('1.0M')
    })
  })

  describe('formatPhoneNumber', () => {
    it('formats 10-digit phone numbers correctly', () => {
      expect(formatPhoneNumber('1234567890')).toBe('(123) 456-7890')
      expect(formatPhoneNumber('9876543210')).toBe('(987) 654-3210')
    })

    it('handles phone numbers with special characters', () => {
      expect(formatPhoneNumber('(123) 456-7890')).toBe('(123) 456-7890')
      expect(formatPhoneNumber('123-456-7890')).toBe('(123) 456-7890')
      expect(formatPhoneNumber('123.456.7890')).toBe('(123) 456-7890')
    })

    it('returns original string for non-10-digit numbers', () => {
      expect(formatPhoneNumber('12345')).toBe('12345')
      expect(formatPhoneNumber('123456789')).toBe('123456789')
      expect(formatPhoneNumber('12345678901')).toBe('12345678901')
    })

    it('handles empty string', () => {
      expect(formatPhoneNumber('')).toBe('')
    })

    it('removes all non-numeric characters', () => {
      expect(formatPhoneNumber('abc123def456ghij7890')).toBe('(123) 456-7890')
    })
  })

  describe('formatPercentage', () => {
    it('formats positive percentages', () => {
      expect(formatPercentage(0)).toBe('0%')
      expect(formatPercentage(50)).toBe('50%')
      expect(formatPercentage(100)).toBe('100%')
    })

    it('formats decimal percentages', () => {
      expect(formatPercentage(25.5)).toBe('25.5%')
      expect(formatPercentage(99.9)).toBe('99.9%')
    })

    it('handles negative percentages', () => {
      expect(formatPercentage(-10)).toBe('-10%')
    })

    it('handles very large numbers', () => {
      expect(formatPercentage(1000)).toBe('1000%')
    })
  })
})


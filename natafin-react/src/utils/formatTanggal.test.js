import { describe, it, expect } from 'vitest'
import { formatTanggal } from './formatTanggal.js'

describe('formatTanggal', () => {

  it('mengubah tanggal ke format Indonesia', () => {
    const tanggal = '2026-12-01'

    const hasil = formatTanggal(tanggal)

    expect(hasil).toMatch(/01.*Des.*2026/)
  })

  it('menolak tanggal kalender yang tidak valid', () => {
    const tanggal = '2026-02-31'

    expect(() => formatTanggal(tanggal))
      .toThrow(RangeError)
  })

  it('menolak input yang bukan berupa string', () => {
    const tanggal = null

    expect(() => formatTanggal(tanggal))
      .toThrow(TypeError)
  })
})

import { describe, it, expect } from 'vitest'
import { formatTransaksi } from './formatTransaksi.js'

describe('formatTransaksi', () => {

  it('mengubah data transaksi pemasukan dari API', () => {
    const data = {
      id: 1,
      transaction_date: '2026-12-01',
      description: 'Gaji bulanan',
      category_name: 'Gaji',
      category: 'income',
      amount: 5000000,
    }

    const hasil = formatTransaksi(data)

    expect(hasil).toEqual({
      id: 1,
      date: '2026-12-01',
      description: 'Gaji bulanan',
      category: 'Gaji',
      type: 'pemasukan',
      amount: 5000000,
    })
  })

  it('mengubah data transaksi pengeluaran dari API', () => {
    const data = {
      id: 2,
      transaction_date: '2026-12-02',
      description: 'Belanja kebutuhan',
      category_name: 'Belanja',
      category: 'expense',
      amount: 150000,
    }

    const hasil = formatTransaksi(data)

    expect(hasil.type).toBe('pengeluaran')
    expect(hasil.amount).toBe(150000)
    expect(hasil.description).toBe('Belanja kebutuhan')
  })

  it('menolak data transaksi yang tidak valid', () => {
    const data = null

    expect(() => formatTransaksi(data)).toThrow(TypeError)
  })
})

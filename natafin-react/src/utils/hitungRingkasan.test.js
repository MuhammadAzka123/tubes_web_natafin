
import { describe, it, expect } from 'vitest'
import { hitungRingkasan } from './hitungRingkasan.js'

describe('hitungRingkasan', () => {

  it('menghitung pemasukan, pengeluaran, saldo, dan jumlah transaksi', () => {
    const transactions = [
      { type: 'pemasukan', amount: 5000000 },
      { type: 'pengeluaran', amount: 1000000 },
      { type: 'pengeluaran', amount: 500000 },
      { type: 'pemasukan', amount: 200000 },
    ]

    const hasil = hitungRingkasan(transactions)

    expect(hasil).toEqual({
      pemasukan: 5200000,
      pengeluaran: 1500000,
      saldo: 3700000,
      jumlahTransaksi: 4,
    })
  })

  it('menghasilkan nilai nol jika belum ada transaksi', () => {
    const transactions = []

    const hasil = hitungRingkasan(transactions)

    expect(hasil).toEqual({
      pemasukan: 0,
      pengeluaran: 0,
      saldo: 0,
      jumlahTransaksi: 0,
    })
  })

  it('menolak input yang bukan berupa array', () => {
    const transactions = null

    expect(() => hitungRingkasan(transactions))
      .toThrow(TypeError)
  })
})

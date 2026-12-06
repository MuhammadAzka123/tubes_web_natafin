import { useMemo } from 'react'
import SummaryCard from './SummaryCard.jsx'
import { hitungRingkasan } from '../utils/hitungRingkasan.js'

function formatRupiah(nominal) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(nominal)
}

function SummaryCards({ transactions }) {
  const {
    pemasukan,
    pengeluaran,
    saldo,
    jumlahTransaksi,
  } = useMemo(
    () => hitungRingkasan(transactions),
    [transactions],
  )

  const ringkasan = [
    {
      label: 'Sisa Saldo',
      value: formatRupiah(saldo),
      tone: 'balance',
    },
    {
      label: 'Total Pemasukan',
      value: formatRupiah(pemasukan),
      tone: 'income',
    },
    {
      label: 'Total Pengeluaran',
      value: formatRupiah(pengeluaran),
      tone: 'expense',
    },
    {
      label: 'Jumlah Transaksi',
      value: String(jumlahTransaksi),
      tone: 'count',
    },
  ]

  return (
    <section className="summary-grid" aria-label="Ringkasan keuangan">
      {ringkasan.map((item) => (
        <SummaryCard
          key={item.label}
          label={item.label}
          value={item.value}
          tone={item.tone}
        />
      ))}
    </section>
  )
}

export default SummaryCards

export function hitungRingkasan(transactions) {
  if (!Array.isArray(transactions)) {
    throw new TypeError('Data transaksi harus berupa array')
  }

  let pemasukan = 0
  let pengeluaran = 0

  for (const transaksi of transactions) {
    if (transaksi.type === 'pemasukan') {
      pemasukan += transaksi.amount
    } else if (transaksi.type === 'pengeluaran') {
      pengeluaran += transaksi.amount
    }
  }

  return {
    pemasukan,
    pengeluaran,
    saldo: pemasukan - pengeluaran,
    jumlahTransaksi: transactions.length,
  }
}

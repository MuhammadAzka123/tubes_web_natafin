export function formatTransaksi(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new TypeError('Data transaksi harus berupa object')
  }

  return {
    id: data.id,
    date: data.transaction_date,
    description: data.description,
    category: data.category_name,
    type: data.category === 'income'
      ? 'pemasukan'
      : 'pengeluaran',
    amount: data.amount,
  }
}

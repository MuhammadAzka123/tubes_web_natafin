export function formatTanggal(tanggal) {
  if (typeof tanggal !== 'string') {
    throw new TypeError('Tanggal harus berupa string')
  }

  const cocok = /^(\d{4})-(\d{2})-(\d{2})$/.exec(tanggal)

  if (!cocok) {
    throw new RangeError('Format tanggal harus YYYY-MM-DD')
  }

  const tahun = Number(cocok[1])
  const bulan = Number(cocok[2])
  const hari = Number(cocok[3])

  const tanggalObj = new Date(0)
  tanggalObj.setHours(0, 0, 0, 0)
  tanggalObj.setFullYear(tahun, bulan - 1, hari)

  if (
    tanggalObj.getFullYear() !== tahun ||
    tanggalObj.getMonth() !== bulan - 1 ||
    tanggalObj.getDate() !== hari
  ) {
    throw new RangeError('Tanggal tidak valid')
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(tanggalObj)
}

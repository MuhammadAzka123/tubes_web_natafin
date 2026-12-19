import { useState } from 'react'

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/+$/, '')

const AI_API_URL = `${API_BASE_URL}/ai/parse-transaction`

const kategoriTransaksi = [
  'Makanan',
  'Transportasi',
  'Pendidikan',
  'Tagihan',
  'Belanja',
  'Hiburan',
  'Uang Saku',
  'Gaji',
  'Lainnya',
]

function formatRupiah(nominal) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(nominal)
}

function formatTanggal(tanggal) {
  const [tahun, bulan, hari] = tanggal.split('-').map(Number)

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(tahun, bulan - 1, hari))
}

function validasiDraft(data) {
  if (!data || typeof data !== 'object') {
    return false
  }

  const nominalValid =
    data.amount === null ||
    (
      typeof data.amount === 'number' &&
      Number.isSafeInteger(data.amount) &&
      data.amount > 0
    )

  const tanggalValid =
    typeof data.transaction_date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(data.transaction_date)

  return (
    typeof data.description === 'string' &&
    data.description.trim().length > 0 &&
    data.description.length <= 120 &&
    nominalValid &&
    ['income', 'expense'].includes(data.category) &&
    kategoriTransaksi.includes(data.category_name) &&
    tanggalValid
  )
}

function AITransactionComposer({
  accessToken,
  onApplyDraft,
  disabled = false,
}) {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  async function handleGenerateDraft() {
    if (!text.trim()) {
      setError('Masukkan deskripsi transaksi terlebih dahulu.')
      return
    }

    setLoading(true)
    setError('')
    setSuccessMessage('')
    setDraft(null)

    try {
      const response = await fetch(AI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          text: text.trim(),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        const message = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message

        throw new Error(
          message || 'Gagal memproses transaksi dengan AI.',
        )
      }

      if (!validasiDraft(data)) {
        throw new Error(
          'Hasil AI tidak memiliki struktur transaksi yang valid.',
        )
      }

      setDraft(data)
    } catch (requestError) {
      setError(
        requestError.message ||
          'Layanan AI tidak dapat digunakan. Silakan coba lagi.',
      )
    } finally {
      setLoading(false)
    }
  }

  function handleApplyDraft() {
    if (!draft) return

    onApplyDraft(draft)
    setDraft(null)
    setSuccessMessage(
      'Draft berhasil diterapkan. Periksa kembali isian form sebelum menyimpan.',
    )
  }

  return (
    <section className="ai-composer" aria-labelledby="ai-composer-heading">
      <div className="ai-composer-heading">
        <h3 id="ai-composer-heading">
          Catat Transaksi dengan AI
        </h3>
      </div>

      <label htmlFor="ai-transaction-text">
        Deskripsi transaksi
      </label>

      <textarea
        id="ai-transaction-text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Contoh: Tadi saya beli nasi goreng seharga 25 ribu hari ini"
        maxLength={500}
        rows={3}
        disabled={loading || disabled}
      />

      <div className="ai-composer-footer">
        <span>{text.length}/500 karakter</span>

        <button
          className="button button-primary"
          type="button"
          onClick={handleGenerateDraft}
          disabled={loading || disabled || !text.trim()}
        >
          {loading ? 'Memproses...' : 'Buat Draft dengan AI'}
        </button>
      </div>

      {error && (
        <p className="ai-composer-message ai-composer-error" role="alert">
          {error}
        </p>
      )}

      {successMessage && (
        <p className="ai-composer-message ai-composer-success" role="status">
          {successMessage}
        </p>
      )}

      {draft && (
        <div className="ai-draft-preview">
          <h4>Hasil Analisis AI</h4>

          <dl>
            <div>
              <dt>Keterangan</dt>
              <dd>{draft.description}</dd>
            </div>

            <div>
              <dt>Nominal</dt>
              <dd>
                {draft.amount === null
                  ? 'Belum terdeteksi'
                  : formatRupiah(draft.amount)}
              </dd>
            </div>

            <div>
              <dt>Jenis Transaksi</dt>
              <dd>
                {draft.category === 'income'
                  ? 'Pemasukan'
                  : 'Pengeluaran'}
              </dd>
            </div>

            <div>
              <dt>Kategori</dt>
              <dd>{draft.category_name}</dd>
            </div>

            <div>
              <dt>Tanggal</dt>
              <dd>{formatTanggal(draft.transaction_date)}</dd>
            </div>
          </dl>

          <button
            className="button button-primary"
            type="button"
            onClick={handleApplyDraft}
            disabled={disabled}
          >
            Gunakan Draft pada Form
          </button>
        </div>
      )}
    </section>
  )
}

export default AITransactionComposer
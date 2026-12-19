import { formatTanggal } from "../utils/formatTanggal.js";

function formatRupiah(nominal) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

function TransactionItem({
  transaction,
  onDeleteTransaction,
  onEditTransaction,
  showActions = true,
}) {
  const isIncome = transaction.type === "pemasukan";

  return (
    <article className="transaction-item">
      <div className="transaction-main">
        <p className="transaction-description">
          {transaction.description}
        </p>

        <p className="transaction-meta">
          {transaction.category} <span aria-hidden="true">·</span>{" "}
          {formatTanggal(transaction.date)}
        </p>
      </div>

      <div className="transaction-side">
        <span
          className={`type-badge ${
            isIncome ? "badge-income" : "badge-expense"
          }`}
        >
          {isIncome ? "Pemasukan" : "Pengeluaran"}
        </span>

        <p
          className={`transaction-amount ${
            isIncome ? "text-income" : "text-expense"
          }`}
        >
          {isIncome ? "+" : "−"}
          {formatRupiah(transaction.amount)}
        </p>
      </div>

      {showActions && (
        <div className="transaction-actions">
          <button
            type="button"
            className="transaction-action-button transaction-edit-button"
            onClick={() => onEditTransaction(transaction)}
          >
            Edit
          </button>

          <button
            type="button"
            className="transaction-action-button transaction-delete-button"
            onClick={() => onDeleteTransaction(transaction.id)}
            aria-label={`Hapus transaksi ${transaction.description}`}
          >
            Hapus
          </button>
        </div>
      )}
    </article>
  );
}

export default TransactionItem;
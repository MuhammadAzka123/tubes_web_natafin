import { useMemo, useState } from 'react'
import TransactionItem from './TransactionItem.jsx'

const ITEMS_PER_PAGE = 5

function TransactionList({
  transactions,
  onDeleteTransaction,
  onEditTransaction,
}) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(
    1,
    Math.ceil(transactions.length / ITEMS_PER_PAGE),
  )

  const safeCurrentPage = Math.min(currentPage, totalPages)

  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE

  const visibleTransactions = useMemo(
    () => transactions.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE,
    ),
    [transactions, startIndex],
  )

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <h3>Belum ada data Transaksi</h3>
      </div>
    )
  }

  return (
    <div className="transaction-list-wrapper">
      <div className="transaction-list">
        {visibleTransactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            onDeleteTransaction={onDeleteTransaction}
            onEditTransaction={onEditTransaction}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination-controls">
          <button
            type="button"
            className="pagination-button"
            disabled={safeCurrentPage === 1}
            onClick={() =>
              setCurrentPage((page) => Math.max(page - 1, 1))
            }
          >
            Sebelumnya
          </button>

          <span className="pagination-info">
            Halaman {safeCurrentPage} dari {totalPages}
          </span>

          <button
            type="button"
            className="pagination-button"
            disabled={safeCurrentPage === totalPages}
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(page + 1, totalPages),
              )
            }
          >
            Selanjutnya
          </button>
        </div>
      )}
    </div>
  )
}

export default TransactionList

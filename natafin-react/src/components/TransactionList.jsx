import { useMemo, useState } from "react";
import TransactionItem from "./TransactionItem.jsx";

const ITEMS_PER_PAGE = 5;

function TransactionList({
  transactions,
  onDeleteTransaction,
  onEditTransaction,
  showActions = true,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("semua");

  const filteredTransactions = useMemo(() => {
    const keyword = searchTerm.trim().toLocaleLowerCase("id-ID");

    return transactions.filter((transaction) => {
      const description = String(transaction.description ?? "")
        .toLocaleLowerCase("id-ID");

      const category = String(transaction.category ?? "")
        .toLocaleLowerCase("id-ID");

      const date = String(transaction.date ?? "")
        .toLocaleLowerCase("id-ID");

      const matchesSearch =
        !keyword ||
        description.includes(keyword) ||
        category.includes(keyword) ||
        date.includes(keyword);

      const matchesType =
        typeFilter === "semua" || transaction.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [transactions, searchTerm, typeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE),
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;

  const visibleTransactions = useMemo(
    () =>
      filteredTransactions.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE,
      ),
    [filteredTransactions, startIndex],
  );

  function handleSearchChange(event) {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }

  function handleTypeChange(event) {
    setTypeFilter(event.target.value);
    setCurrentPage(1);
  }

  function handleResetFilter() {
    setSearchTerm("");
    setTypeFilter("semua");
    setCurrentPage(1);
  }

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <h3>Belum Ada Transaksi</h3>
        <p>Transaksi yang kamu tambahkan akan muncul di sini.</p>
      </div>
    );
  }

  return (
    <div className="transaction-list-wrapper">
      {showActions && (
        <div className="transaction-filter-bar">
          <div className="transaction-search-field">
            <label htmlFor="transaction-search">
              Cari Transaksi
            </label>

            <input
              id="transaction-search"
              type="search"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Cari keterangan, kategori, atau tanggal..."
            />
          </div>

          <div className="transaction-type-field">
            <label htmlFor="transaction-type-filter">
              Jenis Transaksi
            </label>

            <select
              id="transaction-type-filter"
              value={typeFilter}
              onChange={handleTypeChange}
            >
              <option value="semua">Semua Transaksi</option>
              <option value="pemasukan">Pemasukan</option>
              <option value="pengeluaran">Pengeluaran</option>
            </select>
          </div>

          <button
            type="button"
            className="transaction-reset-filter"
            onClick={handleResetFilter}
            disabled={!searchTerm && typeFilter === "semua"}
          >
            Reset
          </button>
        </div>
      )}

      <div className="transaction-result-info">
        Menampilkan {filteredTransactions.length} dari{" "}
        {transactions.length} transaksi
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="empty-state">
          <h3>Transaksi Tidak Ditemukan</h3>
          <p>
            Tidak ada transaksi yang sesuai dengan pencarian atau filter.
          </p>

          <button
            type="button"
            className="button button-secondary"
            onClick={handleResetFilter}
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <>
          <div className="transaction-list">
            {visibleTransactions.map((transaction) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
                onDeleteTransaction={onDeleteTransaction}
                onEditTransaction={onEditTransaction}
                showActions={showActions}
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
        </>
      )}
    </div>
  );
}

export default TransactionList;
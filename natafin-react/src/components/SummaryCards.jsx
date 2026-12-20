import { useMemo } from "react";
import SummaryCard from "./SummaryCard.jsx";
import { hitungRingkasan } from "../utils/hitungRingkasan.js";

function formatRupiah(nominal) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Math.abs(nominal));
}

function buatTanggalKey(tanggal) {
  if (!tanggal) return "";

  if (typeof tanggal === "string") {
    return tanggal.slice(0, 10);
  }

  if (tanggal instanceof Date && !Number.isNaN(tanggal.getTime())) {
    const tahun = tanggal.getFullYear();
    const bulan = String(tanggal.getMonth() + 1).padStart(2, "0");
    const hari = String(tanggal.getDate()).padStart(2, "0");

    return `${tahun}-${bulan}-${hari}`;
  }

  return "";
}

function hitungTotalPengeluaran(data) {
  return data.reduce((total, transaksi) => {
    if (transaksi.type !== "pengeluaran") {
      return total;
    }

    return total + Math.abs(Number(transaksi.amount) || 0);
  }, 0);
}

function SummaryCards({ transactions }) {
  const ringkasan = useMemo(() => {
    const hasil = hitungRingkasan(transactions);
    const sekarang = new Date();

    const tahun = String(sekarang.getFullYear());
    const bulan = `${tahun}-${String(
      sekarang.getMonth() + 1,
    ).padStart(2, "0")}`;

    const hari = `${bulan}-${String(
      sekarang.getDate(),
    ).padStart(2, "0")}`;

    const transaksiHariIni = transactions.filter(
      (transaction) => buatTanggalKey(transaction.date) === hari,
    );

    const transaksiBulanIni = transactions.filter(
      (transaction) =>
        buatTanggalKey(transaction.date).startsWith(bulan),
    );

    const transaksiTahunIni = transactions.filter(
      (transaction) =>
        buatTanggalKey(transaction.date).startsWith(tahun),
    );

    return {
      ...hasil,
      totalHariIni: hitungTotalPengeluaran(transaksiHariIni),
      totalBulanIni: hitungTotalPengeluaran(transaksiBulanIni),
      totalTahunIni: hitungTotalPengeluaran(transaksiTahunIni),
    };
  }, [transactions]);

  const ringkasanTambahan = [
    {
      label: "Pengeluaran Hari Ini",
      value: formatRupiah(ringkasan.totalHariIni),
      tone: "expense",
    },
    {
      label: "Pengeluaran Bulan Ini",
      value: formatRupiah(ringkasan.totalBulanIni),
      tone: "expense",
    },
    {
      label: "Pengeluaran Tahun Ini",
      value: formatRupiah(ringkasan.totalTahunIni),
      tone: "expense",
    },
    {
      label: "Total Pemasukan",
      value: formatRupiah(ringkasan.pemasukan),
      tone: "income",
    },
    {
      label: "Total Pengeluaran",
      value: formatRupiah(ringkasan.pengeluaran),
      tone: "expense",
    },
    {
      label: "Total Transaksi",
      value: String(ringkasan.jumlahTransaksi),
      tone: "count",
    },
  ];

  return (
    <section className="summary-dashboard" aria-label="Ringkasan keuangan">
      <article className="summary-card summary-balance summary-balance-large">
        <div className="summary-topline">
          <span className="summary-label">Sisa Saldo</span>
        </div>

        <p className="summary-value">
          {formatRupiah(ringkasan.saldo)}
        </p>
      </article>

      <div className="summary-grid summary-grid-six">
        {ringkasanTambahan.map((item) => (
          <SummaryCard
            key={item.label}
            label={item.label}
            value={item.value}
            tone={item.tone}
          />
        ))}
      </div>
    </section>
  );
}

export default SummaryCards;

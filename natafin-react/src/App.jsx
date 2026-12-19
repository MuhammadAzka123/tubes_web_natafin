import { lazy, Suspense, useEffect, useState } from "react";
import AppHeader from "./components/AppHeader.jsx";
import PageIntro from "./components/PageIntro.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionList from "./components/TransactionList.jsx";
import AppFooter from "./components/AppFooter.jsx";
import ProfilePage from "./components/ProfilePage.jsx";
import { formatTransaksi } from "./utils/formatTransaksi.js";
import AITransactionComposer from "./components/AITransactionComposer.jsx";
import "./App.css";

const ConfirmDialog = lazy(
  () => import("./components/ConfirmDialog.jsx"),
);
const MockApiPanel = lazy(
  () => import("./components/MockApiPanel.jsx"),
);

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/+$/, "");

const API_URL = `${API_BASE_URL}/transactions`;
const AUTH_URL = `${API_BASE_URL}/auth`;

const TOKEN_KEY = "natafin_access_token";
const USER_KEY = "natafin_user_email";

function App() {
  const [accessToken, setAccessToken] = useState(
    () => localStorage.getItem(TOKEN_KEY) ?? "",
  );

  const [userEmail, setUserEmail] = useState(
    () => localStorage.getItem(USER_KEY) ?? "",
  );

  const [activePage, setActivePage] = useState("dashboard");
  const [authMode, setAuthMode] = useState("login");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  const [authMessageType, setAuthMessageType] = useState("error");

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [apiMessage, setApiMessage] = useState("");
  const [apiMessageType, setApiMessageType] = useState("error");

  const [editingTransaction, setEditingTransaction] = useState(null);
  const [transactionDraft, setTransactionDraft] = useState(null);
  const [draftVersion, setDraftVersion] = useState(0);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function ambilTransaksi() {
      if (!accessToken) {
        setTransactions([]);
        setLoading(false);
        setLoadError("");
        return;
      }

      try {
        setLoading(true);
        setLoadError("");

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          signal: controller.signal,
        });

        const data = await response.json();

        if (response.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);

          setAccessToken("");
          setUserEmail("");
          setAuthMessage(
            "Sesi login tidak valid. Silakan login kembali.",
          );
          setAuthMessageType("error");
          return;
        }

        if (!response.ok) {
          throw new Error("Gagal mengambil data transaksi.");
        }

        setTransactions(data.map(formatTransaksi));
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(error.message || "Gagal memuat transaksi.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    ambilTransaksi();

    return () => controller.abort();
  }, [accessToken]);

  async function handleLogin(event) {
    event.preventDefault();
    setAuthMessage("");
    setLoginLoading(true);

    try {
      const response = await fetch(`${AUTH_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const pesan = Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message;

        throw new Error(pesan || "Login gagal.");
      }

      if (!data.accessToken) {
        throw new Error("Access token tidak ditemukan.");
      }

      localStorage.setItem(TOKEN_KEY, data.accessToken);
      localStorage.setItem(
        USER_KEY,
        data.user?.email ?? loginEmail,
      );

      setAccessToken(data.accessToken);
      setUserEmail(data.user?.email ?? loginEmail);
      setLoginPassword("");
    } catch (error) {
      setAuthMessageType("error");
      setAuthMessage(error.message || "Terjadi kesalahan saat login.");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleRegister(event) {
    event.preventDefault();
    setAuthMessage("");
    setLoginLoading(true);

    try {
      const response = await fetch(`${AUTH_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const pesan = Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message;

        throw new Error(pesan || "Registrasi gagal.");
      }

      setAuthMode("login");
      setLoginPassword("");
      setAuthMessageType("success");
      setAuthMessage("Registrasi berhasil. Silakan login.");
    } catch (error) {
      setAuthMessageType("error");
      setAuthMessage(error.message || "Registrasi gagal.");
    } finally {
      setLoginLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    setAccessToken("");
    setUserEmail("");
    setTransactions([]);
    setEditingTransaction(null);
    setTransactionDraft(null);
    setDeleteTarget(null);
    setApiMessage("");
    setLoadError("");
    setAuthMessage("");
    setLoginEmail("");
    setLoginPassword("");
    setAuthMode("login");
    setActivePage("dashboard");
  }

  function handleNavigate(page) {
    setActivePage(page);
    setEditingTransaction(null);
    setTransactionDraft(null);
    setApiMessage("");
    setApiMessageType("error");
  }

  async function tambahTransaksi(dataTransaksi) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        description: dataTransaksi.description,
        amount: dataTransaksi.amount,
        category:
          dataTransaksi.type === "pemasukan"
            ? "income"
            : "expense",
        category_name: dataTransaksi.category,
        transaction_date: dataTransaksi.date,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const pesan = Array.isArray(data.message)
        ? data.message.join(", ")
        : data.message;

      throw new Error(pesan || "Gagal menambahkan transaksi.");
    }

    setTransactions((current) => [
      formatTransaksi(data),
      ...current,
    ]);

    setApiMessageType("success");
    setApiMessage("Transaksi berhasil ditambahkan.");
  }

  async function ubahTransaksi(idTransaksi, dataTransaksi) {
    const response = await fetch(`${API_URL}/${idTransaksi}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        description: dataTransaksi.description,
        amount: dataTransaksi.amount,
        category:
          dataTransaksi.type === "pemasukan"
            ? "income"
            : "expense",
        category_name: dataTransaksi.category,
        transaction_date: dataTransaksi.date,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const pesan = Array.isArray(data.message)
        ? data.message.join(", ")
        : data.message;

      throw new Error(pesan || "Gagal mengubah transaksi.");
    }

    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === idTransaksi
          ? formatTransaksi(data)
          : transaction,
      ),
    );

    setApiMessageType("success");
    setApiMessage("Transaksi berhasil diperbarui.");
  }

  function mulaiHapusTransaksi(idTransaksi) {
    const transaksi = transactions.find(
      (item) => item.id === idTransaksi,
    );

    if (transaksi) {
      setDeleteTarget(transaksi);
      setApiMessage("");
      setApiMessageType("error");
    }
  }

  async function konfirmasiHapusTransaksi() {
    if (!deleteTarget) return;

    try {
      const response = await fetch(
        `${API_URL}/${deleteTarget.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        const pesan = Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message;

        throw new Error(pesan || "Gagal menghapus transaksi.");
      }

      setTransactions((current) =>
        current.filter(
          (transaction) => transaction.id !== deleteTarget.id,
        ),
      );

      if (editingTransaction?.id === deleteTarget.id) {
        setEditingTransaction(null);
      }

      setApiMessageType("success");
      setApiMessage("Transaksi berhasil dihapus.");
    } catch (error) {
      setApiMessageType("error");
      setApiMessage(error.message || "Gagal menghapus transaksi.");
    } finally {
      setDeleteTarget(null);
    }
  }

  function mulaiEditTransaksi(transaction) {
    setEditingTransaction(transaction);
    setTransactionDraft(null);
    setActivePage("add");
    setApiMessage("");
    setApiMessageType("error");
  }

  function batalkanEditTransaksi() {
    setEditingTransaction(null);
    setActivePage("transactions");
  }

  function handleApplyAIDraft(draft) {
    setTransactionDraft({
      type:
        draft.category === "income"
          ? "pemasukan"
          : "pengeluaran",
      category: draft.category_name,
      amount: draft.amount ?? "",
      date: draft.transaction_date,
      description: draft.description,
    });

    setDraftVersion((version) => version + 1);
    setApiMessage("");
    setApiMessageType("error");
    setActivePage("add");
  }

  if (!accessToken) {
    return (
      <div className="app-shell">
        <header className="app-header auth-header">
          <div className="header-inner">
            <span className="brand-name">NataFin</span>
          </div>
        </header>

        <main className="auth-page">
          <section className="auth-card">
            <div className="auth-card-heading">
              <h1>
                {authMode === "login" ? "Login" : "Register"}
              </h1>
            </div>

            <form
              className="auth-form"
              onSubmit={
                authMode === "login"
                  ? handleLogin
                  : handleRegister
              }
            >
              <div className="auth-field">
                <label htmlFor="login-email">Email</label>

                <input
                  className="auth-input-no-icon"
                  id="login-email"
                  type="email"
                  value={loginEmail}
                  onChange={(event) =>
                    setLoginEmail(event.target.value)
                  }
                  placeholder="Masukkan email"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="login-password">Password</label>

                <input
                  className="auth-input-no-icon"
                  id="login-password"
                  type="password"
                  value={loginPassword}
                  onChange={(event) =>
                    setLoginPassword(event.target.value)
                  }
                  placeholder="Masukkan password"
                  autoComplete={
                    authMode === "login"
                      ? "current-password"
                      : "new-password"
                  }
                  minLength={
                    authMode === "register" ? 8 : undefined
                  }
                  required
                />
              </div>

              {authMessage && (
                <p
                  className={`auth-message auth-message-${authMessageType}`}
                  role="alert"
                >
                  {authMessage}
                </p>
              )}

              <button
                className="auth-primary-button"
                type="submit"
                disabled={loginLoading}
              >
                {loginLoading
                  ? "Memproses..."
                  : authMode === "login"
                    ? "Masuk"
                    : "Daftar"}
              </button>
            </form>

            <p className="auth-switch-text">
              {authMode === "login"
                ? "Belum punya akun?"
                : "Sudah punya akun?"}

              <button
                type="button"
                onClick={() => {
                  setAuthMode(
                    authMode === "login"
                      ? "register"
                      : "login",
                  );
                  setAuthMessage("");
                  setLoginPassword("");
                }}
              >
                {authMode === "login" ? "Register" : "Login"}
              </button>
            </p>
          </section>
        </main>

        <AppFooter year={2026} />
      </div>
    );
  }

  const dashboardTransactions = transactions.slice(0, 5);

  const transactionLoadingState = loading ? (
    <p className="view-status">Memuat daftar transaksi...</p>
  ) : loadError ? (
    <p className="view-status view-status-error" role="alert">
      {loadError}
    </p>
  ) : null;

  return (
    <div className="app-shell">
      <AppHeader
        title="NataFin"
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      <main className="main-container app-main-container">
        {activePage === "dashboard" && (
          <>
            <PageIntro title="Dashboard" />

            <SummaryCards transactions={transactions} />

            <section
              className="panel dashboard-transactions-panel"
              aria-labelledby="dashboard-transactions-heading"
            >
              <div className="panel-heading list-heading">
                <div>
                  <h2 id="dashboard-transactions-heading">
                    Transaksi Terbaru
                  </h2>

                  <p className="panel-subtitle">
                    Ringkasan lima transaksi terakhir.
                  </p>
                </div>

                <span className="count-pill">
                  {transactions.length} transaksi
                </span>
              </div>

              {transactionLoadingState || (
                <TransactionList
                  transactions={dashboardTransactions}
                  showActions={false}
                />
              )}

              <div className="dashboard-list-footer">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => handleNavigate("transactions")}
                >
                  Lihat Semua Transaksi
                </button>
              </div>
            </section>
          </>
        )}

        {activePage === "transactions" && (
          <>
            <div className="view-title-row">
              <PageIntro title="Daftar Transaksi" />

              <button
                type="button"
                className="button button-primary"
                onClick={() => handleNavigate("add")}
              >
                + Tambah Transaksi
              </button>
            </div>

            <section
              className="panel transactions-page-panel"
              aria-labelledby="transactions-heading"
            >
              <div className="panel-heading list-heading">
                <div>
                  <h2 id="transactions-heading">
                    Semua Transaksi
                  </h2>

                  <p className="panel-subtitle">
                    Cari, filter, edit, atau hapus transaksi kamu.
                  </p>
                </div>

                <span className="count-pill">
                  {transactions.length} transaksi
                </span>
              </div>

              {apiMessage && (
                <p
                  className={`view-status view-status-${apiMessageType}`}
                  role={apiMessageType === "error" ? "alert" : "status"}
                >
                  {apiMessage}
                </p>
              )}

              {transactionLoadingState || (
                <TransactionList
                  transactions={transactions}
                  onDeleteTransaction={mulaiHapusTransaksi}
                  onEditTransaction={mulaiEditTransaksi}
                  showActions
                />
              )}
            </section>
          </>
        )}

        {activePage === "add" && (
          <>
            <PageIntro
              title={
                editingTransaction
                  ? "Edit Transaksi"
                  : "Tambah Transaksi"
              }
            />

            <section
              className="panel form-page-panel"
              aria-labelledby="form-heading"
            >
              <div className="panel-heading">
                <h2 id="form-heading">
                  {editingTransaction
                    ? "Ubah Data Transaksi"
                    : "Catat Transaksi Baru"}
                </h2>

                <p className="panel-subtitle">
                  {editingTransaction
                    ? "Perbarui informasi transaksi yang dipilih."
                    : "Catat transaksi secara manual atau bantu proses pencatatan dengan AI."}
                </p>
              </div>

              {apiMessage && (
                <p
                  className={`view-status view-status-${apiMessageType}`}
                  role={apiMessageType === "error" ? "alert" : "status"}
                >
                  {apiMessage}
                </p>
              )}

              {!editingTransaction && (
                <AITransactionComposer
                  accessToken={accessToken}
                  onApplyDraft={handleApplyAIDraft}
                />
              )}

              <TransactionForm
                key={
                  editingTransaction?.id ??
                  (transactionDraft
                    ? `draft-${draftVersion}`
                    : "new")
                }
                onAddTransaction={tambahTransaksi}
                editingTransaction={editingTransaction}
                onUpdateTransaction={ubahTransaksi}
                onCancelEdit={batalkanEditTransaksi}
                draftTransaction={transactionDraft}
              />
            </section>
          </>
        )}

        {activePage === "financial" && (
          <>
            <PageIntro title="Detail Keuangan" />

            <SummaryCards transactions={transactions} />

            <section
              className="panel transactions-page-panel"
              aria-labelledby="financial-history-heading"
            >
              <div className="panel-heading list-heading">
                <div>
                  <h2 id="financial-history-heading">
                    Riwayat Keuangan
                  </h2>

                  <p className="panel-subtitle">
                    Seluruh transaksi yang tercatat pada NataFin.
                  </p>
                </div>

                <span className="count-pill">
                  {transactions.length} transaksi
                </span>
              </div>

              {transactionLoadingState || (
                <TransactionList
                  transactions={transactions}
                  showActions={false}
                />
              )}
            </section>
          </>
        )}

        {activePage === "mock" && (
          <>
            <PageIntro title="Contoh Transaksi" />

            <p className="view-description">
              Halaman ini menampilkan contoh pengambilan data
              menggunakan JSON Server sebagai Mock API.
            </p>

            <Suspense
              fallback={
                <p className="view-status">
                  Memuat contoh transaksi...
                </p>
              }
            >
              <MockApiPanel />
            </Suspense>
          </>
        )}

        {activePage === "profile" && (
          <>
            <PageIntro title="Profil Saya" />

            <ProfilePage
              userEmail={userEmail}
              onLogout={handleLogout}
            />
          </>
        )}
      </main>

      {deleteTarget && (
        <Suspense fallback={null}>
          <ConfirmDialog
            open={Boolean(deleteTarget)}
            title="Hapus transaksi ini?"
            message={`Keterangan: ${deleteTarget.description}\n\nData yang dihapus tidak bisa dikembalikan.`}
            confirmLabel="Ya, Hapus"
            onConfirm={konfirmasiHapusTransaksi}
            onCancel={() => setDeleteTarget(null)}
          />
        </Suspense>
      )}

      <AppFooter year={2026} />
    </div>
  );
}

export default App;
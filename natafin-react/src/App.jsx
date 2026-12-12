import { lazy, Suspense, useEffect, useState } from "react";
import AppHeader from "./components/AppHeader.jsx";
import PageIntro from "./components/PageIntro.jsx";
import SummaryCards from "./components/SummaryCards.jsx";
import TransactionForm from "./components/TransactionForm.jsx";
import TransactionList from "./components/TransactionList.jsx";
import AppFooter from "./components/AppFooter.jsx";
import { formatTransaksi } from "./utils/formatTransaksi.js";
import AITransactionComposer from "./components/AITransactionComposer.jsx";
import "./App.css";

const ConfirmDialog = lazy(() => import("./components/ConfirmDialog.jsx"));

const MockApiPanel = lazy(() => import("./components/MockApiPanel.jsx"));

const API_URL = "http://localhost:3000/transactions";
const AUTH_URL = "http://localhost:3000/auth";

const TOKEN_KEY = "natafin_access_token";
const USER_KEY = "natafin_user_email";

function App() {
  const [accessToken, setAccessToken] = useState(
    () => localStorage.getItem(TOKEN_KEY) ?? "",
  );

  const [userEmail, setUserEmail] = useState(
    () => localStorage.getItem(USER_KEY) ?? "",
  );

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
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [transactionDraft, setTransactionDraft] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [showMockApiPanel, setShowMockApiPanel] = useState(false);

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
          setAuthMessage("Sesi login tidak valid. Silakan login kembali.");
          setAuthMessageType("error");
          return;
        }

        if (!response.ok) {
          throw new Error("Gagal mengambil data transaksi");
        }

        setTransactions(data.map(formatTransaksi));
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(error.message || "Gagal memuat transaksi");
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

        throw new Error(pesan || "Login gagal");
      }

      if (!data.accessToken) {
        throw new Error("Access token tidak ditemukan");
      }

      localStorage.setItem(TOKEN_KEY, data.accessToken);
      localStorage.setItem(USER_KEY, data.user?.email ?? loginEmail);

      setAccessToken(data.accessToken);
      setUserEmail(data.user?.email ?? loginEmail);
      setLoginPassword("");
    } catch (error) {
      setAuthMessageType("error");
      setAuthMessage(error.message || "Terjadi kesalahan saat login");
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

        throw new Error(pesan || "Registrasi gagal");
      }

      setAuthMode("login");
      setLoginPassword("");
      setAuthMessageType("success");
      setAuthMessage("Registrasi berhasil. Silakan login.");
    } catch (error) {
      setAuthMessageType("error");
      setAuthMessage(error.message || "Registrasi gagal");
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
    setDeleteTarget(null);
    setApiMessage("");
    setLoadError("");
    setAuthMessage("");
    setLoginEmail("");
    setLoginPassword("");
    setAuthMode("login");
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
        category: dataTransaksi.type === "pemasukan" ? "income" : "expense",
        category_name: dataTransaksi.category,
        transaction_date: dataTransaksi.date,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const pesan = Array.isArray(data.message)
        ? data.message.join(", ")
        : data.message;

      throw new Error(pesan || "Gagal menambahkan transaksi");
    }

    setTransactions((current) => [formatTransaksi(data), ...current]);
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
        category: dataTransaksi.type === "pemasukan" ? "income" : "expense",
        category_name: dataTransaksi.category,
        transaction_date: dataTransaksi.date,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const pesan = Array.isArray(data.message)
        ? data.message.join(", ")
        : data.message;

      throw new Error(pesan || "Gagal mengubah transaksi");
    }

    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === idTransaksi ? formatTransaksi(data) : transaction,
      ),
    );

    setApiMessage("");
  }

  function mulaiHapusTransaksi(idTransaksi) {
    const transaksi = transactions.find((item) => item.id === idTransaksi);

    if (transaksi) {
      setDeleteTarget(transaksi);
      setApiMessage("");
    }
  }

  async function konfirmasiHapusTransaksi() {
    if (!deleteTarget) return;

    try {
      const response = await fetch(`${API_URL}/${deleteTarget.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        const pesan = Array.isArray(data.message)
          ? data.message.join(", ")
          : data.message;

        throw new Error(pesan || "Gagal menghapus transaksi");
      }

      setTransactions((current) =>
        current.filter((transaction) => transaction.id !== deleteTarget.id),
      );

      if (editingTransaction?.id === deleteTarget.id) {
        setEditingTransaction(null);
      }

      setApiMessage("");
    } catch (error) {
      setApiMessage(error.message || "Gagal menghapus transaksi");
    } finally {
      setDeleteTarget(null);
    }
  }

  function mulaiEditTransaksi(transaction) {
    setEditingTransaction(transaction);
    setApiMessage("");
  }

  function batalkanEditTransaksi() {
    setEditingTransaction(null);
  }

  function handleDraftApplied() {
    setTransactionDraft(null);
  }

  function handleApplyAIDraft(draft) {
    setTransactionDraft({
      type: draft.category === "income" ? "pemasukan" : "pengeluaran",
      category: draft.category_name,
      amount: draft.amount ?? "",
      date: draft.transaction_date,
      description: draft.description,
    });

    setApiMessage("");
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
              <h1>{authMode === "login" ? "Login" : "Register"}</h1>
            </div>

            <form
              className="auth-form"
              onSubmit={authMode === "login" ? handleLogin : handleRegister}
            >
              <div className="auth-field">
                <label htmlFor="login-email">Email</label>

                <input
                  className="auth-input-no-icon"
                  id="login-email"
                  type="email"
                  value={loginEmail}
                  onChange={(event) => setLoginEmail(event.target.value)}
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
                  onChange={(event) => setLoginPassword(event.target.value)}
                  placeholder="Masukkan password"
                  autoComplete={
                    authMode === "login" ? "current-password" : "new-password"
                  }
                  minLength={authMode === "register" ? 8 : undefined}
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
              {authMode === "login" ? "Belum punya akun?" : "Sudah punya akun?"}

              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === "login" ? "register" : "login");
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

  return (
    <div className="app-shell">
      <AppHeader
        title="NataFin"
        userEmail={userEmail}
        onLogout={handleLogout}
      />

      <main id="dashboard" className="main-container">
        <div className="dashboard-user-label">
          Masuk sebagai <strong>{userEmail}</strong>
        </div>

        <PageIntro title="Dashboard" />

        <SummaryCards transactions={transactions} />

        <div className="mock-api-toggle">
          <button
            type="button"
            className="button button-secondary"
            onClick={() => setShowMockApiPanel((current) => !current)}
          >
            {showMockApiPanel
              ? "Sembunyikan Contoh Transaksi"
              : "Tampilkan Contoh Transaksi"}
          </button>
        </div>

        {showMockApiPanel && (
          <Suspense fallback={<p>Memuat contoh transaksi...</p>}>
            <MockApiPanel />
          </Suspense>
        )}

        <div id="transaksi" className="workspace-grid">
          <section className="panel form-panel" aria-labelledby="form-heading">
            <div className="panel-heading">
              <h2 id="form-heading">
                {editingTransaction ? "Edit Transaksi" : "Tambah Transaksi"}
              </h2>
            </div>

            {!editingTransaction && (
              <AITransactionComposer
                accessToken={accessToken}
                onApplyDraft={handleApplyAIDraft}
              />
            )}

            <TransactionForm
              key={editingTransaction?.id ?? "new"}
              onAddTransaction={tambahTransaksi}
              editingTransaction={editingTransaction}
              onUpdateTransaction={ubahTransaksi}
              onCancelEdit={batalkanEditTransaksi}
              draftTransaction={transactionDraft}
              onDraftApplied={handleDraftApplied}
            />
          </section>

          <section
            className="panel transactions-panel"
            aria-labelledby="list-heading"
          >
            <div className="panel-heading list-heading">
              <div>
                <h2 id="list-heading">Daftar Transaksi</h2>
              </div>

              <span className="count-pill">
                {transactions.length} transaksi
              </span>
            </div>

            {apiMessage && <p role="alert">{apiMessage}</p>}

            {loading ? (
              <p>Memuat daftar transaksi...</p>
            ) : loadError ? (
              <p role="alert">{loadError}</p>
            ) : (
              <TransactionList
                transactions={transactions}
                onDeleteTransaction={mulaiHapusTransaksi}
                onEditTransaction={mulaiEditTransaksi}
              />
            )}
          </section>
        </div>
      </main>

      {deleteTarget && (
        <Suspense fallback={null}>
          <ConfirmDialog
            open={Boolean(deleteTarget)}
            title="Hapus transaksi ini?"
            message={`Keterangan: ${deleteTarget.description}\n\nPeringatan: Data yang dihapus tidak bisa dikembalikan.`}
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

import { useState } from "react";

function getDefaultName(email) {
  const username = email?.split("@")[0] || "Pengguna";
  const firstName = username.split(/[._-]/)[0];

  return firstName.charAt(0).toUpperCase() + firstName.slice(1);
}

function loadProfile(email) {
  const storageKey = `natafin_profile_${email}`;

  try {
    const savedProfile = localStorage.getItem(storageKey);

    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile);

      if (
        parsedProfile &&
        typeof parsedProfile.name === "string" &&
        parsedProfile.name.trim()
      ) {
        return { name: parsedProfile.name };
      }
    }
  } catch {
    return { name: getDefaultName(email) };
  }

  return { name: getDefaultName(email) };
}

function ProfilePage({ userEmail, onLogout }) {
  const [profile, setProfile] = useState(() => loadProfile(userEmail));
  const [formData, setFormData] = useState(() => loadProfile(userEmail));
  const [isEditing, setIsEditing] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  function handleEdit() {
    setFormData(profile);
    setIsEditing(true);
    setSaveMessage("");
  }

  function handleCancel() {
    setFormData(profile);
    setIsEditing(false);
    setSaveMessage("");
  }

  function handleSave(event) {
    event.preventDefault();

    if (!formData.name.trim()) {
      setSaveMessage("Nama tidak boleh kosong.");
      return;
    }

    const updatedProfile = {
      name: formData.name.trim(),
    };

    try {
      localStorage.setItem(
        `natafin_profile_${userEmail}`,
        JSON.stringify(updatedProfile),
      );

      setProfile(updatedProfile);
      setFormData(updatedProfile);
      setIsEditing(false);
      setSaveMessage("Profil berhasil diperbarui.");
    } catch {
      setSaveMessage("Profil gagal disimpan di browser.");
    }
  }

  function handleFieldChange(event) {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  return (
    <div className="profile-page-layout">
      <section className="profile-header-card">
        <div className="profile-avatar">{initials}</div>

        <div className="profile-header-info">
          <span className="profile-overline">PROFIL PENGGUNA</span>
          <h2>{profile.name}</h2>
          <p>{userEmail}</p>

          <span className="profile-session-status">
            <span className="profile-status-dot" />
            Sesi aktif
          </span>
        </div>

        {!isEditing && (
          <button
            type="button"
            className="profile-edit-button"
            onClick={handleEdit}
          >
            Ubah Profil
          </button>
        )}
      </section>

      {saveMessage && (
        <p className="profile-feedback" role="status">
          {saveMessage}
        </p>
      )}

      <div className="profile-content">
        <section className="panel profile-card">
          <div className="profile-card-heading">
            <h3>Informasi Pribadi</h3>
            <p>Kelola informasi pribadi akun kamu.</p>
          </div>

          <form onSubmit={handleSave}>
            <div className="profile-form-grid">
              <div className="profile-form-field">
                <label htmlFor="profile-name">Nama Lengkap</label>

                <input
                  id="profile-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleFieldChange}
                  disabled={!isEditing}
                  maxLength={100}
                  required
                />
              </div>

              <div className="profile-form-field">
                <label htmlFor="profile-email">Alamat Email</label>

                <input
                  id="profile-email"
                  type="email"
                  value={userEmail}
                  disabled
                  readOnly
                />

                <span className="profile-field-note">
                  Email digunakan untuk login akun.
                </span>
              </div>
            </div>

            {isEditing && (
              <div className="profile-form-actions">
                <button
                  type="button"
                  className="profile-cancel-button"
                  onClick={handleCancel}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="profile-save-button"
                >
                  Simpan Perubahan
                </button>
              </div>
            )}
          </form>
        </section>

        <section className="panel profile-card">
          <div className="profile-card-heading">
            <h3>Keamanan dan Akun</h3>
            <p>Informasi status akun dan sesi login kamu.</p>
          </div>

          <div className="profile-security-row">
            <div>
              <strong>Status Akun</strong>
              <p>Akun sedang digunakan dan dalam keadaan aktif.</p>
            </div>

            <span className="profile-security-badge">Aktif</span>
          </div>

          <div className="profile-security-row">
            <div>
              <strong>Email Akun</strong>
              <p>{userEmail}</p>
            </div>

            <span className="profile-security-badge">Terdaftar</span>
          </div>
        </section>

        <section className="profile-logout-card">
          <div>
            <h3>Keluar dari Akun</h3>
            <p>
              Akhiri sesi login NataFin pada browser yang sedang digunakan.
            </p>
          </div>

          <button
            type="button"
            className="profile-logout-action"
            onClick={onLogout}
          >
            Keluar dari Akun
          </button>
        </section>
      </div>
    </div>
  );
}

export default ProfilePage;
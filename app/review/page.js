"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const IconImage = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#6366f1">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
  </svg>
);

const IconEdit = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#6366f1">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
  </svg>
);

// ─── Floating-label Field wrappers ────────────────────────────────────────────

function Field({ id, label, value, onChange, type = "text" }) {
  return (
    <div className="field-wrap">
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="field-input"
      />
      <label htmlFor={id} className="field-label">{label}</label>
    </div>
  );
}

function FieldArea({ id, label, value, onChange }) {
  return (
    <div className="field-wrap">
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="field-textarea"
      />
      <label htmlFor={id} className="field-label">{label}</label>
    </div>
  );
}

// ─── Review Page ──────────────────────────────────────────────────────────────

export default function ReviewPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [form, setForm] = useState({
    nik: "", nama: "", tempatTanggalLahir: "", alamat: "", rtRw: "", image: null,
  });

  useEffect(() => {
    const raw = sessionStorage.getItem("draft_scan");
    if (raw) {
      try {
        const d = JSON.parse(raw);
        setForm({
          nik: d.nik || "",
          nama: d.nama || "",
          tempatTanggalLahir: d.tempatTanggalLahir || "",
          alamat: d.alamat || "",
          rtRw: d.rtRw || "",
          image: d.image || null,
        });
      } catch (e) { console.error(e); }
    }
    setIsLoading(false);
  }, []);

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

  const splitTTL = (ttl) => {
    if (!ttl) return { tempat_lahir: "-", tanggal_lahir: "-" };
    const parts = ttl.split(",");
    return parts.length >= 2
      ? { tempat_lahir: parts[0].trim(), tanggal_lahir: parts.slice(1).join(",").trim() }
      : { tempat_lahir: "-", tanggal_lahir: ttl.trim() };
  };

  const handleSave = () => {
    try {
      const stored = localStorage.getItem("data_warga");
      let arr = [];
      if (stored) { const p = JSON.parse(stored); if (Array.isArray(p)) arr = p; }

      const record = {
        id: Date.now(),
        nik: form.nik,
        nama: form.nama,
        alamat: form.alamat,
        rt_rw: form.rtRw,
        ...splitTTL(form.tempatTanggalLahir),
      };

      arr.unshift(record);
      localStorage.setItem("data_warga", JSON.stringify(arr));
      sessionStorage.removeItem("draft_scan");
      router.push("/");
    } catch (e) {
      console.error(e);
      alert("Terjadi kesalahan saat menyimpan data.");
    }
  };

  const handleRetake = () => {
    sessionStorage.removeItem("draft_scan");
    router.push("/scanner");
  };

  if (isLoading) {
    return (
      <div style={{ minHeight: "100vh", background: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 36, height: 36, border: "3px solid #6366f1", borderTopColor: "transparent", borderRadius: "50%" }} className="spinner" />
      </div>
    );
  }

  return (
    <div className="review-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="nav-brand">
            <div>
              <div className="nav-title">Human-in-the-Loop</div>
              <div className="nav-sub">Verifikasi Data Warga</div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main */}
      <div className="review-main">
        <div className="review-grid">

          {/* Left — Image Preview */}
          <div className="anim-fade">
            <div className="section-title">
              <IconImage />
              Pratinjau KTP/KK
            </div>
            <div className="preview-frame">
              <div className="preview-inner">
                {form.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.image} alt="Pratinjau Dokumen" />
                ) : (
                  <p className="preview-empty">Tidak ada gambar tersedia</p>
                )}
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="anim-fade-d1" style={{ display: "flex", flexDirection: "column" }}>
            <div className="section-title">
              <IconEdit />
              Periksa &amp; Perbaiki Data
            </div>

            <div className="form-card">
              <div className="form-card-bar" />
              <div className="form-card-body">
                <p className="form-card-desc">
                  Pastikan data yang diekstrak oleh AI sudah benar. Silakan lakukan perbaikan jika ada kesalahan pembacaan.
                </p>

                <div className="form-fields">
                  <Field id="nik" label="NIK (16 Digit)" type="number" value={form.nik} onChange={set("nik")} />
                  <Field id="nama" label="Nama Lengkap" value={form.nama} onChange={set("nama")} />
                  <Field id="ttl" label="Tempat, Tanggal Lahir" value={form.tempatTanggalLahir} onChange={set("tempatTanggalLahir")} />
                  <FieldArea id="alamat" label="Alamat" value={form.alamat} onChange={set("alamat")} />
                  <Field id="rtrw" label="RT/RW" value={form.rtRw} onChange={set("rtRw")} />
                </div>

                <div className="form-actions">
                  <button className="btn-retake" onClick={handleRetake}>Ulangi Scan</button>
                  <button className="btn-save" onClick={handleSave}>Simpan Data Warga</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// ─── Icons ───────────────────────────────────────────────────────────────────

const IconUsers = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
  </svg>
);

const IconScan = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
  </svg>
);

const IconSparkles = ({ size = 16 }) => (
  <svg width={size} height={size} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
  </svg>
);

const IconTrash = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);

const IconEye = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </svg>
);

const IconChartBar = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
  </svg>
);

const IconDocument = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
  </svg>
);

const IconClock = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);

const IconInbox = () => (
  <svg width="48" height="48" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="#94a3b8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-17.5 0V18a2.25 2.25 0 0 0 2.25 2.25h13.5A2.25 2.25 0 0 0 21.75 18v-4.5m-17.5 0V6.108c0-1.135.845-2.098 1.976-2.192a48.424 48.424 0 0 1 11.048 0c1.131.094 1.976 1.057 1.976 2.192V13.5" />
  </svg>
);

const IconX = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
);

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Selamat Pagi";
  if (h < 15) return "Selamat Siang";
  if (h < 18) return "Selamat Sore";
  return "Selamat Malam";
}

function getCurrentDate() {
  return new Date().toLocaleDateString("id-ID", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

// ─── Delete Modal ─────────────────────────────────────────────────────────────

function DeleteModal({ isOpen, onClose, onConfirm, wargaName }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-box">
        <div className="modal-header">
          <div className="modal-icon-wrap red"><IconTrash /></div>
          <h3 className="modal-title">Hapus Data</h3>
        </div>
        <p className="modal-desc">
          Apakah Anda yakin ingin menghapus data{" "}
          <strong>{wargaName}</strong>? Tindakan ini tidak dapat dibatalkan.
        </p>
        <div className="modal-actions">
          <button className="btn-modal-cancel" onClick={onClose}>Batal</button>
          <button className="btn-modal-danger" onClick={onConfirm}>Ya, Hapus</button>
        </div>
      </div>
    </div>
  );
}

// ─── Detail Modal ─────────────────────────────────────────────────────────────

function DetailModal({ isOpen, onClose, warga }) {
  if (!isOpen || !warga) return null;
  const fields = [
    { label: "NIK", value: warga.nik },
    { label: "Nama Lengkap", value: warga.nama },
    { label: "Tempat Lahir", value: warga.tempat_lahir || "-" },
    { label: "Tanggal Lahir", value: warga.tanggal_lahir || "-" },
    { label: "Jenis Kelamin", value: warga.jenis_kelamin || "-" },
    { label: "Alamat", value: warga.alamat || "-" },
    { label: "RT/RW", value: warga.rt_rw || "-" },
    { label: "Kelurahan/Desa", value: warga.kelurahan || "-" },
    { label: "Kecamatan", value: warga.kecamatan || "-" },
    { label: "Agama", value: warga.agama || "-" },
    { label: "Status Perkawinan", value: warga.status_kawin || "-" },
    { label: "Pekerjaan", value: warga.pekerjaan || "-" },
    { label: "Kewarganegaraan", value: warga.kewarganegaraan || "-" },
  ];
  return (
    <div className="modal-overlay">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-box wide">
        <div className="detail-header">
          <div className="modal-header" style={{ margin: 0 }}>
            <div className="modal-icon-wrap indigo"><IconDocument /></div>
            <h3 className="modal-title">Detail Warga</h3>
          </div>
          <button className="detail-close-btn" onClick={onClose}><IconX /></button>
        </div>
        {fields.map(f => (
          <div key={f.label} className="detail-field">
            <span className="detail-field-label">{f.label}</span>
            <span className="detail-field-value">{f.value}</span>
          </div>
        ))}
        <button className="btn-modal-close" onClick={onClose}>Tutup</button>
      </div>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const router = useRouter();
  const [dataWarga, setDataWarga] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ open: false, index: null, name: "" });
  const [detailModal, setDetailModal] = useState({ open: false, warga: null });

  useEffect(() => {
    try {
      const stored = localStorage.getItem("data_warga");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) setDataWarga(parsed);
      }
    } catch (e) { console.error(e); }
    setIsLoaded(true);
  }, []);

  const totalWarga = dataWarga.length;

  const handleDelete = () => {
    const updated = dataWarga.filter((_, i) => i !== deleteModal.index);
    setDataWarga(updated);
    localStorage.setItem("data_warga", JSON.stringify(updated));
    setDeleteModal({ open: false, index: null, name: "" });
  };

  const laki = dataWarga.filter(w => w.jenis_kelamin?.toLowerCase() === "laki-laki").length;
  const perempuan = dataWarga.filter(w => w.jenis_kelamin?.toLowerCase() === "perempuan").length;
  const lainnya = totalWarga - laki - perempuan;

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC" }}>

      {/* ── Navbar ───────────────────────────────────────────────────────── */}
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="nav-brand">
            <div className="nav-logo"><span>W</span></div>
            <div>
              <div className="nav-title">WargaKu-Pintar</div>
              <div className="nav-sub">Sistem Informasi Kependudukan</div>
            </div>
          </div>
          <div className="nav-right">
            <div className="badge-aktif">
              <span className="badge-aktif-dot pulse-dot" />
              <span>Sistem Aktif</span>
            </div>
            <div className="avatar"><span>A</span></div>
          </div>
        </div>
      </nav>

      {/* ── Main ─────────────────────────────────────────────────────────── */}
      <div className="main-content">
        <div className="bento-grid">

          {/* ── Hero Card ──────────────────────────────────────────────── */}
          <div className="card col-span-2 anim-fade">
            <div className="card-accent-bar" />
            <div className="card-body">
              <p className="greeting-date">{getCurrentDate()}</p>
              <h2 className="greeting-h2">{getGreeting()}, Admin! 👋</h2>
              <p className="greeting-p">
                Kelola data kependudukan warga dengan mudah dan cerdas menggunakan teknologi AI.
              </p>

              {/* Stat Pills */}
              <div className="stats-row">
                <div className="stat-pill indigo anim-fade-d1">
                  <div className="stat-pill-icon"><IconUsers /></div>
                  <div>
                    <div className="stat-label">Total Warga</div>
                    <div className="stat-value">{isLoaded ? totalWarga : "…"}</div>
                  </div>
                </div>
                <div className="stat-pill cyan anim-fade-d2">
                  <div className="stat-pill-icon"><IconDocument /></div>
                  <div>
                    <div className="stat-label">Data KTP</div>
                    <div className="stat-value">{isLoaded ? totalWarga : "…"}</div>
                  </div>
                </div>
                <div className="stat-pill emerald anim-fade-d3">
                  <div className="stat-pill-icon"><IconClock /></div>
                  <div>
                    <div className="stat-label">Terakhir Update</div>
                    <div className="stat-value" style={{ fontSize: "1rem" }}>
                      {isLoaded && totalWarga > 0 ? "Hari ini" : "–"}
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <button className="btn-scan" onClick={() => router.push("/scanner")}>
                <IconScan />
                <span>Pindai KTP/KK (AI)</span>
                <IconSparkles size={15} />
              </button>
            </div>
          </div>

          {/* ── Ringkasan Panel ─────────────────────────────────────────── */}
          <div className="card anim-fade-d1">
            <div className="card-accent-bar indigo" />
            <div className="card-body-sm">
              <div className="panel-header">
                <div className="panel-icon-wrap"><IconChartBar /></div>
                <div>
                  <div className="panel-title">Ringkasan Data</div>
                </div>
              </div>
              <div className="ringkasan-row">
                <span className="ringkasan-label">Laki-laki</span>
                <span className="ringkasan-value">{isLoaded ? laki : "…"}</span>
              </div>
              <div className="ringkasan-row">
                <span className="ringkasan-label">Perempuan</span>
                <span className="ringkasan-value">{isLoaded ? perempuan : "…"}</span>
              </div>
              <div className="ringkasan-row">
                <span className="ringkasan-label">Lainnya</span>
                <span className="ringkasan-value">{isLoaded ? lainnya : "…"}</span>
              </div>
              <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: "1rem", marginTop: "0.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="ringkasan-total-label">Total Tercatat</span>
                <span className="ringkasan-total-value">{isLoaded ? totalWarga : "…"}</span>
              </div>
            </div>
          </div>

          {/* ── Table Card ─────────────────────────────────────────────── */}
          <div className="card col-span-3 anim-fade-d2">
            <div className="card-accent-bar green" />
            <div className="card-body">
              <div className="panel-header">
                <div className="panel-icon-wrap"><IconUsers /></div>
                <div>
                  <div className="panel-title">Riwayat Data Warga</div>
                  <div className="panel-subtitle">{totalWarga} data terdaftar</div>
                </div>
              </div>

              {!isLoaded ? (
                <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}>
                  <div style={{ width: 32, height: 32, border: "3px solid #6366f1", borderTopColor: "transparent", borderRadius: "50%" }} className="spinner" />
                </div>
              ) : dataWarga.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon-wrap"><IconInbox /></div>
                  <p className="empty-title">Belum ada data warga</p>
                  <p className="empty-desc">Mulai tambahkan data warga dengan memindai KTP atau KK menggunakan fitur AI.</p>
                  <button className="btn-primary" onClick={() => router.push("/scanner")}>
                    <IconScan />
                    <span>Pindai Sekarang</span>
                  </button>
                </div>
              ) : (
                <div style={{ overflowX: "auto", marginLeft: "-2rem", marginRight: "-2rem" }}>
                  <table className="warga-table">
                    <thead>
                      <tr>
                        <th>No</th>
                        <th>NIK</th>
                        <th>Nama</th>
                        <th>Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dataWarga.map((w, i) => (
                        <tr key={w.nik || i}>
                          <td>{i + 1}</td>
                          <td><span className="td-nik">{w.nik || "–"}</span></td>
                          <td><span className="td-nama">{w.nama || "–"}</span></td>
                          <td>
                            <div className="table-actions">
                              <button className="btn-icon view" title="Detail" onClick={() => setDetailModal({ open: true, warga: w })}>
                                <IconEye />
                              </button>
                              <button className="btn-icon del" title="Hapus" onClick={() => setDeleteModal({ open: true, index: i, name: w.nama || "warga ini" })}>
                                <IconTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="footer">© {new Date().getFullYear()} WargaKu-Pintar — Sistem Informasi Kependudukan Cerdas</div>
      </div>

      <DeleteModal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, index: null, name: "" })}
        onConfirm={handleDelete}
        wargaName={deleteModal.name}
      />
      <DetailModal
        isOpen={detailModal.open}
        onClose={() => setDetailModal({ open: false, warga: null })}
        warga={detailModal.warga}
      />
    </div>
  );
}

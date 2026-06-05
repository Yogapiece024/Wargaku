"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const IconCamera = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
  </svg>
);

const IconUpload = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
  </svg>
);

const IconSparkles = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
  </svg>
);

const IconBack = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
  </svg>
);

export default function ScannerPage() {
  const router = useRouter();
  const [previewImage, setPreviewImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleProcess = () => {
    if (!previewImage) return;
    setIsProcessing(true);
    setTimeout(() => {
      try {
        const dummyData = {
          nik: "3271234567890001",
          nama: "Budi Santoso",
          tempatTanggalLahir: "Jakarta, 15-08-1990",
          alamat: "Jl. Merdeka No.1",
          rtRw: "001/002",
          image: previewImage,
        };
        sessionStorage.setItem("draft_scan", JSON.stringify(dummyData));
        router.push("/review");
      } catch (err) {
        console.error(err);
        setIsProcessing(false);
      }
    }, 3000);
  };

  return (
    <div className="scanner-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="nav-brand">
            <button className="btn-back" onClick={() => router.push("/")}><IconBack /></button>
            <div>
              <div className="nav-title">Scanner AI</div>
              <div className="nav-sub">Pindai Dokumen Kependudukan</div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main */}
      <div className="scanner-main">
        <div className="card anim-fade" style={{ overflow: "hidden" }}>
          <div style={{ height: 4, background: "linear-gradient(90deg,#06b6d4,#6366f1)" }} />
          <div className="card-body">
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.4rem" }}>
                Pindai KTP atau KK
              </h2>
              <p style={{ fontSize: "0.85rem", color: "#64748b", lineHeight: 1.6 }}>
                Unggah foto dokumen atau ambil gambar langsung. AI kami akan mengekstrak data secara otomatis.
              </p>
            </div>

            {/* Upload / Preview */}
            {!previewImage ? (
              <label className="upload-zone">
                <div className="upload-icon-circle"><IconCamera /></div>
                <p className="upload-label">Klik untuk foto atau unggah gambar</p>
                <p className="upload-hint">PNG, JPG, JPEG (Maks. 5MB)</p>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="upload-input"
                  onChange={handleImageChange}
                />
              </label>
            ) : (
              <div className="preview-box">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={previewImage} alt="Preview" />
                <div className="preview-overlay">
                  <label className="btn-change-photo">
                    <IconUpload />
                    <span>Ganti Foto</span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      style={{ display: "none" }}
                      onChange={handleImageChange}
                    />
                  </label>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="scan-action-row">
              <button
                className="btn-neutral"
                onClick={() => router.push("/")}
                disabled={isProcessing}
                style={{ flex: 1 }}
              >
                Batal
              </button>
              <button
                className="btn-process"
                onClick={handleProcess}
                disabled={!previewImage || isProcessing}
              >
                {isProcessing ? (
                  <>
                    <span style={{
                      width: 18, height: 18,
                      border: "2.5px solid rgba(255,255,255,0.4)",
                      borderTopColor: "white",
                      borderRadius: "50%",
                      display: "inline-block",
                    }} className="spinner" />
                    AI sedang memindai dokumen...
                  </>
                ) : (
                  <>
                    <IconSparkles />
                    Proses dengan AI
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

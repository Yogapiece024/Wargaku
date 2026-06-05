"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const DUMMY_DATA = [
  {
    id: 1,
    nik: "3271010101800001",
    nama: "Budi Santoso",
    alamat: "Jl. Merdeka No. 1, Blok A",
    rt_rw: "001/002",
    tempat_lahir: "Jakarta",
    tanggal_lahir: "01-01-1980",
    jenis_kelamin: "Laki-laki",
    kelurahan: "Menteng",
    kecamatan: "Menteng",
    agama: "Islam",
    status_kawin: "Kawin",
    pekerjaan: "Pegawai Negeri Sipil",
    kewarganegaraan: "WNI",
  },
  {
    id: 2,
    nik: "3271020203920002",
    nama: "Siti Rahayu",
    alamat: "Jl. Sudirman No. 45",
    rt_rw: "003/004",
    tempat_lahir: "Bandung",
    tanggal_lahir: "02-03-1992",
    jenis_kelamin: "Perempuan",
    kelurahan: "Senayan",
    kecamatan: "Kebayoran Baru",
    agama: "Islam",
    status_kawin: "Kawin",
    pekerjaan: "Guru",
    kewarganegaraan: "WNI",
  },
  {
    id: 3,
    nik: "3271030508880003",
    nama: "Ahmad Fauzi",
    alamat: "Jl. Gatot Subroto No. 12",
    rt_rw: "005/001",
    tempat_lahir: "Surabaya",
    tanggal_lahir: "05-08-1988",
    jenis_kelamin: "Laki-laki",
    kelurahan: "Kuningan",
    kecamatan: "Setiabudi",
    agama: "Islam",
    status_kawin: "Belum Kawin",
    pekerjaan: "Wiraswasta",
    kewarganegaraan: "WNI",
  },
  {
    id: 4,
    nik: "3271041512950004",
    nama: "Dewi Lestari",
    alamat: "Jl. Kemang Raya No. 7",
    rt_rw: "002/003",
    tempat_lahir: "Yogyakarta",
    tanggal_lahir: "15-12-1995",
    jenis_kelamin: "Perempuan",
    kelurahan: "Kemang",
    kecamatan: "Mampang Prapatan",
    agama: "Kristen",
    status_kawin: "Belum Kawin",
    pekerjaan: "Desainer Grafis",
    kewarganegaraan: "WNI",
  },
  {
    id: 5,
    nik: "3271052207750005",
    nama: "Hendra Wijaya",
    alamat: "Jl. Thamrin No. 88",
    rt_rw: "007/002",
    tempat_lahir: "Medan",
    tanggal_lahir: "22-07-1975",
    jenis_kelamin: "Laki-laki",
    kelurahan: "Gondangdia",
    kecamatan: "Menteng",
    agama: "Buddha",
    status_kawin: "Kawin",
    pekerjaan: "Direktur Perusahaan",
    kewarganegaraan: "WNI",
  },
  {
    id: 6,
    nik: "3271060910990006",
    nama: "Nur Azizah",
    alamat: "Jl. Fatmawati No. 33",
    rt_rw: "004/005",
    tempat_lahir: "Semarang",
    tanggal_lahir: "09-10-1999",
    jenis_kelamin: "Perempuan",
    kelurahan: "Cipete Selatan",
    kecamatan: "Cilandak",
    agama: "Islam",
    status_kawin: "Belum Kawin",
    pekerjaan: "Mahasiswi",
    kewarganegaraan: "WNI",
  },
  {
    id: 7,
    nik: "3271071803700007",
    nama: "Rudi Hartono",
    alamat: "Jl. Hayam Wuruk No. 21",
    rt_rw: "001/001",
    tempat_lahir: "Jakarta",
    tanggal_lahir: "18-03-1970",
    jenis_kelamin: "Laki-laki",
    kelurahan: "Mangga Besar",
    kecamatan: "Taman Sari",
    agama: "Islam",
    status_kawin: "Kawin",
    pekerjaan: "Pedagang",
    kewarganegaraan: "WNI",
  },
  {
    id: 8,
    nik: "3271082506850008",
    nama: "Mega Putri Handayani",
    alamat: "Jl. Pluit Raya No. 15",
    rt_rw: "006/003",
    tempat_lahir: "Padang",
    tanggal_lahir: "25-06-1985",
    jenis_kelamin: "Perempuan",
    kelurahan: "Pluit",
    kecamatan: "Penjaringan",
    agama: "Islam",
    status_kawin: "Kawin",
    pekerjaan: "Dokter Spesialis",
    kewarganegaraan: "WNI",
  },
  {
    id: 9,
    nik: "3271091107830009",
    nama: "Eko Prasetyo",
    alamat: "Jl. Kebon Jeruk No. 9",
    rt_rw: "003/002",
    tempat_lahir: "Solo",
    tanggal_lahir: "11-07-1983",
    jenis_kelamin: "Laki-laki",
    kelurahan: "Kebon Jeruk",
    kecamatan: "Kebon Jeruk",
    agama: "Islam",
    status_kawin: "Kawin",
    pekerjaan: "Insinyur",
    kewarganegaraan: "WNI",
  },
  {
    id: 10,
    nik: "3271102803970010",
    nama: "Rina Kusumawati",
    alamat: "Jl. Puri Indah No. 55",
    rt_rw: "008/004",
    tempat_lahir: "Malang",
    tanggal_lahir: "28-03-1997",
    jenis_kelamin: "Perempuan",
    kelurahan: "Kembangan Selatan",
    kecamatan: "Kembangan",
    agama: "Islam",
    status_kawin: "Belum Kawin",
    pekerjaan: "Akuntan",
    kewarganegaraan: "WNI",
  },
];

export default function SeedPage() {
  const router = useRouter();

  useEffect(() => {
    // Save dummy data to localStorage
    localStorage.setItem("data_warga", JSON.stringify(DUMMY_DATA));
    // Redirect to dashboard after short delay so user can see the success message
    const t = setTimeout(() => router.push("/"), 1500);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#F8FAFC",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: "1rem",
      fontFamily: "Inter, sans-serif",
    }}>
      <div style={{
        background: "white",
        borderRadius: "1.5rem",
        padding: "2.5rem 3rem",
        textAlign: "center",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        border: "1px solid #e2e8f0",
      }}>
        <div style={{
          width: 56, height: 56,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #6366f1, #06b6d4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 1rem",
          boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
        }}>
          <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>
        <h2 style={{ fontSize: "1.3rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.4rem" }}>
          Data Dummy Berhasil Dimuat!
        </h2>
        <p style={{ fontSize: "0.875rem", color: "#64748b" }}>
          {DUMMY_DATA.length} data warga telah ditambahkan ke localStorage.
          <br />Mengalihkan ke Dashboard...
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <div style={{
            width: "100%", height: 4,
            background: "#f1f5f9",
            borderRadius: 9999,
            overflow: "hidden",
          }}>
            <div style={{
              height: "100%",
              background: "linear-gradient(90deg, #6366f1, #06b6d4)",
              borderRadius: 9999,
              animation: "progress 1.5s linear forwards",
            }} />
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html:`
        @keyframes progress { from { width: 0% } to { width: 100% } }
      `}} />
    </div>
  );
}

export const FORM_STEPS = [
  {
    step: 1,
    title: "1. Pilihan Jurusan & Data Diri",
    fields: [
      { name: "jurusan_pilihan", label: "Pilihan Program Keahlian", type: "select", required: true, fullWidth: true, options: ["Asisten Keperawatan & Caregiver", "Farmasi Klinis & Komunitas", "Teknologi Laboratorium Medik (TLM)"] },
      { name: "jalur_pendaftaran", label: "Jalur Pendaftaran", type: "select", required: true, options: ["Gelombang 1 (Prestasi)", "Gelombang 2 (Reguler)"] },
      { name: "nama_lengkap", label: "Nama Lengkap (Sesuai Ijazah/KK)", type: "text", required: true, placeholder: "Contoh: Siti Aisyah" },
      { name: "nisn", label: "NISN (10 Digit)", type: "text", required: true, placeholder: "Contoh: 0091234567" },
      { name: "nik", label: "NIK Calon Siswa (16 Digit)", type: "text", required: true, placeholder: "Contoh: 1571012345670001" },
      { name: "jenis_kelamin", label: "Jenis Kelamin", type: "select", required: true, options: ["Perempuan", "Laki-laki"] },
      { name: "tempat_lahir", label: "Tempat Lahir", type: "text", required: true, placeholder: "Contoh: Jambi" },
      { name: "tanggal_lahir", label: "Tanggal Lahir", type: "date", required: true }
    ]
  },
  {
    step: 2,
    title: "2. Asal Sekolah & Kontak",
    fields: [
      { name: "asal_sekolah", label: "Nama Sekolah Asal (SMP/MTs)", type: "text", required: true, fullWidth: true, placeholder: "Contoh: SMP Negeri 1 Jambi" },
      { name: "tahun_lulus", label: "Tahun Lulus", type: "select", required: true, options: ["2027", "2026", "2025"] },
      { name: "no_wa_siswa", label: "Nomor WhatsApp Aktif Siswa", type: "tel", required: true, placeholder: "Contoh: 081234567890" },
      { name: "email_aktif", label: "Alamat Email Aktif", type: "email", required: false, placeholder: "Contoh: siswa@email.com" }
    ]
  },
  {
    step: 3,
    title: "3. Data Orang Tua / Wali & Alamat",
    fields: [
      { name: "nama_ayah", label: "Nama Lengkap Ayah Kandung", type: "text", required: true },
      { name: "pekerjaan_ayah", label: "Pekerjaan Ayah", type: "text", required: true },
      { name: "nama_ibu", label: "Nama Lengkap Ibu Kandung", type: "text", required: true },
      { name: "no_wa_ortu", label: "Nomor WhatsApp Orang Tua / Wali", type: "tel", required: true, placeholder: "Contoh: 081398765432" },
      { name: "alamat_lengkap", label: "Alamat Tempat Tinggal Lengkap", type: "textarea", required: true, fullWidth: true, placeholder: "Nama jalan, RT/RW, Kelurahan, Kecamatan" }
    ]
  },
  {
    step: 4,
    title: "4. Pernyataan & Konfirmasi",
    fields: [
      { name: "riwayat_buta_warna", label: "Apakah memiliki riwayat buta warna?", type: "select", required: true, fullWidth: true, options: ["Tidak (Normal)", "Ya (Buta Warna Parsial/Total)"] },
      { name: "konfirmasi_kebenaran", label: "Saya menyatakan bahwa seluruh data yang diisi adalah benar dan dapat dipertanggungjawabkan.", type: "checkbox", required: true, fullWidth: true }
    ]
  }
];
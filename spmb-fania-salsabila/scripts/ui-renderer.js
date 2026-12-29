import { SITE_INFO } from '../config/site-info.js';
import { MENU_CONFIG } from '../config/menu-config.js';
import { PROGRAMS_DATA } from '../config/programs-config.js';
import { MEDIA } from '../config/media-manifest.js';
import { PENGUMUMAN_DATA } from '../config/pengumuman-config.js';

export function renderStaticSections() {
  // 1. Header & Navigasi
  const menuHtml = MENU_CONFIG.items
    .map(i => `<li><a href="${i.href}">${i.label}</a></li>`)
    .join('');

  document.getElementById('site-header').innerHTML = `
    <div class="nav-inner">
      <a href="#beranda" class="brand-box">
        <img src="${MEDIA.logoSekolah.src}" onerror="this.src='${MEDIA.logoSekolah.fallback}'" alt="${MEDIA.logoSekolah.alt}" class="brand-logo" />
        <span>${SITE_INFO.namaSekolah}</span>
      </a>
      <ul class="nav-links">
        ${menuHtml}
        <li><a href="${MENU_CONFIG.ctaButton.href}" class="${MENU_CONFIG.ctaButton.styleClass}" style="color:#fff;">${MENU_CONFIG.ctaButton.label}</a></li>
      </ul>
    </div>
  `;

  // 2. Hero Section
  document.getElementById('beranda').innerHTML = `
    <div class="hero-grid">
      <div>
        <span class="badge-pill" style="background:#ccfbf1; color:#0f766e; margin-bottom:1.1rem;">● Pendaftaran Dibuka • ${SITE_INFO.tahunAjaran}</span>
        <h1 style="font-size:var(--text-2xl); line-height:1.2; font-weight:800; color:var(--color-primary); letter-spacing:-0.03em; margin-bottom:1rem;">
          Langkah Awal Menjadi Tenaga Kesehatan Profesional
        </h1>
        <p style="margin-bottom:1.75rem; color:var(--text-muted); line-height:1.75;">
          ${SITE_INFO.tagline}. Belajar langsung di laboratorium praktik modern bersama tenaga pendidik praktisi kesehatan.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:0.9rem; margin-bottom:2rem;">
          <a href="#formulir-pendaftaran" class="btn btn-accent">Isi Formulir Online →</a>
          <a href="#jurusan" class="btn btn-outline" style="background:#fff;">Lihat Program Keahlian</a>
        </div>
      </div>
      <div style="position:relative;">
        <img src="${MEDIA.heroBanner.src}" onerror="this.src='${MEDIA.heroBanner.fallback}'" alt="${MEDIA.heroBanner.alt}"
             style="width:100%; height:360px; object-fit:cover; border-radius:var(--radius-lg); box-shadow:0 24px 48px rgba(12,74,110,0.16); border:6px solid #fff;" />
      </div>
    </div>
  `;

  // 3. Program Keahlian
  const jurusanHtml = PROGRAMS_DATA.jurusan.map(j => `
    <div class="card" style="padding:0; overflow:hidden; display:flex; flex-direction:column;">
      <img src="${j.foto || 'assets/images/siswa-kesehatan2.jpg'}" onerror="this.src='${MEDIA.heroBanner.fallback}'" alt="${j.nama}" style="width:100%; height:190px; object-fit:cover;" />
      <div style="padding:1.5rem; flex:1; display:flex; flex-direction:column;">
        <span class="badge-pill" style="align-self:flex-start; margin-bottom:0.75rem;">${j.kode}</span>
        <h3 class="card-title">${j.nama}</h3>
        <p style="font-size:var(--text-sm); color:var(--text-muted); margin-bottom:1rem; flex:1;">${j.deskripsi}</p>
        <div style="padding-top:0.75rem; border-top:1px solid var(--border-color); font-size:var(--text-xs); color:var(--color-primary);">
          <strong>Prospek Karier:</strong> ${j.prospek}
        </div>
      </div>
    </div>
  `).join('');

  document.getElementById('jurusan').innerHTML = `
    <div class="container" style="text-align:center;">
      <span class="badge-pill" style="margin-bottom:0.5rem;">Pilihan Kompetensi</span>
      <h2 style="font-size:var(--text-xl); font-weight:800; color:var(--color-primary);">Program Keahlian Kesehatan</h2>
    </div>
    <div class="grid-3">${jurusanHtml}</div>
  `;

  // 4. Info & Syarat
  const syaratHtml = PROGRAMS_DATA.syaratBerkas.map(s => `<li style="margin-bottom:0.6rem;">✓ ${s}</li>`).join('');
  document.getElementById('info-spmb').innerHTML = `
    <div class="container" style="max-width:980px; display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:1.5rem;">
      <div class="card">
        <h3 class="card-title">Alur Pendaftaran Online</h3>
        <ol style="padding-left:1.25rem; margin-top:0.75rem; font-size:var(--text-sm); color:var(--text-muted); line-height:1.85;">
          <li>Lengkapi formulir pendaftaran online 4 langkah di bawah ini.</li>
          <li>Klik <strong>Kirim Pendaftaran</strong> hingga muncul bukti terdaftar.</li>
          <li>Gabung ke <strong>Grup WhatsApp Resmi Calon Siswa</strong>.</li>
          <li>Bawa berkas fisik ke kampus sesuai jadwal verifikasi.</li>
        </ol>
      </div>
      <div class="card">
        <h3 class="card-title">Persyaratan Daftar Ulang</h3>
        <ul style="list-style:none; margin-top:0.75rem; font-size:var(--text-sm);">${syaratHtml}</ul>
      </div>
    </div>
  `;

  // 5. Pengumuman Kelulusan
  const pengumumanEl = document.getElementById('pengumuman-lulus');
  if (pengumumanEl) {
    pengumumanEl.innerHTML = `
      <div class="container" style="max-width:980px;">
        <div style="text-align:center; margin-bottom:1.75rem;">
          <span class="badge-pill" style="background:#dcfce7; color:#166534; margin-bottom:0.5rem;">${PENGUMUMAN_DATA.gelombang}</span>
          <h2 style="font-size:var(--text-xl); font-weight:800; color:var(--color-primary);">${PENGUMUMAN_DATA.judul}</h2>
          <p style="color:var(--text-muted); margin-top:0.4rem;">${PENGUMUMAN_DATA.subjudul}</p>
        </div>
        <div class="card">
          <input type="text" id="cari-kelulusan" placeholder="🔍 Ketik nama siswa, no. pendaftaran, atau sekolah asal..."
                 style="width:100%; padding:0.75rem 1rem; margin-bottom:1rem; border:1.5px solid var(--border-color); border-radius:var(--radius-sm); font-family:inherit;" />
          <div style="overflow-x:auto;">
            <table style="width:100%; border-collapse:collapse; font-size:var(--text-sm); text-align:left;">
              <thead>
                <tr style="background:#f1f5f9; color:var(--color-primary);">
                  <th style="padding:0.75rem;">No</th>
                  <th style="padding:0.75rem;">No. Pendaftaran</th>
                  <th style="padding:0.75rem;">Nama Lengkap</th>
                  <th style="padding:0.75rem;">Asal Sekolah</th>
                  <th style="padding:0.75rem;">Jurusan Diterima</th>
                  <th style="padding:0.75rem;">Status</th>
                </tr>
              </thead>
              <tbody id="tabel-kelulusan-body"></tbody>
            </table>
          </div>
          <p style="margin-top:1rem; font-size:var(--text-xs); color:var(--color-primary);"><strong>Catatan:</strong> ${PENGUMUMAN_DATA.catatan}</p>
        </div>
      </div>
    `;

    const tampilkanTabel = (q = '') => {
      const k = q.toLowerCase().trim();
      const hasil = PENGUMUMAN_DATA.daftarSiswa.filter(s =>
        s.nama.toLowerCase().includes(k) || s.noPendaftaran.toLowerCase().includes(k) || s.asalSekolah.toLowerCase().includes(k)
      );
      const tbody = document.getElementById('tabel-kelulusan-body');
      tbody.innerHTML = hasil.length
        ? hasil.map((s, i) => `
            <tr style="border-bottom:1px solid var(--border-color);">
              <td style="padding:0.75rem;">${i + 1}</td>
              <td style="padding:0.75rem;">${s.noPendaftaran}</td>
              <td style="padding:0.75rem; font-weight:700;">${s.nama}</td>
              <td style="padding:0.75rem;">${s.asalSekolah}</td>
              <td style="padding:0.75rem;">${s.jurusan}</td>
              <td style="padding:0.75rem;"><span style="background:#dcfce7; color:#166534; padding:0.2rem 0.65rem; border-radius:999px; font-weight:700;">${s.status}</span></td>
            </tr>`).join('')
        : `<tr><td colspan="6" style="padding:1rem; text-align:center; color:var(--text-muted);">Nama tidak ditemukan.</td></tr>`;
    };

    tampilkanTabel();
    document.getElementById('cari-kelulusan').addEventListener('input', e => tampilkanTabel(e.target.value));
  }

  // 6. Footer
  document.getElementById('tahun-ajaran-label').textContent = SITE_INFO.tahunAjaran;
  document.getElementById('site-footer').innerHTML = `
    <div class="container" style="text-align:center; font-size:var(--text-sm);">
      <p style="font-size:var(--text-lg); font-weight:800; color:#fff;">${SITE_INFO.namaSekolah}</p>
      <p style="margin-top:0.4rem; opacity:0.85;">${SITE_INFO.alamat}</p>
      <p style="margin-top:0.5rem; opacity:0.7;">Panitia SPMB: ${SITE_INFO.kontakPanitia} • © ${SITE_INFO.tahunAjaran}</p>
    </div>
  `;
}
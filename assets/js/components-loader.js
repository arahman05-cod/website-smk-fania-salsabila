import { supabase } from "./supabase-config.js";

async function loadComponent(id, file) {
  const el = document.getElementById(id);
  if (!el) return;

  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error(`Gagal memuat ${file}`);
    const html = await response.text();
    el.innerHTML = html;

    await applySupabasePhotos();
    await applySupabaseSocialMedia();
  } catch (error) {
    console.error(error);
  }
}

async function applySupabasePhotos() {
  try {
    const { data, error } = await supabase.from("website_photos").select("slot_key, image_url");
    if (error || !data) return;

    const photos = {};
    data.forEach(row => {
      photos[row.slot_key] = row.image_url;
    });

    // Banner Hero Background (cadangan jika masih pakai .hero-proto)
    const hero = document.querySelector(".hero-proto");
    if (hero && photos["hero-gedung"]) {
      hero.style.backgroundImage = `url('${photos["hero-gedung"]}')`;
    }

    // Semua <img> berdasarkan nama file default
    const map = {
      "hero-gedung.jpg": "hero-gedung",
      "hero-praktik.jpg": "hero-praktik",
      "keperawatan.jpg": "keperawatan",
      "farmasi.jpg": "farmasi",
      "tlm.jpg": "tlm",
      "kepsek.jpg": "kepsek",
      "berita-1.jpg": "berita-1",
      "berita-2.jpg": "berita-2",
      "berita-3.jpg": "berita-3"
    };

    document.querySelectorAll("img").forEach(img => {
      // 1. Cek berdasarkan atribut data-slot (misal: data-slot="kepsek")
      const slot = img.getAttribute("data-slot");
      if (slot && photos[slot]) {
        img.src = photos[slot];
        img.style.display = "block";
        return;
      }

      // 2. Cek berdasarkan nama file default di src
      const src = img.getAttribute("src") || "";
      Object.keys(map).forEach(filename => {
        const key = map[filename];
        if (src.includes(filename) && photos[key]) {
          img.src = photos[key];
          img.style.display = "block";
        }
      });
    });
  } catch (err) {
    console.error("Gagal memuat foto dari Supabase:", err);
  }
}

function getSocialIcon(platform) {
  const icons = {
    "Instagram": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    "Facebook": `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`,
    "YouTube": `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>`,
    "TikTok": `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path></svg>`,
    "Twitter/X": `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>`
  };
  return icons[platform] || "";
}

async function applySupabaseSocialMedia() {
  const navContainer = document.getElementById("navbar-social-links");
  const footerContainer = document.getElementById("social-media-links");
  if (!navContainer && !footerContainer) return;

  try {
    const { data, error } = await supabase
      .from("social_media")
      .select("*")
      .order("id", { ascending: true });

    if (error || !data || data.length === 0) return;

    // Tampilan ikon bulat ringkas untuk Navbar (latar terang)
    if (navContainer) {
      navContainer.innerHTML = data.map(item => `
        <a href="${item.url}" target="_blank" rel="noopener" title="${item.platform}"
           style="display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; background: #F1F5F9; color: #0D47A1; border: 1px solid #CBD5E1; text-decoration: none; transition: all 0.2s;">
          ${getSocialIcon(item.platform)}
        </a>
      `).join("");
    }

    // Tampilan tombol lengkap untuk Footer (latar gelap)
    if (footerContainer) {
      footerContainer.innerHTML = data.map(item => `
        <a href="${item.url}" target="_blank" rel="noopener"
           style="display: inline-flex; align-items: center; gap: 7px; color: #FFFFFF; text-decoration: none; background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.35); padding: 7px 14px; border-radius: 6px; font-size: 0.85rem; font-weight: 600;">
          ${getSocialIcon(item.platform)}
          <span>${item.platform}</span>
        </a>
      `).join("");
    }
  } catch (err) {
    console.error("Gagal memuat media sosial dari Supabase:", err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadComponent("topbar-placeholder", "components/topbar.html");
  loadComponent("navbar-placeholder", "components/navbar.html");
  loadComponent("hero-placeholder", "components/hero.html");
  loadComponent("programs-placeholder", "components/programs.html");
  loadComponent("footer-placeholder", "components/footer.html");
  applySupabasePhotos();
});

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

async function applySupabaseSocialMedia() {
  const container = document.getElementById("social-media-links");
  if (!container) return;

  try {
    const { data, error } = await supabase
      .from("social_media")
      .select("*")
      .order("id", { ascending: true });

    if (error || !data || data.length === 0) return;

    container.innerHTML = data.map(item => `
      <a href="${item.url}" target="_blank" rel="noopener"
         style="display: inline-block; color: #FFFFFF; text-decoration: none; background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.35); padding: 6px 14px; border-radius: 6px; font-size: 0.85rem; font-weight: 600;">
        ${item.platform}
      </a>
    `).join("");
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
});

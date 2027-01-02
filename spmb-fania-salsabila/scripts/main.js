import { supabase } from "../../assets/js/supabase-config.js";
import { FORM_STEPS } from '../config/form-schema.js';
import { SITE_INFO } from '../config/site-info.js';
import { MEDIA } from '../config/media-manifest.js';
import { renderStaticSections } from './ui-renderer.js';
import { renderStepper, renderStepFields } from './form-builder.js';
import { validateStep } from './validator.js';
import { saveDraft, loadDraft, clearDraft } from './storage.js';
import { submitToGoogleSheets } from './sheets-api.js';

let currentStepIndex = 0;
let formData = loadDraft();

function syncInputsToState() {
  const container = document.getElementById('form-step-container');
  if (!container) return;
  container.querySelectorAll('input, select, textarea').forEach(el => {
    if (el.type === 'checkbox') {
      formData[el.name] = el.checked ? 'Ya' : '';
    } else {
      formData[el.name] = el.value;
    }
  });
  saveDraft(formData);
}

function updateUI(errors = {}) {
  // Pastikan currentStepIndex selalu berada di rentang 0 s.d. FORM_STEPS.length - 1
  if (currentStepIndex < 0) currentStepIndex = 0;
  if (currentStepIndex >= FORM_STEPS.length) currentStepIndex = FORM_STEPS.length - 1;

  renderStepper(currentStepIndex + 1);
  renderStepFields(currentStepIndex, formData, errors);

  document.getElementById('btn-prev').hidden = currentStepIndex === 0;
  document.getElementById('btn-next').hidden = currentStepIndex === FORM_STEPS.length - 1;
  document.getElementById('btn-submit').hidden = currentStepIndex !== FORM_STEPS.length - 1;
}

document.addEventListener('DOMContentLoaded', () => {
  renderStaticSections();
  updateUI();

  document.getElementById('form-step-container').addEventListener('input', syncInputsToState);

  document.getElementById('btn-next').addEventListener('click', () => {
    if (currentStepIndex >= FORM_STEPS.length - 1) return;
    syncInputsToState();
    const { isValid, errors } = validateStep(FORM_STEPS[currentStepIndex].fields, formData);
    if (!isValid) return updateUI(errors);
    currentStepIndex++;
    updateUI();
  });

  document.getElementById('btn-prev').addEventListener('click', () => {
    if (currentStepIndex <= 0) return;
    syncInputsToState();
    currentStepIndex--;
    updateUI();
  });

  document.getElementById('spmb-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    syncInputsToState();
    const currentStep = FORM_STEPS[currentStepIndex] || FORM_STEPS[FORM_STEPS.length - 1];
    const { isValid, errors } = validateStep(currentStep.fields, formData);
    if (!isValid) return updateUI(errors);

    const btnSubmit = document.getElementById('btn-submit');
    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Mengirim Data...';

    await submitToGoogleSheets({ timestamp: new Date().toISOString(), ...formData });
    clearDraft();

    document.getElementById('spmb-form').hidden = true;
    document.getElementById('stepper-bar').hidden = true;
    const successEl = document.getElementById('success-screen');
    successEl.hidden = false;
    successEl.innerHTML = `
      <span class="badge-pill" style="background:#dcfce7; color:#166534;">Pendaftaran Berhasil</span>
      <h3 style="margin: 0.5rem 0;">Terima Kasih, ${formData.nama_lengkap || 'Calon Siswa'}!</h3>
      <p style="font-size: var(--text-sm); color: var(--text-muted);">
        Data Anda telah tercatat untuk jurusan <strong>${formData.jurusan_pilihan || '-'}</strong>.
        Langkah selanjutnya, silakan bergabung ke Grup WhatsApp Resmi Calon Siswa Baru:
      </p>
      <div class="qr-box">
        <img src="${MEDIA.qrGrupWa.src}" onerror="this.src='${MEDIA.qrGrupWa.fallback}'" alt="${MEDIA.qrGrupWa.alt}" />
      </div>
      <a href="${SITE_INFO.linkGrupWa}" target="_blank" class="btn btn-wa">Gabung Grup WhatsApp Calon Siswa Baru</a>
    `;
  });
});

// === SINKRONISASI FOTO JURUSAN DARI ADMIN CMS (SUPABASE) ===
async function syncJurusanPhotosFromCMS() {
  try {
    const { data, error } = await supabase
      .from("website_photos")
      .select("*")
      .in("slot_key", ["keperawatan", "farmasi", "tlm"]);

    if (error || !data) return;

    data.forEach(row => {
      const url = row.image_url || row.url || row.public_url;
      if (!url) return;
      document.querySelectorAll('img[data-slot="' + row.slot_key + '"]').forEach(img => {
        img.src = url;
      });
    });
  } catch (e) {
    console.warn("Gagal sinkronisasi foto jurusan SPMB:", e);
  }
}
syncJurusanPhotosFromCMS();
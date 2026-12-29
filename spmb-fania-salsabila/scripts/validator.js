export function validateStep(fields, formData) {
  let isValid = true;
  const errors = {};

  fields.forEach(field => {
    const val = (formData[field.name] || '').toString().trim();
    if (field.required && !val) {
      isValid = false;
      errors[field.name] = `${field.label} wajib diisi.`;
    } else if (field.type === 'tel' && val && !/^[0-9+\s-]{9,15}$/.test(val)) {
      isValid = false;
      errors[field.name] = 'Masukkan nomor HP/WhatsApp yang valid (9-15 angka).';
    } else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      isValid = false;
      errors[field.name] = 'Format email tidak valid.';
    }
  });

  return { isValid, errors };
}
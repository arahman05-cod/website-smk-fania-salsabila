import { FORM_STEPS } from '../config/form-schema.js';

export function renderStepper(currentStep) {
  const bar = document.getElementById('stepper-bar');
  bar.innerHTML = FORM_STEPS.map(s => {
    let cls = 'step-item';
    if (s.step === currentStep) cls += ' active';
    else if (s.step < currentStep) cls += ' done';
    return `<div class="${cls}">${s.title}</div>`;
  }).join('');
}

export function renderStepFields(stepIndex, savedData, errors = {}) {
  const stepObj = FORM_STEPS[stepIndex];
  const container = document.getElementById('form-step-container');

  const html = stepObj.fields.map(field => {
    const val = savedData[field.name] || '';
    const err = errors[field.name] || '';
    const invalidCls = err ? 'is-invalid' : '';
    const fullCls = field.fullWidth ? 'full-width' : '';
    const star = field.required ? '<span class="required-star">*</span>' : '';

    if (field.type === 'select') {
      const opts = field.options.map(o => `<option value="${o}" ${val === o ? 'selected' : ''}>${o}</option>`).join('');
      return `
        <div class="form-group ${fullCls}">
          <label class="form-label">${field.label} ${star}</label>
          <select name="${field.name}" class="form-control ${invalidCls}">
            <option value="">-- Pilih --</option>
            ${opts}
          </select>
          <span class="error-msg">${err}</span>
        </div>`;
    }

    if (field.type === 'textarea') {
      return `
        <div class="form-group ${fullCls}">
          <label class="form-label">${field.label} ${star}</label>
          <textarea name="${field.name}" rows="3" class="form-control ${invalidCls}" placeholder="${field.placeholder || ''}">${val}</textarea>
          <span class="error-msg">${err}</span>
        </div>`;
    }

    if (field.type === 'checkbox') {
      return `
        <div class="form-group ${fullCls}">
          <label class="checkbox-box">
            <input type="checkbox" name="${field.name}" value="Ya" ${val === 'Ya' ? 'checked' : ''} />
            <span style="font-size: var(--text-sm);">${field.label} ${star}</span>
          </label>
          <span class="error-msg">${err}</span>
        </div>`;
    }

    return `
      <div class="form-group ${fullCls}">
        <label class="form-label">${field.label} ${star}</label>
        <input type="${field.type}" name="${field.name}" value="${val}" class="form-control ${invalidCls}" placeholder="${field.placeholder || ''}" />
        <span class="error-msg">${err}</span>
      </div>`;
  }).join('');

  container.innerHTML = `<div class="form-grid">${html}</div>`;
}
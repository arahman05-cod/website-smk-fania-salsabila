const STORAGE_KEY = 'spmb_fania_draft_v1';

export function saveDraft(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadDraft() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

export function clearDraft() {
  localStorage.removeItem(STORAGE_KEY);
}
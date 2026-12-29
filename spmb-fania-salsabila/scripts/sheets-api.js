const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxey3pDIm0DlpVvl0JD0pQRUWtsbYbJJUb6jqwn0rM1qukhzPRBXWsO6HpQnZo9iT5yFQ/exec";

export async function submitToGoogleSheets(payload) {
  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("PASTE_ID_SCRIPT")) {
    console.warn("Mode Simulasi: Data siap dikirim ke Google Sheets:", payload);
    return { status: "success", simulated: true };
  }

  await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });

  return { status: "success" };
}
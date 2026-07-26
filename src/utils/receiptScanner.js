let tesseractLoading = null;

function loadTesseract() {
  if (window.Tesseract) return Promise.resolve();
  if (tesseractLoading) return tesseractLoading;
  tesseractLoading = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.0.4/tesseract.min.js';
    s.onload = resolve;
    s.onerror = () =>
      reject(new Error("Couldn't load the OCR script — check your network isn't blocking cdnjs.com."));
    document.body.appendChild(s);
  });
  return tesseractLoading;
}

export async function scanReceipt(file) {
  await loadTesseract();
  const { data } = await window.Tesseract.recognize(file, 'eng');
  const text = data.text || '';
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);

  let amount = null;
  for (const line of lines) {
    if (/total|amount|grand total/i.test(line)) {
      const m = line.match(/(\d+[.,]?\d{0,2})/);
      if (m) amount = Number(m[1].replace(',', ''));
    }
  }
  if (!amount) {
    const nums = [...text.matchAll(/(\d+\.\d{2})/g)].map((m) => Number(m[1]));
    if (nums.length) amount = Math.max(...nums);
  }

  const description = (lines.find((l) => l.length > 2) || 'Scanned receipt').slice(0, 40);
  return { description, amount };
}
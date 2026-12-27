// Salinan data tampilan publik yang disimpan di CDN Vercel, supaya perangkat baru langsung melihat angka.
const API = 'https://script.google.com/macros/s/AKfycbwxr2WZ9nHuXTELzNRDTPYQ57iST_Ts5ZO0AEFYNLP3RrCZsmOOMu9FrrLGAHjqu6y-/exec';

module.exports = async (req, res) => {
  try {
    const r = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn: 'getInitialDataPublic', args: [] })
    });
    const hasil = await r.json();
    if (!hasil || !hasil.success) throw new Error('gagal');
    delete hasil.data.token; // token sesi tidak ikut disimpan
    // Segar 1 menit; sesudahnya salinan lama tetap dikirim seketika sambil diperbarui di belakang (maks. 7 hari)
    res.setHeader('Vercel-CDN-Cache-Control', 'max-age=60, stale-while-revalidate=604800');
    res.status(200).json(hasil);
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ success: false });
  }
};

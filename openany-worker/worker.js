// OpenAny agents — Cloudflare Worker (free tier, workers.dev)
// 3 deterministic agents. POST requires API key (Worker secret API_KEY,
// never in code/repo). GET / = public catalog with prices.
const AGENTS = {
  "kelola-stok": { name: "Kelola Stok — Kapan Harus Pesan Lagi?", price_usd: 1.5,
    desc: "Reorder point, safety stock, days of cover, suggested order qty, EOQ.",
    input: { stok: 120, jual_per_hari: 15, lead_time_hari: 4, stok_aman_hari: 2, target_hari: 30 } },
  "detektor-promo": { name: "Detektor Promo Palsu", price_usd: 1.15,
    desc: "Compare promo price vs public price history median; verdict PROMO ASLI/WAJAR/SILUMAN/LEBIH MAHAL.",
    input: { produk: "contoh", harga_promo: 189000, harga_coret: 499000,
      riwayat: [{ tanggal: "2026-12-01", harga: 199000 }, { tanggal: "2026-12-08", harga: 195000 }, { tanggal: "2026-12-15", harga: 259000 }] } },
  "model-pajak": { name: "Model Pajak ID + Kalkulator UMKM", price_usd: 6,
    desc: "Deterministic UMKM final tax 0.5% calculator (PP 55/2022 jo. PP 20/2026), Rp500jt free quota OP. Estimate, not tax advice.",
    input: { omzet_bulan: 75000000, kumulatif_sebelum: 450000000, jenis: "orang_pribadi" } },
};
const json = (o, s = 200) => new Response(JSON.stringify(o, null, 2),
  { status: s, headers: { "content-type": "application/json", "access-control-allow-origin": "*" } });

function keyOk(req, env) {
  if (!env.API_KEY) return false; // fail closed until secret is set
  const got = req.headers.get("x-api-key") ||
    (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (got.length !== env.API_KEY.length) return false;
  let d = 0; for (let i = 0; i < got.length; i++) d |= got.charCodeAt(i) ^ env.API_KEY.charCodeAt(i);
  return d === 0;
}
const num = (v, name) => { const n = Number(v); if (!isFinite(n)) throw new Error(name + " harus angka"); return n; };

function kelolaStok(b) {
  const stok = num(b.stok, "stok"), jual = num(b.jual_per_hari, "jual_per_hari"),
    lead = num(b.lead_time_hari, "lead_time_hari"), target = b.target_hari == null ? 30 : num(b.target_hari, "target_hari");
  if (stok < 0 || jual <= 0 || lead < 0 || target <= 0) throw new Error("stok>=0, jual_per_hari>0, lead_time_hari>=0, target_hari>0");
  const aman = b.stok_aman_unit != null ? num(b.stok_aman_unit, "stok_aman_unit")
    : jual * (b.stok_aman_hari == null ? 2 : num(b.stok_aman_hari, "stok_aman_hari"));
  const rop = jual * lead + aman, proyeksi = stok - jual * lead;
  const out = { stok, jual_per_hari: jual, lead_time_hari: lead, stok_aman: aman,
    titik_pesan_ulang: rop, cukup_hari: stok / jual, proyeksi_saat_datang: proyeksi,
    saran_pesan: Math.ceil(Math.max(0, jual * target + aman - proyeksi)), target_hari: target,
    status: stok <= aman ? "KRITIS" : stok <= rop ? "PESAN SEKARANG" : "AMAN",
    hari_sampai_titik_pesan: Math.max(0, (stok - rop) / jual) };
  if (b.biaya_pesan != null && b.biaya_simpan_unit_tahun != null) {
    const eoq = Math.sqrt(2 * jual * 365 * num(b.biaya_pesan, "biaya_pesan") / num(b.biaya_simpan_unit_tahun, "biaya_simpan_unit_tahun"));
    out.eoq = eoq; out.pesan_per_tahun = jual * 365 / eoq; out.jeda_pesan_hari = eoq / jual;
  }
  return out;
}
function detektorPromo(b) {
  const promo = num(b.harga_promo, "harga_promo"), coret = Number(b.harga_coret) || 0;
  const r = (Array.isArray(b.riwayat) ? b.riwayat : [])
    .map(x => Number(typeof x === "object" ? x.harga : x)).filter(x => x > 0).sort((a, c) => a - c);
  if (promo <= 0) throw new Error("harga_promo harus > 0");
  if (r.length < 3) throw new Error("riwayat harga minimal 3 titik agar verdict adil");
  const median = r.length % 2 ? r[(r.length - 1) / 2] : (r[r.length / 2 - 1] + r[r.length / 2]) / 2;
  const klaim = coret > promo ? (1 - promo / coret) * 100 : 0;
  const nyata = (1 - promo / median) * 100, selisih = klaim - nyata;
  const verdict = nyata >= 20 && selisih <= 15 ? "PROMO ASLI — diskon nyata besar, layak diambil"
    : nyata >= 5 && selisih <= 25 ? "PROMO WAJAR — ada hemat nyata, klaim agak dilebihkan"
    : nyata > -2 ? "PROMO SILUMAN — harga nyaris sama dengan biasanya, coretnya yang digelembungkan"
    : "LEBIH MAHAL — harga promo di atas harga biasanya, jangan ambil";
  return { produk: b.produk || "-", harga_promo: promo, harga_coret: coret, titik_riwayat: r.length,
    median_riwayat: median, terendah: r[0], tertinggi: r[r.length - 1],
    klaim_diskon_persen: Math.round(klaim * 10) / 10, diskon_nyata_persen: Math.round(nyata * 10) / 10,
    coret_vs_median_persen: coret > 0 ? Math.round((coret / median - 1) * 1000) / 10 : 0,
    hemat_nyata: median - promo, verdict };
}
function modelPajak(b) {
  const omzet = num(b.omzet_bulan, "omzet_bulan"), sebelum = b.kumulatif_sebelum == null ? 0 : num(b.kumulatif_sebelum, "kumulatif_sebelum");
  const jenis = b.jenis || "orang_pribadi";
  if (omzet < 0 || sebelum < 0) throw new Error("omzet tidak boleh negatif");
  const sesudah = sebelum + omzet, BEBAS = 500_000_000, catatan = [];
  const boleh = ["orang_pribadi", "pt_perorangan", "koperasi"].includes(jenis);
  if (!boleh) catatan.push("Tarif 0,5% hanya orang pribadi usaha, PT perorangan, koperasi (PP 20/2026); pekerjaan bebas/badan lain pakai tarif umum — hitungan ilustrasi.");
  if (sesudah > 4_800_000_000) catatan.push("Kumulatif melewati Rp4,8 miliar: 0,5% sampai akhir tahun pajak ini, tahun depan umumnya tarif umum.");
  const kena = jenis === "orang_pribadi"
    ? Math.max(0, sesudah - BEBAS) - Math.max(0, sebelum - BEBAS) : omzet;
  return { jenis, omzet_bulan: omzet, kumulatif_sebelum: sebelum, kumulatif_sesudah: sesudah,
    omzet_kena_pajak: kena, pajak_pph_final_05: Math.round(kena * 0.005),
    sisa_bebas_500jt: jenis === "orang_pribadi" ? Math.max(0, BEBAS - sesudah) : 0,
    boleh_05: boleh, catatan,
    setor: "Paling lambat tgl 15 bulan berikutnya via Coretax, KAP-KJS 411128-420. Estimasi, bukan nasihat pajak." };
}
const HANDLERS = { "kelola-stok": kelolaStok, "detektor-promo": detektorPromo, "model-pajak": modelPajak };

export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname.replace(/^\/+|\/+$/g, "");
    if (req.method === "OPTIONS") return new Response(null, { headers: {
      "access-control-allow-origin": "*", "access-control-allow-headers": "content-type,x-api-key,authorization",
      "access-control-allow-methods": "GET,POST,OPTIONS" } });
    if (path === "" || path === "health")
      return json({ ok: true, service: "dokiugit-openany-agents",
        agents: Object.entries(AGENTS).map(([slug, a]) => ({ slug, path: "/" + slug, ...a })),
        auth: "POST needs header X-API-Key (or Authorization: Bearer)" });
    const agent = AGENTS[path];
    if (!agent) return json({ error: "not found", paths: Object.keys(AGENTS).map(s => "/" + s) }, 404);
    if (req.method === "GET") return json({ slug: path, ...agent, method: "POST", auth: "X-API-Key" });
    if (req.method !== "POST") return json({ error: "method not allowed" }, 405);
    if (!keyOk(req, env)) return json({ error: "unauthorized: X-API-Key required" }, 401);
    let body; try { body = await req.json(); } catch { return json({ error: "body harus JSON" }, 400); }
    try { return json({ agent: path, price_usd: agent.price_usd, result: HANDLERS[path](body || {}) }); }
    catch (e) { return json({ error: String(e.message || e) }, 400); }
  },
};

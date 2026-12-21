{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $("#app");
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tl = (k) => new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(k / 100);
const KEY = "minik-atolye-onizleme-v1";
const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

const blank = () => ({ subs: [], waitlist: [], drafts: {}, wiz: { step: 0, needs: [] }, seq: 0 });
let S = blank();
const load = (d) => {
  if (d && d.subs) { S = Object.assign(blank(), d); return; }
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) {}
};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
const A = (slug) => AGES.find((a) => a.slug === slug);
const ageFromYM = (ym) => {
  const m = /^(\d{4})-(\d{2})$/.exec(ym || ""); if (!m) return null;
  const now = new Date(); const months = (now.getFullYear() - +m[1]) * 12 + (now.getMonth() + 1 - +m[2]);
  return { months, age: AGES.find((a) => months >= a.min && months <= a.max) || null };
};
const nextShip = (n = 0) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 1 + n); return `${MONTHS[d.getMonth()]} ${d.getFullYear()} başı`; };

const V = {};

/* ---------- ana sayfa ---------- */
V.anasayfa = () => `
<section class="hero"><div class="wrap">
  <div>
    <span class="eyebrow">Aylık eğitim kutusu · 3 yaş – 1. sınıf</span>
    <h1>Her ay kapına gelen, <em>yaşına göre</em> hazırlanmış eğitici oyun kutusu</h1>
    <p class="lead">Çocuğunun yaşına uygun 3 ila 5 eğitici parçayı (yapboz, şekil tahtası, harf küpü gibi) Sivas'ta 3D yazıcıyla basıyor, nasıl oynanacağını anlatan bir kartla birlikte her ay kapına gönderiyoruz.</p>
    <div class="acts"><a class="btn" href="#kutu">Kutunun içine bak <span class="ar">→</span></a><a class="btn sec" href="#basla">Hemen başla</a></div>
    <div class="facts"><span><i style="background:#f2b84b"></i>Aylık ${tl(PLANS[0].price)}, kargo dahil</span><span><i style="background:#7fb59a"></i>Ekransız, elle oynanır</span><span><i style="background:#9a8ae0"></i>İstediğin an iptal</span></div>
  </div>
  <div class="scene">${photo("img/giris.jpg", "Açık bir kutunun etrafında 3D yazıcıyla basılmış renkli eğitim parçaları", boxArt())}</div>
</div></section>

<section class="tight"><div class="wrap">
  <div class="brief">
    <div><b>Ne gönderiyoruz?</b><p>Her ay bir kutu: 3 ila 5 basılı eğitici parça ve ebeveyn için oyun kartı. Her ayın konusu farklı: hayvanlar, renkler, sayılar, harfler...</p></div>
    <div><b>Kimin için?</b><p>3, 4 ve 5 yaşındaki çocuklar ile 1. sınıfa giden çocuklar. Özel eğitim alan çocuklar için parçaları uyarlayabiliyoruz.</p></div>
    <div><b>Ne işe yarar?</b><p>Çocuk oynarken şekil, renk, sayı ve harf tanır; parçaları tutup yerleştirirken el becerisi gelişir.</p></div>
  </div>
</div></section>

<section id="kutu"><div class="wrap kutu">
  <div class="kpic">${photo("img/kutu-ici.jpg", "Örnek kutunun içindekiler: hayvan yapbozu, siluet tahtası ve oyun kartı", kutuArt())}</div>
  <div>
    <span class="eyebrow">Örnek kutu</span><h2 style="margin-top:10px">3 yaş, 1. ay: Hayvanlar</h2>
    <p>İlk kutunun içinden çıkanlar. Diğer aylarda konu ve parçalar değişir, düzen aynı kalır.</p>
    <ol class="items">
      <li><b>6 parçalı çiftlik hayvanı yapbozu</b><span>Büyük parçalar, küçük ellerin kolayca tutacağı boyutta.</span></li>
      <li><b>Gölge eşleştirme tahtası</b><span>Her hayvanı kendi gölgesinin üstüne yerleştirir.</span></li>
      <li><b>Ebeveyn oyun kartı</b><span>10 dakikalık 3 oyun önerisi ve sorabileceğin sorular.</span></li>
    </ol>
    <div class="note green" style="margin-top:16px">Tüm parçalar yutulamayacak boyutta tasarlanır. Kutular satışa çıkmadan önce oyuncak güvenliği testinden geçirilecek.</div>
  </div>
</div></section>

<section id="nasil"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Nasıl çalışır</span><h2>Dört adımda ilk kutun yolda</h2></div><p>Kayıt birkaç dakika sürer. Tanı ya da rapor istemiyoruz; takma ad ve doğum ayı yeter.</p></div>
  <div class="stepsx">
    ${step(1, "#fde4d3", "#b5531f", "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-7 16c0-3.9 3.1-6 7-6s7 2.1 7 6", "Kayıt ol", "E-postanla hesabını aç, giriş kodunla gir.")}
    ${step(2, "#e1f1eb", "#3f7d6c", "M8 7h8M8 11h8M8 15h5M5 3h14v18H5z", "Çocuğunu tanıt", "Takma adı ve doğum yılı-ayı yeter. Özel bir ihtiyacı varsa onu da seç.")}
    ${step(3, "#efeafd", "#6a58c9", "M4 9h16v11H4zM4 9l8-5 8 5M9 14h6", "Planını seç", "Aylık abonelik; istediğin an tek tıkla iptal.")}
    ${step(4, "#fff1d1", "#a86d00", "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8", "Her ay kutun gelsin", "Kutuda 3 ila 5 basılı parça ve nasıl oynanacağını anlatan kart var.")}
  </div>
</div></section>

<section class="alt" id="yaslar"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Yaş grupları</span><h2>Her yaş için 12 aylık kutu planı</h2></div><p>Çocuğun hangi ay katılırsa katılsın, kendi yaşının 1. kutusundan başlar. Kartlara dokunup 12 ayın konularını görebilirsin.</p></div>
  <div class="grid g4">${AGES.map(ageCard).join("")}</div>
</div></section>

<section id="uyarlama"><div class="wrap adapt">
  <div><span class="eyebrow">Özel eğitim alan çocuklar için</span><h2 style="margin-top:10px">Parçaları çocuğuna göre değiştirebiliyoruz</h2>
    <p>3D yazıcıyla bastığımız için aynı oyunu farklı biçimlerde üretebiliyoruz. Çocuğun büyük parçayla, dokunarak ya da az renkle daha rahat çalışıyorsa bunu seçmen yeterli. Tanı ya da rapor istemiyoruz.</p>
    <p class="hint" style="margin:0">Aşağıdaki düğmelere basarak aynı şekil tahtasının farklı hallerini gör.</p>
    <div class="tabs" role="tablist" aria-label="Uyarlama örnekleri">${ADAPT.map((m, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-adapt="${i}">${esc(m[0])}</button>`).join("")}</div>
    <p style="margin-top:4px"><a href="#ozel-egitim">Ayrıntılı bilgi →</a></p></div>
  <div class="vis"><div id="adaptVis" role="img" aria-label="${esc(ADAPT[0][0])} uyarlaması">${adaptArt(0)}</div><div class="cap" id="adaptCap">${esc(ADAPT[0][1])}</div></div>
</div></section>

<section class="alt"><div class="wrap">
  <div class="sec-head"><div><span class="eyebrow">Fiyat</span><h2>Tek fiyat, kargo dahil</h2></div><p>Fiyatlar ilk 10 aileyle yapılacak deneme döneminde netleşecek.</p></div>
  <div class="grid g3" style="max-width:860px">${PLANS.map(planCard).join("")}</div>
</div></section>

<section id="sss"><div class="wrap faqwrap">
  <div><span class="eyebrow">Merak edilenler</span><h2 style="margin-top:10px">Sık sorulan sorular</h2><p class="hint">Başka sorun varsa e-postayla yazabilirsin.</p></div>
  <div>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p style="margin-top:10px">${a}</p></details>`).join("")}</div>
</div></section>

<section id="bekleme" style="padding-top:0"><div class="wrap">
  <div class="band wl"><div><h2>Bekleme listesine katıl</h2><p>Abonelik ilk olarak küçük bir aile grubuyla başlıyor. Yer açıldığında sana haber verelim.</p></div>
  <div class="card" style="position:relative;z-index:1">
  <form id="wl" novalidate>
    <div class="row2"><div class="field"><label for="wl-mail">E-posta</label><input id="wl-mail" data-k type="email" autocomplete="email"></div>
    <div class="field"><label for="wl-age">Yaş grubu</label><select id="wl-age" data-k>${AGES.map((a) => `<option value="${a.slug}">${esc(a.name)}</option>`).join("")}</select></div></div>
    <div class="field"><label for="wl-city">Şehir</label><input id="wl-city" data-k value="Sivas"></div>
    <label class="check"><input type="checkbox" id="wl-ok" data-k> Abonelik açıldığında bana e-posta gönderilsin.</label>
    <div id="wl-err" class="err" role="alert"></div>
    <button type="submit" style="margin-top:12px">Listeye katıl</button>
  </form>
  </div></div>
</div></section>`;

const FAQ = [["3D yazıcıyla basılmış ne demek?", "3D yazıcı, bilgisayarda çizdiğimiz parçayı ince plastik telden katman katman üreten bir makine. Bu sayede aynı oyunu her çocuğa göre daha büyük, dokulu ya da sade üretebiliyoruz."], ["Malzemeler güvenli mi?", "Kutular satışa açılmadan önce oyuncak güvenliği testlerinden (EN 71) geçirilip CE işaretiyle gönderilecek. Tüm parçalar yutulamayacak boyutta tasarlanıyor."],
     ["Çocuğumun tanısını ya da raporunu yüklemem gerekiyor mu?", "Hayır. Tanı, RAM raporu ya da sağlık bilgisi istemiyoruz. Yalnızca materyal tercihlerini seçiyorsun."],
     ["İptal etmek kolay mı?", "Hesabım sayfasında tek tıkla iptal edebilirsin. Ödediğin ayın kutusu yine gönderilir."],
     ["Çocuğum büyüyünce ne olur?", "12. kutudan sonra bir üst yaş grubunun 1. kutusuna geçeriz; geçişten önce sana e-posta göndeririz."],
     ["Kutuların konularını kim belirliyor?", "Konular okul öncesi eğitim programına ve 1. sınıf okuma-yazma sırasına göre hazırlanıyor; satıştan önce bir okul öncesi ve bir özel eğitim öğretmenine onaylatılacak."]];
const ADAPT = [
  ["Standart", "Altı şekilli, renkli eşleştirme tahtası. Çocuk her şekli kendi yuvasına yerleştirir."],
  ["Büyük parça", "Aynı oyun üç büyük parçayla: tutması ve yerleştirmesi daha kolay."],
  ["Dokulu yüzey", "Her şeklin üstünde farklı bir doku var; çocuk parmağıyla dokunarak ayırt eder."],
  ["Sade renkler", "Tek renk ve desensiz tahta; kalabalık görüntüden yorulan çocuklar için."],
  ["Tutma kulplu", "Her parçada kolay tutulan bir kulp var, yuvalar daha geniş."]
]
function step(n, bg, fg, path, t, d) {
  return `<div class="card"><span class="n">0${n}</span><div class="ill" style="background:${bg}"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${fg}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg></div><h3>${t}</h3><p>${d}</p></div>`;
}
const AGE_ART = {
  "3-yas": (c) => `<g><ellipse cx="60" cy="44" rx="34" ry="24" fill="${c}"/><circle cx="92" cy="30" r="16" fill="${c}"/><path d="M104 34c10 4 12 16 6 22" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="34" y="60" width="12" height="20" rx="5" fill="${c}"/><rect x="70" y="60" width="12" height="20" rx="5" fill="${c}"/><circle cx="96" cy="26" r="3" fill="#2a2420"/></g>`,
  "4-yas": (c) => `<g><rect x="18" y="34" width="96" height="30" rx="10" fill="${c}"/><path d="M38 34l12-16h32l14 16z" fill="${c}"/><path d="M53 22h12v12H46zM70 22h10l10 12H70z" fill="#ffffffaa"/><circle cx="42" cy="66" r="12" fill="#3d332d"/><circle cx="92" cy="66" r="12" fill="#3d332d"/><circle cx="42" cy="66" r="5" fill="#fff"/><circle cx="92" cy="66" r="5" fill="#fff"/></g>`,
  "5-yas": (c) => `<g><rect x="16" y="10" width="100" height="70" rx="10" fill="none" stroke="${c}" stroke-width="6"/>${[0, 1, 2].map((r) => `<path d="M20 ${28 + r * 20}h92" stroke="#c9b6a3" stroke-width="2"/>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${30 + k * 12 + (r === 1 ? 24 : r === 2 ? 12 : 0)}" cy="${28 + r * 20}" r="6" fill="${c}"/>`).join("")}`).join("")}</g>`,
  "1-sinif": (c) => `<g><g transform="rotate(-8 40 46)"><rect x="12" y="18" width="52" height="52" rx="10" fill="${c}"/><text x="38" y="57" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="36" fill="#fff">e</text></g><g transform="rotate(7 92 44)"><rect x="66" y="16" width="50" height="50" rx="10" fill="#f2b84b"/><text x="91" y="54" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="34" fill="#fff">l</text></g></g>`
};
const DARKER = { "#e9a23b": "#9a6200" };
function ageCard(a) {
  const art = AGE_ART[a.slug] ? AGE_ART[a.slug](a.color) : "";
  return `<a class="card age" href="#yas-${a.slug}"><div class="top" style="background:${a.color}24">${photo(`img/yas-${a.slug}.jpg`, a.name + " kutusundan örnek parçalar", `<svg viewBox="0 0 132 90" aria-hidden="true">${art}</svg>`)}</div>
  <div class="body"><span class="big" style="color:${DARKER[a.color] || a.color}">${esc(a.name)}</span><strong style="margin-top:6px">1. ay: ${esc(a.months[0][0])}</strong><span class="hint">${esc(a.months[1][0])}, ${esc(a.months[2][0])} ve devamı</span><span class="go">12 aylık plana bak →</span></div></a>`;
}
function adaptArt(mode) {
  const shapes = [
    (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`,
    (x, y, r) => `<rect x="${x - r * 0.9}" y="${y - r * 0.9}" width="${r * 1.8}" height="${r * 1.8}" rx="${r * 0.2}"/>`,
    (x, y, r) => `<path d="M${x} ${y - r}L${x + r * 1.05} ${y + r * 0.8}H${x - r * 1.05}z"/>`,
    (x, y, r) => { let d = ""; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.48 : r; d += (k ? "L" : "M") + (x + Math.cos(a) * rr).toFixed(1) + " " + (y + Math.sin(a) * rr).toFixed(1); } return `<path d="${d}z"/>`; },
    (x, y, r) => `<path d="M${x} ${y + r * 0.85}C${x - r * 1.5} ${y - r * 0.1} ${x - r * 0.6} ${y - r * 1.25} ${x} ${y - r * 0.4}C${x + r * 0.6} ${y - r * 1.25} ${x + r * 1.5} ${y - r * 0.1} ${x} ${y + r * 0.85}z"/>`,
    (x, y, r) => { let d = ""; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; d += (k ? "L" : "M") + (x + Math.cos(a) * r).toFixed(1) + " " + (y + Math.sin(a) * r).toFixed(1); } return `<path d="${d}z"/>`; }
  ];
  const cols = ["#d4574a", "#3f8f7b", "#f2b84b", "#7a6bd6", "#e98a5a", "#5b9bd5"];
  const pats = ["pd", "ps", "pw", "pg", "pd", "ps"];
  const defs = `<defs><pattern id="pd" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.9" fill="#ffffff"/></pattern><pattern id="ps" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="3" height="8" fill="#ffffff"/></pattern><pattern id="pw" width="14" height="7" patternUnits="userSpaceOnUse"><path d="M0 3.5q3.5-4 7 0t7 0" stroke="#ffffff" stroke-width="1.8" fill="none"/></pattern><pattern id="pg" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0h7v7" stroke="#ffffff" stroke-width="1.4" fill="none"/></pattern></defs>`;
  const plain = mode === 3;
  let out = `<rect x="10" y="14" width="380" height="250" rx="30" fill="${plain ? "#e9e4dc" : "#ebd3ba"}"/><rect x="10" y="10" width="380" height="250" rx="30" fill="${plain ? "#f4f1ec" : "#f8ead9"}"/>`;
  const piece = (k, x, y, r, c) => `<g fill="#00000022" transform="translate(-2 2)">${shapes[k](x, y, r)}</g><g fill="${c}">${shapes[k](x, y, r)}</g>`;
  const well = (k, x, y, r) => `<g fill="${plain ? "#dcd6cc" : "#e2c6a8"}">${shapes[k](x, y, r)}</g>`;
  if (mode === 1) {
    [[0, 92, 140, 60], [1, 212, 140, 56], [2, 322, 150, 56]].forEach(([k, x, y, r], i) => {
      out += well(k, x, y, r + 4);
      if (i !== 1) out += piece(k, x - 4, y - 8, r, cols[k]);
    });
  } else {
    const pos = [[80, 90], [200, 90], [320, 90], [80, 192], [200, 192], [320, 192]];
    pos.forEach(([x, y], k) => {
      const r = mode === 4 ? 33 : 36;
      out += well(k, x, y, r + (mode === 4 ? 7 : 3));
      if (k !== 4) {
        const c = plain ? "#8fa39b" : cols[k];
        out += piece(k, x - 4, y - 7, r, c);
        if (mode === 2) out += `<g fill="url(#${pats[k]})" opacity=".55" transform="translate(-4 -7)">${shapes[k](x, y, r)}</g>`;
        if (mode === 4) out += `<rect x="${x - 10}" y="${y - 37}" width="12" height="22" rx="6" fill="#3d332d"/><circle cx="${x - 4}" cy="${y - 38}" r="10" fill="#3d332d"/><circle cx="${x - 7}" cy="${y - 41}" r="3" fill="#ffffff55"/>`;
      }
    });
    if (!plain && mode !== 4) out += `<g transform="translate(358 44) rotate(16)"><g fill="#00000022" transform="translate(-2 2)">${shapes[4](0, 0, 22)}</g><g fill="${cols[4]}">${shapes[4](0, 0, 22)}</g></g>`;
  }
  return `<svg viewBox="0 0 400 272">${defs}${out}</svg>`;
}
function planCard(p) {
  const feats = p.slug === "aylik" ? ["Her ay yaşına uygun bir kutu", "3 ila 5 basılı parça ve oyun kartı", "Özel eğitim için uyarlama ücretsiz", "Kargo dahil, tek tıkla iptal"] : ["12 kutu bir yıl boyunca planlı", "Peşin ödemede 2 kutu bedava", "Aynı uyarlama seçenekleri", "Deneme döneminden sonra açılacak"];
  return `<div class="card plan ${p.live ? "main" : ""}">${p.live ? `<span class="ribbon">İlk 10 aileye açık</span>` : ""}<h3 style="margin:0">${esc(p.name)}</h3><div><span class="p">${tl(p.price)}</span> <span class="hint">${p.slug === "aylik" ? "/ ay" : "/ yıl"}</span></div><p class="hint" style="margin:0">${esc(p.note)}</p><ul>${feats.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
  ${p.live ? `<a class="btn" href="#basla">Bu planla başla</a>` : `<span class="pill" style="align-self:flex-start">Deneme döneminden sonra açılacak</span>`}</div>`;
}

function photo(src, alt, fallback) {
  return `<div class="ph">${fallback}<img src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()" onload="this.parentNode.classList.add('has')"></div>`;
}
function kutuArt() {
  return `<svg viewBox="0 0 520 400" role="img" aria-label="Örnek kutunun içindekiler">
  <rect x="10" y="20" width="500" height="360" rx="34" fill="#f6e5d2"/>
  <g transform="translate(40 60)"><rect width="230" height="160" rx="18" fill="#e2c6a8"/>
    ${[[0, 0, "#e9a23b"], [1, 0, "#e98a5a"], [2, 0, "#e9a23b"], [0, 1, "#e98a5a"], [1, 1, "#e9a23b"], [2, 1, "#e98a5a"]].map(([c, r, f]) => `<rect x="${12 + c * 70}" y="${12 + r * 70}" width="64" height="64" rx="10" fill="${f}"/>`).join("")}
    <ellipse cx="115" cy="84" rx="58" ry="36" fill="#00000022"/><circle cx="163" cy="58" r="21" fill="#00000022"/></g>
  <g transform="translate(290 50)"><rect width="190" height="190" rx="22" fill="#e2c6a8"/>
    <ellipse cx="60" cy="62" rx="36" ry="22" fill="#c9a98a"/><circle cx="92" cy="48" r="13" fill="#c9a98a"/>
    <path d="M120 140l24-44 24 44z" fill="#c9a98a"/><circle cx="56" cy="140" r="26" fill="#c9a98a"/>
    <g transform="translate(-6 -8)"><ellipse cx="60" cy="62" rx="36" ry="22" fill="#3f8f7b"/><circle cx="92" cy="48" r="13" fill="#3f8f7b"/></g></g>
  <g transform="translate(70 250) rotate(-4)"><rect width="200" height="110" rx="14" fill="#fffdf8" stroke="#f0e2d2" stroke-width="2"/><rect x="16" y="16" width="38" height="38" rx="10" fill="#fde4d3"/><path d="M68 26h110M68 42h80M16 74h160M16 90h120" stroke="#e4d1bd" stroke-width="7" stroke-linecap="round"/></g>
  <g transform="translate(320 270)"><ellipse cx="50" cy="40" rx="48" ry="30" fill="#b3561f"/><ellipse cx="50" cy="34" rx="48" ry="30" fill="#e98a5a"/><circle cx="94" cy="18" r="20" fill="#e98a5a"/><circle cx="98" cy="13" r="3.5" fill="#3d332d"/></g>
  </svg>`;
}
function boxArt() {
  const lines = (id) => `<pattern id="${id}" width="6" height="3" patternUnits="userSpaceOnUse"><rect width="6" height="1" fill="#ffffff" opacity=".18"/></pattern>`;
  const tile = (cls, x, y, rot, w, col, dark, label, fs) => `<g class="${cls}"><g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="${-w / 2}" y="${-w / 2 + 8}" width="${w}" height="${w}" rx="${w * 0.2}" fill="${dark}"/>
    <rect x="${-w / 2}" y="${-w / 2}" width="${w}" height="${w}" rx="${w * 0.2}" fill="${col}"/>
    <rect x="${-w / 2}" y="${-w / 2}" width="${w}" height="${w}" rx="${w * 0.2}" fill="url(#ln)"/>
    <text x="0" y="${fs * 0.36}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${fs}" fill="${dark}" opacity=".55" transform="translate(0 4)">${label}</text>
    <text x="0" y="${fs * 0.36}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${fs}" fill="#fffaf3">${label}</text></g></g>`;
  const star = (cx, cy, r) => { let d = ""; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.48 : r; d += (k ? "L" : "M") + (cx + Math.cos(a) * rr).toFixed(1) + " " + (cy + Math.sin(a) * rr).toFixed(1); } return d + "z"; };
  return `<svg viewBox="0 0 600 552" role="img" aria-label="Açık bir kutudan çıkan, 3D yazıcıyla basılmış harf, sayı, yapboz ve hayvan parçaları">
  <defs>${lines("ln")}
    <linearGradient id="kf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ecc196"/><stop offset="1" stop-color="#d9a06d"/></linearGradient>
    <linearGradient id="kr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfae7f"/><stop offset="1" stop-color="#c98c57"/></linearGradient>
    <linearGradient id="kin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a86f42"/><stop offset="1" stop-color="#c58a58"/></linearGradient>
    <radialGradient id="gs" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8a5a32" stop-opacity=".28"/><stop offset="1" stop-color="#8a5a32" stop-opacity="0"/></radialGradient>
  </defs>
  <circle cx="470" cy="110" r="70" fill="#fde4d3"/><circle cx="96" cy="190" r="44" fill="#e1f1eb"/><circle cx="530" cy="380" r="26" fill="#efeafd"/>
  <g fill="#f2b84b"><circle cx="120" cy="90" r="5"/><circle cx="545" cy="235" r="4"/><circle cx="70" cy="330" r="4"/></g>
  <ellipse cx="310" cy="505" rx="230" ry="30" fill="url(#gs)"/>
  <!-- arka kapaklar -->
  <path d="M150 300l140-40 34-58-140 40z" fill="#e6b688"/>
  <path d="M290 260l180 40 50-58-182-38z" fill="#dcaa7a"/>
  <!-- kutunun içi -->
  <path d="M150 300l140-40 180 40-140 44z" fill="url(#kin)"/>
  <!-- içinden çıkan parçalar -->
  <g class="fl3"><g transform="translate(290 118) rotate(-6)">
    <path d="M-48 -34h30a14 14 0 1 1 28 0h30v30a14 14 0 1 0 0 28v30h-88z" fill="#5b4bb7" transform="translate(0 8)"/>
    <path d="M-48 -34h30a14 14 0 1 1 28 0h30v30a14 14 0 1 0 0 28v30h-88z" fill="#9a8ae0"/>
    <path d="M-48 -34h30a14 14 0 1 1 28 0h30v30a14 14 0 1 0 0 28v30h-88z" fill="url(#ln)"/></g></g>
  ${tile("fl1", 186, 176, -9, 100, "#d4574a", "#9c3226", "e", 72)}
  ${tile("fl2", 404, 170, 8, 92, "#3f8f7b", "#245d4f", "3", 64)}
  <g class="fl4"><g transform="translate(300 238)">
    <path d="${star(0, 8, 46)}" fill="#c98a14"/><path d="${star(0, 0, 46)}" fill="#f2b84b"/><path d="${star(0, 0, 46)}" fill="url(#ln)"/></g></g>
  <g class="fl2"><g transform="translate(420 262) rotate(4)">
    <ellipse cx="0" cy="8" rx="40" ry="26" fill="#b3561f"/><ellipse cx="0" cy="0" rx="40" ry="26" fill="#e98a5a"/><circle cx="36" cy="-14" r="18" fill="#e98a5a"/>
    <path d="M48 -10c12 4 14 18 6 26" stroke="#e98a5a" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="40" cy="-18" r="3.4" fill="#3d332d"/>
    <ellipse cx="0" cy="0" rx="40" ry="26" fill="url(#ln)"/></g></g>
  <!-- ön yüzler -->
  <path d="M150 300l180 44v150l-180-46z" fill="url(#kf)"/>
  <path d="M330 344l140-44v146l-140 48z" fill="url(#kr)"/>
  <path d="M150 300l180 44 140-44" fill="none" stroke="#b97a46" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- ön kapaklar -->
  <path d="M150 300l180 44-32 46-184-48z" fill="#f0c9a0"/>
  <path d="M330 344l140-44 40 38-142 50z" fill="#e3b384"/>
  <!-- etiket -->
  <g transform="translate(196 410) rotate(13)"><rect width="96" height="40" rx="10" fill="#fffaf3"/><text x="48" y="26" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="16" fill="#b5531f">1. kutu</text></g>
  <!-- etkinlik kartı -->
  <g transform="translate(470 392) rotate(-8)"><rect x="0" y="0" width="104" height="80" rx="10" fill="#fffdf8" stroke="#f0e2d2" stroke-width="2"/><rect x="12" y="12" width="26" height="26" rx="7" fill="#fde4d3"/><path d="M46 18h44M46 30h30M12 52h78M12 64h56" stroke="#e4d1bd" stroke-width="5" stroke-linecap="round"/></g>
  </svg>`;
}

/* ---------- yaş grubu ---------- */
V.yas = (slug) => {
  const a = A(slug); if (!a) return notFound();
  return `<div class="wrap" style="padding-bottom:48px"><div class="crumbs"><a href="#anasayfa">Ana sayfa</a> / <a href="#yaslar">Yaş grupları</a> / ${esc(a.name)}</div>
  <h1>${esc(a.name)} için 12 aylık plan</h1>
  <p class="hint">İlk üç ay hazır. Kesik çizgili kutular öğretmen onayına gidecek taslak önerilerdir.</p>
  <div class="months" style="margin-top:20px">${a.months.map((m, i) => `<div class="month ${m[3] ? "draft" : ""}"><div class="m">${i + 1}. ay${m[3] ? " · taslak" : ""}</div><h3 style="margin-top:6px">${esc(m[0])}</h3><p>${esc(m[1])}</p><div>${m[2].map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div></div>`).join("")}</div>
  ${slug === "3-yas" ? `<div class="note" style="margin-top:20px">3 yaş grubunda tüm parçalar yutulamayacak boyutta tasarlanır ve kutuda "36 ay altı çocuklar için uygun değildir" uyarısı bulunur.</div>` : ""}
  ${slug === "1-sinif" ? `<div class="note blue" style="margin-top:20px">Ses-harf küpleri MEB ilk okuma-yazma ses gruplarını izler: e l a k i n, o m u t ü y, ö r ı d s b, z ç g ş c p, h ğ v f j.</div>` : ""}
  <p style="margin-top:24px"><a class="btn" href="#basla">${esc(a.name)} için başla</a></p></div>`;
};

V["ozel-egitim"] = () => `<div class="wrap" style="max-width:900px;padding-bottom:48px"><div class="crumbs"><a href="#anasayfa">Ana sayfa</a> / Özel eğitim</div>
  <h1>Özel eğitim alan çocuklar için</h1>
  <p>Özel eğitimi ayrı bir yaş grubu olarak değil, her kutunun üstüne eklenen bir uyarlama olarak düşünüyoruz. Çocuğun hangi yaş grubundaysa o ayın temasını alır; senin seçtiğin tercihlere göre parçalar uyarlanır.</p>
  <div class="note green">Tanı, RAM raporu, sağlık raporu ya da ilaç bilgisi istemiyoruz. Yalnızca çocuğunun hangi tür materyalle daha rahat çalıştığını seçmen yeterli.</div>
  <div class="needs" style="margin-top:20px">${NEEDS.map((n) => `<div class="card"><h3>${esc(n[1])}</h3><p>${esc(n[2])}</p></div>`).join("")}</div>
  <h2 style="margin-top:32px">Kutuya eklenebilecek özel materyaller</h2>
  <div class="grid g3" style="margin-top:14px">
    <div class="card"><h3>Şekil-zemin plakaları</h3><p>Kabartmalı şekli dokulu zeminden ayırt etme.</p></div>
    <div class="card"><h3>İnce motor panosu</h3><p>Vidalama, geçirme ve takma çalışmaları.</p></div>
    <div class="card"><h3>Görsel ayırt etme setleri</h3><p>Aynı ve farklı nesneleri bulma.</p></div>
  </div></div>`;

V.abonelik = () => `<div class="wrap" style="padding-bottom:48px"><div class="crumbs"><a href="#anasayfa">Ana sayfa</a> / Abonelik</div>
  <h1>Abonelik planları</h1>
  <div class="grid g3" style="margin-top:20px;max-width:820px">${PLANS.map(planCard).join("")}</div>
  <div class="card" style="margin-top:24px;max-width:820px"><h3>Bilmen gerekenler</h3><ul>
  <li>Kutular her ayın ilk haftasında kargoya verilir.</li><li>Ödeme her ay kayıtlı kredi kartından otomatik çekilir; çekimden 3 gün önce e-posta gönderilir.</li>
  <li>Hesabım sayfasından tek tıkla iptal edebilirsin; ödediğin ayın kutusu yine gönderilir.</li><li>İlk kutuyu teslim aldıktan sonra 14 gün içinde cayabilirsin.</li></ul></div></div>`;

/* ---------- başla sihirbazı ---------- */
const WS = ["Hesap", "Çocuk", "Tercihler", "Plan", "Adres", "Onay"];
V.basla = () => {
  const w = S.wiz; const st = w.step;
  const ag = ageFromYM(S.drafts["w-dogum"]);
  return `<div class="wrap" style="max-width:820px;padding-bottom:48px"><div class="crumbs"><a href="#anasayfa">Ana sayfa</a> / Abonelik başlat</div>
  <h1>Aboneliğini başlat</h1>
  <div class="stepper">${WS.map((s, i) => `<span class="${i < st ? "done" : i === st ? "on" : ""}">${i + 1}. ${s}</span>`).join("")}</div>
  <form id="wz" novalidate>
  ${st === 0 ? `<div class="row2"><div class="field"><label for="w-ad">Adın soyadın</label><input id="w-ad" data-k autocomplete="name"></div><div class="field"><label for="w-mail">E-posta</label><input id="w-mail" data-k type="email" autocomplete="email"></div></div>
    <div class="field"><label for="w-kod">Pilot davet kodu</label><input id="w-kod" data-k placeholder="Örnek: PILOT-2027"><div class="hint">Abonelik ilk olarak davetle 10 aileye açılıyor. Önizlemede herhangi bir kod yazabilirsin.</div></div>
    <p class="hint">Gerçek sitede e-postana 6 haneli giriş kodu gelecek.</p>` : ""}
  ${st === 1 ? `<div class="field"><label for="w-takma">Çocuğunun takma adı</label><input id="w-takma" data-k placeholder="Örnek: Minik Ayı"><div class="hint">Gerçek adını ve soyadını istemiyoruz; kutudaki karta bu ad yazılır.</div></div>
    <div class="field"><label for="w-dogum">Doğum yılı ve ayı</label><input id="w-dogum" data-k type="month" max="${(() => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); })()}"></div>
    <div class="field"><label for="w-yas">Yaş grubu</label><select id="w-yas" data-k>${AGES.map((a) => `<option value="${a.slug}">${esc(a.name)}</option>`).join("")}</select>
    <div class="hint" id="w-yas-hint">${ag ? (ag.age ? `Doğum tarihine göre önerimiz: ${esc(ag.age.name)}` : "Bu yaş için henüz kutumuz yok; en yakın grubu seçebilirsin.") : "Doğum yılı ve ayını girince yaş grubunu öneririz."}</div></div>` : ""}
  ${st === 2 ? `<p>İstersen çocuğunun daha rahat çalıştığı materyal türlerini seç. Hiçbirini seçmeden de devam edebilirsin.</p>
    <div class="note green">Tanı, rapor ya da sağlık bilgisi istemiyoruz; buraya yazmana gerek yok.</div>
    <div class="needs">${NEEDS.map((n) => `<label class="check"><input type="checkbox" data-need="${n[0]}" ${w.needs.includes(n[0]) ? "checked" : ""}> <span><strong>${esc(n[1])}</strong><br><span class="hint">${esc(n[2])}</span></span></label>`).join("")}</div>` : ""}
  ${st === 3 ? `<div class="grid g3">${PLANS.map((p) => `<label class="card check" style="align-items:flex-start"><input type="radio" name="plan" value="${p.slug}" ${p.live ? "" : "disabled"} ${(S.drafts.plan || "aylik") === p.slug ? "checked" : ""}> <span><strong>${esc(p.name)}</strong> · ${tl(p.price)}<br><span class="hint">${esc(p.note)}${p.live ? "" : " (pilottan sonra)"}</span></span></label>`).join("")}</div>
    <p class="hint" style="margin-top:12px">İlk kutu ${nextShip()} kargoya verilir. Abonelik için kredi kartı gerekir.</p>` : ""}
  ${st === 4 ? `<div class="row2"><div class="field"><label for="w-tel">Telefon</label><input id="w-tel" data-k inputmode="tel" autocomplete="tel"></div><div class="field"><label for="w-il">İl / ilçe</label><input id="w-il" data-k value="Sivas / Merkez"></div></div>
    <div class="field"><label for="w-adres">Açık adres</label><textarea id="w-adres" data-k></textarea></div>` : ""}
  ${st === 5 ? summary() : ""}
  <div id="wz-err" class="err" role="alert"></div>
  <div style="display:flex;gap:10px;margin-top:16px">${st ? `<button type="button" class="sec" id="wz-back">Geri</button>` : ""}<button type="submit" style="margin-left:auto">${st === 5 ? "Aboneliği başlat (deneme ödemesi)" : "Devam"}</button></div>
  </form></div>`;
};
function summary() {
  const d = S.drafts; const a = A(d["w-yas"] || "3-yas"); const p = PLANS.find((x) => x.slug === (d.plan || "aylik"));
  const nn = S.wiz.needs.map((k) => NEEDS.find((n) => n[0] === k)[1]);
  return `<div class="card"><h3>Özet</h3><div class="kv"><span>Çocuk</span><span>${esc(d["w-takma"])}, ${esc(a.name)}</span><span>Tercihler</span><span>${nn.length ? nn.map(esc).join(", ") : "Standart kutu"}</span><span>Plan</span><span>${esc(p.name)}, ${tl(p.price)} (kargo dahil)</span><span>İlk kutu</span><span>${esc(a.months[0][0])}, ${nextShip()}</span><span>Adres</span><span>${esc(d["w-il"])}</span></div></div>
  <div class="legalbox" style="margin-top:14px"><strong>Abonelik koşulları (özet, taslak)</strong><p>Abonelik her ay kendiliğinden yenilenir; çekimden 3 gün önce e-posta gönderilir. Hesabından istediğin an tek tıkla iptal edebilirsin. İlk kutunun tesliminden sonra 14 gün içinde cayma hakkın var. Fiyat değişirse en az 30 gün önce haber verilir ve ücretsiz iptal edebilirsin.</p></div>
  <label class="check"><input type="checkbox" id="w-on"> Ön bilgilendirme formunu okudum.</label>
  <label class="check" style="margin-top:8px"><input type="checkbox" id="w-sz"> Abonelik sözleşmesini onaylıyorum.</label>
  <div class="note blue" style="margin-top:14px">Önizlemede ödeme deneme modunda. Gerçek sitede bu adımda iyzico'nun güvenli abonelik sayfası açılacak.</div>`;
}
function bindBasla() {
  const f = $("#wz"); if (!f) return; const w = S.wiz; const err = $("#wz-err");
  const back = $("#wz-back"); if (back) back.onclick = () => { w.step--; save(); render(); };
  const dg = $("#w-dogum");
  if (dg) dg.addEventListener("input", () => {
    const ag = ageFromYM(dg.value); const h = $("#w-yas-hint");
    if (ag && ag.age) { $("#w-yas").value = ag.age.slug; S.drafts["w-yas"] = ag.age.slug; h.textContent = `Doğum tarihine göre önerimiz: ${ag.age.name}`; }
    else if (ag) h.textContent = "Bu yaş için henüz kutumuz yok; en yakın grubu seçebilirsin.";
    save();
  });
  $$("[data-need]").forEach((c) => c.onchange = () => { w.needs = $$("[data-need]").filter((x) => x.checked).map((x) => x.dataset.need); save(); });
  $$("input[name=plan]").forEach((r) => r.onchange = () => { S.drafts.plan = r.value; save(); });
  f.onsubmit = (e) => {
    e.preventDefault(); err.textContent = ""; const v = (k) => ($("#" + k)?.value || "").trim();
    if (w.step === 0 && (!v("w-ad") || !/^\S+@\S+\.\S+$/.test(v("w-mail")))) { err.textContent = "Ad soyad ve geçerli bir e-posta gerekli."; return; }
    if (w.step === 0 && !v("w-kod")) { err.textContent = "Pilot döneminde abonelik davet koduyla başlatılıyor."; return; }
    if (w.step === 1 && (!v("w-takma") || !v("w-dogum"))) { err.textContent = "Takma ad ve doğum yılı-ayı gerekli."; return; }
    if (w.step === 1) S.drafts["w-yas"] = v("w-yas");
    if (w.step === 3) S.drafts.plan = ($("input[name=plan]:checked") || {}).value || "aylik";
    if (w.step === 4 && (!v("w-tel") || !v("w-adres"))) { err.textContent = "Telefon ve açık adres gerekli."; return; }
    if (w.step < 5) { w.step++; save(); render(); return; }
    if (!$("#w-on").checked || !$("#w-sz").checked) { err.textContent = "Devam etmek için iki kutuyu da işaretle."; return; }
    const d = S.drafts; S.seq++;
    S.subs.unshift({ no: `AB-${String(S.seq).padStart(4, "0")}`, parent: d["w-ad"], mail: d["w-mail"], child: d["w-takma"], age: d["w-yas"] || "3-yas", needs: [...w.needs], plan: d.plan || "aylik",
      city: d["w-il"], next: 1, status: "Aktif", started: new Date().toLocaleDateString("tr-TR") });
    ["w-ad", "w-mail", "w-kod", "w-takma", "w-dogum", "w-yas", "w-tel", "w-il", "w-adres", "plan"].forEach((k) => delete d[k]);
    S.wiz = { step: 0, needs: [] }; save(); toast("Abonelik başladı (deneme)"); location.hash = "hesabim";
  };
}

/* ---------- hesabım ---------- */
V.hesabim = () => `<div class="wrap" style="padding-bottom:48px"><div class="crumbs"><a href="#anasayfa">Ana sayfa</a> / Hesabım</div><h1>Hesabım</h1>
  <p class="hint">Önizlemede abonelikler yalnızca bu tarayıcıda saklanır.</p>
  ${S.subs.length ? S.subs.map((s, i) => { const a = A(s.age); const live = s.status === "Aktif";
    return `<div class="card" style="margin-top:16px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3>${esc(s.child)} · ${esc(a.name)}</h3><span class="pill ${live ? "PAID" : "REJECTED"}">${esc(s.status)}</span></div>
    <div class="kv"><span>Plan</span><span>${esc(PLANS.find((p) => p.slug === s.plan).name)}</span><span>Tercihler</span><span>${s.needs.length ? s.needs.map((k) => esc(NEEDS.find((n) => n[0] === k)[1])).join(", ") : "Standart kutu"}</span></div>
    ${live ? `<h3 style="margin-top:16px">Sıradaki kutular</h3><div class="months">${[0, 1, 2].map((k) => { const m = a.months[(s.next - 1 + k) % 12]; return `<div class="month"><div class="m">${nextShip(k)}</div><strong>${esc(m[0])}</strong><p class="hint" style="margin:4px 0 0">${esc(m[1])}</p></div>`; }).join("")}</div>
    <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap"><button class="sec" data-cancel="${i}">Aboneliği iptal et</button><span class="hint" style="align-self:center">İptal tek tıkla olur; ödediğin ayın kutusu yine gönderilir.</span></div>` : ""}</div>`; }).join("")
  : `<p>Henüz aboneliğin yok. <a href="#basla">Hemen başla</a></p>`}
  <p style="margin-top:28px"><button class="sec" id="reset">Önizleme verisini sıfırla</button></p></div>`;
function bindHesabim() {
  $$("[data-cancel]").forEach((b) => b.onclick = () => { const s = S.subs[+b.dataset.cancel]; s.status = "İptal edildi"; save(); toast("Abonelik iptal edildi"); render(); });
  const r = $("#reset"); if (r) r.onclick = () => { S = blank(); save(); render(); toast("Önizleme verisi sıfırlandı"); };
}

/* ---------- yönetim ---------- */
V.yonetim = () => {
  const act = S.subs.filter((s) => s.status === "Aktif");
  const groups = {};
  act.forEach((s) => { const a = A(s.age); const m = a.months[(s.next - 1) % 12]; const k = `${a.name} · ${m[0]}`; (groups[k] = groups[k] || []).push(s); });
  return `<div class="wrap" style="padding-bottom:48px"><div class="crumbs">Yönetim paneli</div><h1>Bu ayın üretimi</h1>
  <p class="hint">Bu ekranı yalnızca işletme görür. İlk hedef 10 aile; bir yazıcı ayda yaklaşık 30 ila 40 kutu basabiliyor.</p>
  <div class="grid g3" style="margin:18px 0 28px">
    <div class="card"><div class="hint">Aktif abone</div><div class="est">${act.length} / 10</div></div>
    <div class="card"><div class="hint">Bu ay basılacak kutu</div><div class="est">${act.length}</div></div>
    <div class="card"><div class="hint">Tahmini baskı süresi</div><div class="est">${act.length * 10} saat</div></div>
  </div>
  <h2>Aylık üretim listesi</h2>
  ${Object.keys(groups).length ? Object.entries(groups).map(([k, list]) => `<div class="card" style="margin-bottom:12px"><h3>${esc(k)} · ${list.length} kutu</h3>
    <div class="scroll"><table><thead><tr><th>Abone</th><th>Çocuk</th><th>Uyarlama</th><th>Şehir</th></tr></thead><tbody>${list.map((s) => `<tr><td>${esc(s.parent)}</td><td>${esc(s.child)}</td><td>${s.needs.length ? s.needs.map((n) => `<span class="tag">${esc(NEEDS.find((x) => x[0] === n)[1])}</span>`).join("") : "Standart"}</td><td>${esc(s.city)}</td></tr>`).join("")}</tbody></table></div></div>`).join("")
  : `<p>Henüz aktif abone yok. Siteden <a href="#basla">abonelik başlatınca</a> burada görünür.</p>`}
  <h2 style="margin-top:28px">Bekleme listesi</h2>
  ${S.waitlist.length ? `<div class="scroll"><table><thead><tr><th>E-posta</th><th>Yaş grubu</th><th>Şehir</th><th>Haber istiyor</th></tr></thead><tbody>${S.waitlist.map((x) => `<tr><td>${esc(x.mail)}</td><td>${esc(A(x.age).name)}</td><td>${esc(x.city)}</td><td>${x.ok ? "Evet" : "Hayır"}</td></tr>`).join("")}</tbody></table></div>` : `<p>Bekleme listesi boş.</p>`}
  <div class="note" style="margin-top:24px">Gerçek sitede kutular, ilgili yaş grubunun ilk 3 kutusunun CE ve EN 71 belgeleri sisteme girilmeden satışa açılamaz.</div></div>`;
};

/* ---------- yasal ---------- */
const LEGAL = {
  abonelik: ["Abonelik koşulları", `<p>Aylık abonelikte ücret her ay kayıtlı kredi kartından çekilir ve çekimden 3 gün önce e-posta gönderilir. Hesabından istediğin an tek tıkla iptal edebilirsin; iptal bir sonraki çekimden itibaren geçerli olur. İlk kutuyu teslim aldıktan sonra 14 gün içinde cayabilirsin. Fiyat değişikliği en az 30 gün önce bildirilir.</p>`],
  kvkk: ["KVKK aydınlatma metni", `<p>Veli olarak adını, iletişim ve adres bilgini aboneliği yürütmek için işliyoruz. Çocuk için yalnızca takma ad, doğum yılı-ayı, yaş grubu ve materyal tercihlerini alıyoruz. Tanı, rapor, sağlık bilgisi, çocuğun gerçek adı ve fotoğrafı istenmez. Kart bilgilerin bize gelmez. Verilerin yurt dışına aktarılmaz; aboneliğin bittikten bir yıl sonra çocuk profili silinir.</p>`],
  guvenlik: ["Ürün güvenliği", `<p>Kutular satışa açılmadan önce oyuncak güvenliği testlerinden (EN 71 serisi) geçirilip CE işaretiyle gönderilecek. Filament tedarikçisinden ağır metal geçişi (EN 71-3) belgesi alınıyor. 3 yaş grubunda tüm parçalar yutulamayacak boyutta tasarlanır. Ürünler yetişkin gözetiminde kullanılmalıdır.</p>`]
};
V.yasal = (k) => { const d = LEGAL[k]; if (!d) return notFound(); return `<div class="wrap" style="max-width:820px;padding:24px 20px 48px"><div class="crumbs"><a href="#anasayfa">Ana sayfa</a> / ${d[0]}</div><h1>${d[0]}</h1><div class="note">Taslak metin; yayından önce avukat tarafından gözden geçirilecek.</div>${d[1]}</div>`; };
function notFound() { return `<div class="wrap" style="padding:48px 20px"><h1>Sayfa bulunamadı</h1><a class="btn" href="#anasayfa">Ana sayfaya dön</a></div>`; }

function bindHome() {
  $$("[data-adapt]").forEach((b) => b.onclick = () => {
    const i = +b.dataset.adapt;
    $$("[data-adapt]").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    $("#adaptVis").innerHTML = adaptArt(i);
    $("#adaptVis").setAttribute("aria-label", ADAPT[i][0] + " uyarlaması");
    $("#adaptCap").textContent = ADAPT[i][1];
  });
  const f = $("#wl"); if (!f) return;
  f.onsubmit = (e) => {
    e.preventDefault(); const mail = $("#wl-mail").value.trim();
    if (!/^\S+@\S+\.\S+$/.test(mail)) { $("#wl-err").textContent = "Geçerli bir e-posta yaz."; return; }
    S.waitlist.unshift({ mail, age: $("#wl-age").value, city: $("#wl-city").value.trim(), ok: $("#wl-ok").checked });
    ["wl-mail", "wl-age", "wl-city", "wl-ok"].forEach((k) => delete S.drafts[k]);
    save(); toast("Bekleme listesine eklendin"); render();
  };
}

/* ---------- yönlendirme ---------- */
const SCROLL = { kutu: 1, nasil: 1, yaslar: 1, uyarlama: 1, sss: 1, bekleme: 1 };
let lastH = null;
function render() {
  const h = decodeURIComponent(location.hash.slice(1)) || "anasayfa";
  let html, bind = () => {}, nav = h;
  if (h === "anasayfa" || SCROLL[h]) { html = V.anasayfa(); bind = bindHome; }
  else if (h.startsWith("yas-")) { html = V.yas(h.slice(4)); nav = "yaslar"; }
  else if (h === "ozel-egitim") html = V["ozel-egitim"]();
  else if (h === "abonelik") html = V.abonelik();
  else if (h === "basla") { html = V.basla(); bind = bindBasla; }
  else if (h === "hesabim") { html = V.hesabim(); bind = bindHesabim; }
  else if (h === "yonetim") html = V.yonetim();
  else if (h.startsWith("yasal-")) html = V.yasal(h.slice(6));
  else html = notFound();
  app.innerHTML = html;
  $$("nav.main a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + nav));
  $$("[data-k]", app).forEach((el) => { if (el.id in S.drafts) { if (el.type === "checkbox") el.checked = !!S.drafts[el.id]; else el.value = S.drafts[el.id]; } });
  bind();
  if (h !== lastH) { if (SCROLL[h]) $("#" + h)?.scrollIntoView(); else window.scrollTo(0, 0); }
  lastH = h;
  $("#mainNav").classList.remove("open"); $("#menuT").setAttribute("aria-expanded", "false");
}
const keep = (e) => { const el = e.target; if (el.matches && el.matches("[data-k]") && el.id) { S.drafts[el.id] = el.type === "checkbox" ? el.checked : el.value; save(); } };
document.addEventListener("input", keep); document.addEventListener("change", keep);
addEventListener("hashchange", render);
$("#menuT").onclick = () => { const n = $("#mainNav"); n.classList.toggle("open"); $("#menuT").setAttribute("aria-expanded", n.classList.contains("open")); };
$("#brand").textContent = SITE.brand;

const start = (d) => { load(d && d.state ? d.state : null); render(); };
start({});
}

// Önizleme verisi. İlk 3 ay iş planından; 4–12. aylar öğretmen onayına gidecek taslak önerilerdir.
window.SITE = { brand: "Minik Atölye", tagline: "Yaşına göre her ay yeni bir öğrenme kutusu" };

window.AGES = [
  { slug: "3-yas", name: "3 yaş", min: 36, max: 47, color: "#e9a23b",
    months: [
      ["Hayvanlar", "Büyük parçalı çiftlik hayvanı yapbozu, siluet eşleştirme tahtası", ["Eşleştirme", "İnce motor"]],
      ["Renkler ve şekiller", "Geometrik şekil yerleştirme tahtası", ["Şekil tanıma", "Renk adlandırma"]],
      ["Meyve ve sebzeler", "Yarım ile bütünü eşleştirme parçaları", ["Parça-bütün ilişkisi"]],
      ["Vücudumuz", "Yüz parçaları yerleştirme tahtası", ["Vücut bölümleri"], 1],
      ["Evimizdeki eşyalar", "Oda ve eşya eşleştirme kartları", ["Sınıflama"], 1],
      ["Duygular", "Yüz ifadesi değiştirme diski", ["Duygu tanıma"], 1],
      ["Giysiler", "Mevsime göre giydirme seti", ["Günlük yaşam"], 1],
      ["Büyük ve küçük", "Boy sıralama kuleleri", ["Karşılaştırma"], 1],
      ["Sayılar 1 ila 3", "Miktar tepsisi", ["Sayı kavramı"], 1],
      ["Taşıtlar", "Taşıt siluetleri", ["Sınıflama"], 1],
      ["Doğa", "Yaprak ve böcek dokulu kartlar", ["Dokunsal ayırt etme"], 1],
      ["Yıl sonu tekrarı", "Karışık eşleştirme kutusu", ["Tekrar"], 1]
    ] },
  { slug: "4-yas", name: "4 yaş", min: 48, max: 59, color: "#4f9a87",
    months: [
      ["Taşıtlar", "Taşıt siluetleri ve ses kartları", ["Sınıflama", "Dil"]],
      ["Sayılar 1 ila 5", "Sayı ve miktar eşleme blokları", ["Sayı-miktar"]],
      ["Mevsimler", "Mevsim ağacı ve takılan yaprak, kar, meyve parçaları", ["Zaman kavramı"]],
      ["Meslekler", "Meslek ve araç eşleştirme", ["Sosyal bilgi"], 1],
      ["Örüntüler", "Renkli boncuk örüntü kartları", ["Örüntü"], 1],
      ["Hayvanların evleri", "Hayvan ve yuva eşleştirme", ["Eşleştirme"], 1],
      ["Zıt kavramlar", "Açık-kapalı, dolu-boş parçaları", ["Kavram"], 1],
      ["Trafik", "Trafik ışığı ve işaret seti", ["Güvenlik"], 1],
      ["Geometrik şekiller", "Şekil yapı blokları", ["Geometri"], 1],
      ["Su ve hava", "Yüzen-batan parçalar", ["Deney"], 1],
      ["Sayılar 1 ila 5 tekrar", "Toplama tepsisi", ["Sayı"], 1],
      ["Yıl sonu tekrarı", "Karışık kutu", ["Tekrar"], 1]
    ] },
  { slug: "5-yas", name: "5 yaş", min: 60, max: 71, color: "#7a6bd6",
    months: [
      ["Sayılar 1 ila 10", "Sayı tepsisi ve sayma boncukları", ["Sayı"]],
      ["Mutfak aletleri", "Minyatür mutfak aletleri ve gölge kartları", ["Günlük yaşam", "Görsel ayırt etme"]],
      ["Ön okuma", "Harf şekli kalıpları ve parmakla izleme plakaları", ["Ön okuma", "İnce motor"]],
      ["Saat", "Akrep-yelkovan saat seti", ["Zaman"], 1],
      ["Para", "Bozuk para ve kumbara seti", ["Sayı"], 1],
      ["Haritalar", "Mahalle yapbozu", ["Uzamsal düşünme"], 1],
      ["Ölçme", "Standart olmayan ölçü blokları", ["Ölçme"], 1],
      ["Simetri", "Ayna simetri kartları", ["Geometri"], 1],
      ["Uzay", "Gezegen sıralama seti", ["Bilim"], 1],
      ["Ön yazma", "Çizgi izleme plakaları", ["İnce motor"], 1],
      ["Kesirler giriş", "Yarım-çeyrek pasta", ["Parça-bütün"], 1],
      ["Okula hazırlık", "Karışık kutu", ["Tekrar"], 1]
    ] },
  { slug: "1-sinif", name: "1. sınıf", min: 72, max: 95, color: "#d4574a",
    months: [
      ["Ses-harf küpleri 1", "1. grup sesler: e, l, a, k, i, n", ["İlk okuma-yazma"]],
      ["Hece ve kelime küpleri", "1. ve 2. grup sesler ile hece kurma", ["Hece"]],
      ["Onluk bloklar", "Onluk bloklar ve toplama küpleri", ["Toplama"]],
      ["Ses-harf küpleri 2", "2. grup: o, m, u, t, ü, y", ["İlk okuma-yazma"], 1],
      ["Ses-harf küpleri 3", "3. grup: ö, r, ı, d, s, b", ["İlk okuma-yazma"], 1],
      ["Çıkarma", "Çıkarma kuleleri", ["Çıkarma"], 1],
      ["Ses-harf küpleri 4", "4. grup: z, ç, g, ş, c, p", ["İlk okuma-yazma"], 1],
      ["Geometrik cisimler", "Küp, silindir, koni modelleri", ["Geometri"], 1],
      ["Ses-harf küpleri 5", "5. grup: h, ğ, v, f, j", ["İlk okuma-yazma"], 1],
      ["Uzunluk ölçme", "Cetvel ve ölçü çubukları", ["Ölçme"], 1],
      ["Cümle kurma", "Kelime küpleriyle cümle", ["Okuma"], 1],
      ["Yıl sonu tekrarı", "Karışık kutu", ["Tekrar"], 1]
    ] }
];

window.NEEDS = [
  ["buyuk-parca", "Büyük parça", "Parçalar daha büyük ve kolay tutulur basılır."],
  ["dokunsal-yuzey", "Dokunsal yüzey", "Şekiller kabartmalı ve dokulu yüzeyle basılır."],
  ["az-uyaran", "Az görsel uyaran", "Daha az renk ve sade desen kullanılır."],
  ["ince-motor", "İnce motor desteği", "Tutma kulpu ve geniş yuvalar eklenir."],
  ["sekil-zemin", "Şekil-zemin çalışması", "Kutuya şekil-zemin plakaları eklenir."],
  ["gorsel-ayirt", "Görsel ayırt etme", "Kutuya aynı-farklı nesne setleri eklenir."]
];

window.PLANS = [
  { slug: "aylik", name: "Aylık", price: 129000, note: "Her ay bir kutu, istediğin an iptal", live: true },
  { slug: "yillik", name: "Yıllık", price: 1290000, note: "12 kutu, peşin ödemede 2 kutu bedava", live: false }
];

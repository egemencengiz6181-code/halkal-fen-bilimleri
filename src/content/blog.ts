export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'cta'; text: string; href: string; label: string };

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  excerpt: string;
  category: string;
  keywords: string[];
  publishedAt: string; // ISO
  updatedAt: string; // ISO
  readingMinutes: number;
  image: string;
  imageAlt: string;
  blocks: BlogBlock[];
  faq: { q: string; a: string }[];
}

export const blogPosts: BlogPost[] = [
  // ────────────────────────────────────────────────────────────────────────────
  {
    slug: 'halkali-yks-dershanesi-secerken-dikkat-edilmesi-gerekenler',
    title: 'Halkalı YKS Dershanesi Seçerken Dikkat Edilmesi Gereken 8 Kriter',
    metaTitle: 'Halkalı YKS Dershanesi Nasıl Seçilir? 8 Kriter (2027 Rehberi)',
    description:
      'Halkalı ve Küçükçekmece’de YKS dershanesi ararken nelere bakmalısınız? Sınıf mevcudu, deneme sistemi, rehberlik, kadro ve ulaşım dahil 8 kriterlik veli ve öğrenci rehberi.',
    excerpt:
      'Halkalı’da onlarca kurs seçeneği var. Doğru YKS dershanesini seçmek için sınıf mevcudundan deneme analizine kadar bakmanız gereken 8 kriteri derledik.',
    category: 'YKS',
    keywords: [
      'Halkalı YKS dershanesi',
      'Halkalı dershane',
      'Küçükçekmece YKS kursu',
      'Halkalı en iyi dershane',
      'Halkalı TYT AYT kursu',
    ],
    publishedAt: '2026-12-05T09:00:00+03:00',
    updatedAt: '2026-12-05T09:00:00+03:00',
    readingMinutes: 7,
    image: '/kurum/halkali-fen-bilimleri-og.jpg',
    imageAlt: 'Halkalı Nazmi Arıkan Fen Bilimleri Özel Öğretim Kursu ön cephesi',
    blocks: [
      { type: 'p', text: 'Üniversite sınavına hazırlık süreci, bir öğrencinin eğitim hayatındaki en yoğun ve en belirleyici dönemlerden biridir. Halkalı ve Küçükçekmece bölgesinde yaşayan aileler için “Hangi dershane?” sorusu da bu sürecin ilk ve en önemli kararıdır. Doğru kurum; öğrencinin motivasyonunu, çalışma disiplinini ve nihayetinde YKS puanını doğrudan etkiler.' },
      { type: 'p', text: 'Bu rehberde, Halkalı YKS dershanesi ararken veli ve öğrencilerin mutlaka değerlendirmesi gereken 8 kriteri, sorulması gereken sorularla birlikte bir araya getirdik.' },

      { type: 'h2', text: '1. Sınıf Mevcudu ve Bireysel İlgi' },
      { type: 'p', text: 'Kalabalık sınıflarda öğretmenin her öğrencinin eksiğini görmesi zordur. YKS’de fark yaratan şey, öğrencinin kendi zayıf konularına odaklanabilmesidir. Bu nedenle dershane görüşmesinde ilk sorunuz sınıf mevcudu olmalı.' },
      { type: 'ul', items: [
        'Standart sınıflarda öğrenci sayısı kaç?',
        'Küçük gruplu (VIP) sınıf seçeneği var mı? Halkalı Fen Bilimleri’nde 12. Sınıf VIP ve Mezun VIP programları 5–8 kişilik sınıflarla yürütülür.',
        'Ders dışında soru çözümü ve etüt için öğretmene ulaşılabiliyor mu?',
      ] },

      { type: 'h2', text: '2. Deneme Sınavı Sistemi ve Analiz Kalitesi' },
      { type: 'p', text: 'Deneme sınavı yapmak tek başına yeterli değildir; asıl değer, sınav sonrası yapılan analizdedir. İyi bir YKS kursu, her denemeden sonra öğrencinin konu bazlı netlerini çıkarır, hata türlerini (bilgi eksiği, dikkat hatası, zaman yönetimi) ayırır ve bir sonraki haftanın çalışma planını buna göre günceller.' },
      { type: 'p', text: 'Halkalı Fen Bilimleri’nin Deneme Kulübü programında haftalık YKS formatında denemeler, detaylı net analizi ve grup değerlendirmeleri birlikte yürütülür.' },

      { type: 'h2', text: '3. Öğretmen Kadrosu ve Branş Deneyimi' },
      { type: 'p', text: 'Özellikle AYT’de Fizik, Kimya, Biyoloji ve Matematik gibi derslerde öğretmenin sınav tecrübesi belirleyicidir. Öğretmenlerin kaç yıldır YKS’ye hazırlık verdiğini, yeni nesil soru tiplerine ne kadar hâkim olduğunu ve öğrenciyle iletişimini mutlaka sorun. Mümkünse bir deneme dersine katılmak en sağlıklı gözlemi sağlar.' },

      { type: 'h2', text: '4. Rehberlik ve Koçluk Hizmeti' },
      { type: 'p', text: 'YKS hazırlığı yalnızca akademik bir süreç değildir. Sınav kaygısı, motivasyon düşüşü ve verimsiz çalışma dönemleri her öğrencinin karşılaştığı durumlardır. Düzenli birebir rehberlik görüşmeleri, haftalık çalışma programı takibi ve tercih döneminde profesyonel danışmanlık sunan bir kurum seçmek bu riskleri azaltır.' },

      { type: 'h2', text: '5. Programın Sınıf Düzeyine Uygunluğu' },
      { type: 'p', text: 'Her sınıf düzeyinin ihtiyacı farklıdır. 10. sınıftaki bir öğrenci için temel sağlamlaştırma öncelikliyken, 12. sınıf ve mezun öğrenciler için hızlandırılmış tekrar ve yoğun deneme pratiği gerekir.' },
      { type: 'ul', items: [
        '10. Sınıf: Haftada 3 gün, 14 ders saati; TYT temelini erken atmak.',
        '11. Sınıf: 16 ders saati; AYT konularına geçiş ve düzenli tekrar.',
        '12. Sınıf & YKS: Haftada 16 ders saati, haftada 1 tam deneme ve tercih rehberliği.',
        'Mezun: 18 ders saati ve birebir ders desteğiyle tam zamanlı hazırlık.',
      ] },

      { type: 'h2', text: '6. Yayın ve Materyal Desteği' },
      { type: 'p', text: 'Kurumun kullandığı kaynak kitaplar, soru bankaları ve konu anlatım föyleri güncel müfredata ve ÖSYM soru tarzına uygun olmalıdır. Kendi yayınlarını hazırlayan kurumlarda materyallerin derslerle uyumu genellikle daha yüksektir.' },

      { type: 'h2', text: '7. Konum ve Ulaşım Kolaylığı' },
      { type: 'p', text: 'Haftanın birçok günü dershaneye gidip gelecek bir öğrenci için ulaşımda kaybedilen her saat, çalışmadan çalınan bir saattir. Halkalı Merkez’de, Kent Hastanesi karşısında, Fatih Caddesi üzerinde bulunan kurumumuz; Halkalı, Küçükçekmece, Başakşehir, Sefaköy ve Atakent’ten toplu taşımayla kolayca ulaşılabilecek bir konumdadır.' },

      { type: 'h2', text: '8. Şeffaf İletişim ve Veli Bilgilendirme' },
      { type: 'p', text: 'Öğrencinin devamsızlık, deneme sonuçları ve gelişim durumu hakkında velinin düzenli bilgilendirilmesi, sürecin aile ile birlikte yönetilmesini sağlar. Kayıt öncesinde ücretlendirme, ödeme seçenekleri ve programa dahil olan hizmetlerin yazılı ve net bir şekilde paylaşılması da güvenilir bir kurumun göstergesidir.' },

      { type: 'h2', text: 'Kısa Kontrol Listesi' },
      { type: 'ol', items: [
        'Sınıf mevcudunu ve VIP seçeneğini sorun.',
        'Deneme sıklığını ve analiz yöntemini öğrenin.',
        'Öğretmenlerle tanışın, mümkünse bir derse katılın.',
        'Rehberlik görüşmelerinin sıklığını sorun.',
        'Programın sınıf düzeyine uygunluğunu kontrol edin.',
        'Ulaşım süresini hesaplayın.',
        'Tüm koşulları yazılı olarak isteyin.',
      ] },
      { type: 'cta', text: 'Halkalı Nazmi Arıkan Fen Bilimleri Dershanesi’ni yerinde görmek ve size uygun programı birlikte belirlemek için ücretsiz ön görüşme planlayabilirsiniz.', href: '/contact', label: 'Ücretsiz Ön Görüşme Planla' },
    ],
    faq: [
      { q: 'Halkalı’da YKS dershanesine ne zaman kayıt olunmalı?', a: 'İdeal olan, 11. sınıfın sonunda veya 12. sınıfın başında, yaz döneminde kayıt olmaktır. Ancak kayıtlar yıl boyunca devam eder; kontenjan durumu için kurumla iletişime geçebilirsiniz.' },
      { q: 'VIP sınıf ile standart sınıf arasındaki fark nedir?', a: 'VIP sınıflar 5–8 kişiliktir; öğretmenin her öğrenciyle birebir ilgilenme süresi daha fazladır. Halkalı Fen Bilimleri’nin VIP programlarına ek olarak 40 saat özel ders dahildir.' },
      { q: 'Mezun öğrenciler için ayrı bir program var mı?', a: 'Evet. Mezun programı haftada 18 ders saati, birebir ders desteği ve yoğun deneme pratiği ile tam zamanlı YKS hazırlığı sunar.' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────────
  {
    slug: 'tyt-ayt-hazirlik-plani-12-sinif-ve-mezunlar-icin',
    title: 'TYT ve AYT Hazırlık Planı: 12. Sınıf ve Mezunlar İçin Aylık Yol Haritası',
    metaTitle: 'TYT AYT Hazırlık Planı: Aylık YKS Çalışma Programı | Halkalı',
    description:
      'YKS’ye kalan süreyi en verimli şekilde kullanın. 12. sınıf ve mezun öğrenciler için ay ay TYT ve AYT çalışma planı, haftalık program örneği ve deneme stratejisi.',
    excerpt:
      'Eylülden hazirana kadar ay ay neye odaklanmalısınız? 12. sınıf ve mezun öğrenciler için uygulanabilir TYT–AYT çalışma takvimi ve haftalık program örneği.',
    category: 'Çalışma Planı',
    keywords: [
      'TYT AYT hazırlık planı',
      'YKS çalışma programı',
      'mezun YKS hazırlık Halkalı',
      '12. sınıf YKS kursu Küçükçekmece',
      'Halkalı TYT AYT kursu',
    ],
    publishedAt: '2026-12-05T10:00:00+03:00',
    updatedAt: '2026-12-05T10:00:00+03:00',
    readingMinutes: 8,
    image: '/kurum/halkali-fen-bilimleri-bina.jpg',
    imageAlt: 'Halkalı Nazmi Arıkan Fen Bilimleri Özel Öğretim Kursu binası',
    blocks: [
      { type: 'p', text: 'YKS, iki oturumdan oluşan uzun soluklu bir maratondur: Temel Yeterlilik Testi (TYT) ve Alan Yeterlilik Testi (AYT). Başarılı öğrencilerin ortak özelliği, yıl boyunca ne zaman neye çalışacaklarını bilen planlı bir hazırlık yürütmeleridir. Bu yazıda 12. sınıf ve mezun öğrenciler için uygulanabilir, ay ay bölünmüş bir TYT–AYT yol haritası paylaşıyoruz.' },

      { type: 'h2', text: 'Planlamaya Başlamadan Önce: Mevcut Durumu Ölçün' },
      { type: 'p', text: 'Her plan bir başlangıç noktasına ihtiyaç duyar. Hazırlığa başlamadan önce tam bir TYT ve AYT denemesine girin ve sonuçları ders ve konu bazında not edin. Bu “sıfır noktası”, hangi derslere daha fazla zaman ayırmanız gerektiğini gösterir. Hedef bölümünüzün geçen yılki taban puanı ve başarı sırasını da bilmek, kaç nete ihtiyacınız olduğunu somutlaştırır.' },

      { type: 'h2', text: 'Ay Ay YKS Yol Haritası' },
      { type: 'h3', text: 'Eylül – Ekim: Temel Sağlamlaştırma' },
      { type: 'ul', items: [
        'TYT Matematik ve Türkçe’de temel konuları (sayılar, problemler, paragraf) eksiksiz bitirin.',
        'AYT’de 11. sınıf konularındaki eksikleri tespit edip kapatmaya başlayın.',
        'Her gün düzenli paragraf ve problem çözümü alışkanlığı edinin.',
        'Ayda 2 TYT denemesi ile tempoyu ölçün.',
      ] },
      { type: 'h3', text: 'Kasım – Aralık: Konu Tamamlama' },
      { type: 'ul', items: [
        'AYT konularının büyük kısmını bu dönemde bitirmeyi hedefleyin.',
        'Fen bilimleri (Fizik, Kimya, Biyoloji) konularını TYT ve AYT kapsamıyla birlikte çalışın.',
        'Haftada 1 TYT, iki haftada 1 AYT denemesine geçin.',
        'Her denemeden sonra yanlış ve boşları konu bazında bir “hata defterine” kaydedin.',
      ] },
      { type: 'h3', text: 'Ocak – Şubat: Konu Bitirme ve Ara Tekrar' },
      { type: 'ul', items: [
        'Yarıyıl tatilini kalan konuları bitirmek için yoğun kampa dönüştürün.',
        'İlk büyük genel tekrarı yapın: özet notlar ve formül kartları oluşturun.',
        'Deneme sıklığını haftada 1 TYT + 1 AYT’ye çıkarın.',
      ] },
      { type: 'h3', text: 'Mart – Nisan: Yoğun Soru ve Deneme Dönemi' },
      { type: 'ul', items: [
        'Çalışma sürenizin büyük bölümünü soru çözümüne ayırın.',
        'Hata defterinizdeki konulara dönerek nokta atışı tekrar yapın.',
        'Gerçek sınav saatlerinde (sabah 10:15) deneme çözerek biyolojik saatinizi ayarlayın.',
      ] },
      { type: 'h3', text: 'Mayıs – Haziran: Son Sprint' },
      { type: 'ul', items: [
        'Yeni konu öğrenmek yerine bildiklerinizi pekiştirin.',
        'Haftada 2–3 deneme ile zaman yönetimini mükemmelleştirin.',
        'Uyku düzenine ve beslenmeye özen gösterin; sınavdan önceki son hafta yoğunluğu azaltın.',
      ] },

      { type: 'h2', text: 'Örnek Haftalık Çalışma Programı' },
      { type: 'p', text: 'Aşağıdaki şablon, dershane derslerine ek olarak evde uygulanabilecek dengeli bir haftalık programdır. Kendi güçlü ve zayıf yönlerinize göre saatleri uyarlayın.' },
      { type: 'ul', items: [
        'Pazartesi: TYT Matematik (2 saat) + Paragraf (40 soru) + AYT Fizik (1,5 saat)',
        'Salı: AYT Matematik (2 saat) + Kimya (1,5 saat) + Problem (20 soru)',
        'Çarşamba: TYT Türkçe & Dil Bilgisi (1,5 saat) + Biyoloji (1,5 saat) + Hata defteri tekrarı',
        'Perşembe: AYT Matematik (2 saat) + Fizik (1,5 saat) + Paragraf (40 soru)',
        'Cuma: Kimya & Biyoloji soru çözümü (2 saat) + TYT Sosyal (1 saat)',
        'Cumartesi: Tam deneme + deneme analizi',
        'Pazar: Yarım gün tekrar, yarım gün dinlenme',
      ] },

      { type: 'h2', text: 'Mezun Öğrenciler İçin Ek Öneriler' },
      { type: 'p', text: 'Mezun öğrencilerin en büyük avantajı zamandır; en büyük riski ise disiplin kaybıdır. Okul gibi sabit bir günlük düzen oluşturmak, sabah saatlerini mutlaka verimli kullanmak ve geçen yılki sınavda hangi bölümlerde puan kaybettiğinizi analiz etmek mezun hazırlığının temelidir. Halkalı Fen Bilimleri’nin mezun programı haftada 18 ders saati ve birebir ders desteğiyle bu düzeni kurmanıza yardımcı olur.' },

      { type: 'h2', text: 'Plana Sadık Kalmanın 4 Püf Noktası' },
      { type: 'ol', items: [
        'Planı haftalık yapın, günlük hedefleri küçük ve ölçülebilir tutun.',
        'Her pazar akşamı haftayı 10 dakikada değerlendirin.',
        'Deneme netlerinizi bir grafikte takip edin; gelişimi görmek motivasyon sağlar.',
        'Tıkandığınızda yalnız kalmayın: rehber öğretmeninizle konuşun.',
      ] },
      { type: 'cta', text: '12. Sınıf & YKS ve Mezun programlarımız hakkında detaylı bilgi almak için programlar sayfamızı inceleyin.', href: '/services/12-sinif', label: '12. Sınıf YKS Programını İncele' },
    ],
    faq: [
      { q: 'TYT ve AYT’ye aynı anda mı çalışılmalı?', a: 'Evet. 12. sınıf ve mezun öğrencilerin TYT ve AYT’yi paralel yürütmesi önerilir. Yılın ilk yarısında konu tamamlamaya, ikinci yarısında soru ve denemeye ağırlık verilmelidir.' },
      { q: 'Haftada kaç deneme çözmeliyim?', a: 'Eylül–Aralık arasında haftada 1 deneme yeterlidir. Ocaktan itibaren haftada 1 TYT + 1 AYT, mayıs ve haziranda ise haftada 2–3 deneme önerilir. Her denemeden sonra analiz yapılmalıdır.' },
      { q: 'Günde kaç saat ders çalışmalıyım?', a: 'Okula devam eden 12. sınıf öğrencileri için okul ve dershane dışında günde 3–5 saat, mezun öğrenciler için toplamda 8–10 saat verimli çalışma iyi bir hedeftir. Süreden çok verim önemlidir.' },
    ],
  },

  // ────────────────────────────────────────────────────────────────────────────
  {
    slug: 'yks-deneme-sinavi-analizi-nasil-yapilir',
    title: 'YKS Deneme Sınavı Analizi Nasıl Yapılır? Netlerinizi Artırmanın 6 Adımı',
    metaTitle: 'YKS Deneme Analizi Nasıl Yapılır? 6 Adımda Net Artırma',
    description:
      'Deneme çözmek yetmez, analiz etmek gerekir. YKS deneme sınavı analizini adım adım öğrenin: hata türleri, hata defteri, zaman yönetimi ve Halkalı Deneme Kulübü.',
    excerpt:
      'Netleriniz yerinde sayıyorsa sorun deneme sayısında değil, analizde olabilir. Deneme sonrası uygulamanız gereken 6 adımlık analiz yöntemini anlattık.',
    category: 'Deneme & Analiz',
    keywords: [
      'YKS deneme analizi',
      'deneme sınavı nasıl analiz edilir',
      'Halkalı deneme kulübü',
      'YKS net artırma',
      'Küçükçekmece deneme sınavı',
    ],
    publishedAt: '2026-12-05T11:00:00+03:00',
    updatedAt: '2026-12-05T11:00:00+03:00',
    readingMinutes: 6,
    image: '/kurum/halkali-fen-bilimleri-cephe.jpg',
    imageAlt: 'Halkalı Nazmi Arıkan Fen Bilimleri Özel Öğretim Kursu binasının önden görünümü',
    blocks: [
      { type: 'p', text: 'Birçok öğrenci her hafta deneme çözmesine rağmen netlerinin aylarca aynı seviyede kaldığından şikâyet eder. Bunun en yaygın nedeni, denemenin bir ölçme aracı olarak değil, bir sonuç tablosu olarak görülmesidir. Deneme sınavının asıl değeri, sınavdan sonraki 1–2 saatte yapılan analizde ortaya çıkar.' },
      { type: 'p', text: 'Aşağıdaki 6 adımı her denemeden sonra uygulayarak netlerinizi sistematik biçimde artırabilirsiniz.' },

      { type: 'h2', text: '1. Analizi Aynı Gün Yapın' },
      { type: 'p', text: 'Sınav sırasında hangi soruda ne düşündüğünüz, ancak aynı gün hafızanızda tazedir. Analizi ertesi güne bırakmak, “neden yanlış yaptım?” sorusunun cevabını kaybetmek demektir. Denemeden sonra kısa bir mola verin ve aynı gün analize oturun.' },

      { type: 'h2', text: '2. Yanlış ve Boşları Türüne Göre Ayırın' },
      { type: 'p', text: 'Her yanlış aynı değildir. Hataları sınıflandırmak, çözümü de netleştirir:' },
      { type: 'ul', items: [
        'Bilgi eksiği: Konuyu bilmiyorsunuz → konu tekrarı gerekir.',
        'Yöntem eksiği: Konuyu biliyorsunuz ama soru tipini tanımıyorsunuz → benzer soru çözümü gerekir.',
        'Dikkat hatası: Soruyu yanlış okuma, işlem hatası → kontrol alışkanlığı gerekir.',
        'Zaman hatası: Süre yetmediği için boş kalan veya acele yapılan sorular → tempo çalışması gerekir.',
      ] },

      { type: 'h2', text: '3. Doğru Yaptığınız Ama Emin Olmadığınız Soruları İşaretleyin' },
      { type: 'p', text: 'Şansla doğru yapılan sorular, bir sonraki denemede yanlışa dönüşebilecek gizli eksiklerdir. Sınav sırasında emin olmadığınız soruları küçük bir işaretle not alın ve analizde bunları da yanlışlar gibi değerlendirin.' },

      { type: 'h2', text: '4. Hata Defteri Tutun' },
      { type: 'p', text: 'Her hatalı soruyu (veya fotoğrafını) bir deftere ekleyin; yanına doğru çözümü ve hatanın türünü yazın. Hata defteri, sınavdan önceki son haftalarda en değerli tekrar kaynağınız olacaktır. Her hafta defterdeki eski soruları yeniden çözerek aynı hatayı tekrarlayıp tekrarlamadığınızı kontrol edin.' },

      { type: 'h2', text: '5. Konu Bazlı Net Tablosu Oluşturun' },
      { type: 'p', text: 'Ders bazlı netler genel bir fikir verir; konu bazlı tablo ise nereye odaklanmanız gerektiğini gösterir. Örneğin Matematik netiniz sabit görünürken “Problemler” konusunda sürekli kayıp yaşıyor olabilirsiniz. 4–5 denemelik bir tablo, en çok puan kaybettiğiniz 3 konuyu açıkça ortaya koyar.' },

      { type: 'h2', text: '6. Analizi Haftalık Plana Dönüştürün' },
      { type: 'p', text: 'Analizin son adımı aksiyondur. Tespit ettiğiniz eksik konuları bir sonraki haftanın çalışma programına somut görevler olarak yazın: “Pazartesi: Kimya – mol kavramı tekrar + 30 soru” gibi. Bir sonraki denemede bu konulardaki değişimi ölçün.' },

      { type: 'h2', text: 'Zaman Yönetimi İçin Turlama Tekniği' },
      { type: 'p', text: 'TYT’de 165 dakikada 120 soru çözmeniz gerekir. Turlama tekniğinde ilk turda yalnızca hızlı çözebildiğiniz soruları yapar, uzun veya emin olmadığınız soruları işaretleyip geçersiniz. İkinci turda işaretli sorulara döner, son dakikalarda kodlamayı kontrol edersiniz. Bu teknik, kolay soruları süre yetmediği için kaçırma riskini ortadan kaldırır.' },

      { type: 'h2', text: 'Deneme Kulübü ile Profesyonel Analiz' },
      { type: 'p', text: 'Halkalı Fen Bilimleri Deneme Kulübü’nde öğrenciler gerçek YKS formatında ve süresinde haftalık denemelere girer. Her sınavın ardından konu bazlı net analizi raporlanır, rehber öğretmenlerle değerlendirme yapılır ve öğrencinin çalışma planı güncellenir. Böylece deneme, bir puan tablosu olmaktan çıkıp gerçek bir gelişim aracına dönüşür.' },
      { type: 'cta', text: 'Halkalı ve Küçükçekmece’de haftalık YKS denemelerine katılmak için Deneme Kulübü programımızı inceleyin.', href: '/services/deneme-kulubu', label: 'Deneme Kulübü’nü İncele' },
    ],
    faq: [
      { q: 'Deneme analizi ne kadar sürmeli?', a: 'Tam bir TYT veya AYT denemesinin analizi ortalama 1–2 saat sürer. Bu süre, denemenin kendisi kadar önemlidir.' },
      { q: 'Deneme Kulübü’ne yalnızca deneme için katılabilir miyim?', a: 'Deneme Kulübü ayrı bir program olarak sunulmaktadır. Başka bir programa kayıtlı olmadan katılım koşulları ve kontenjan bilgisi için 0542 825 08 68 numaralı telefondan bizimle iletişime geçebilirsiniz.' },
      { q: 'Netlerim düşüyorsa ne yapmalıyım?', a: 'Tek bir denemedeki düşüş endişe verici değildir; 3–4 denemelik ortalamaya bakın. Düşüş sürüyorsa hata türlerini analiz edin ve rehber öğretmeninizle çalışma planınızı birlikte gözden geçirin.' },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

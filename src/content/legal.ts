import { site } from '@/config/site';

export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] };

export interface LegalDoc {
  slug: 'gizlilik-politikasi' | 'kvkk-aydinlatma-metni' | 'cerez-politikasi';
  title: string;
  metaTitle: string;
  description: string;
  blocks: LegalBlock[];
}

const controller = `${site.legalName} (“Kurum”), ${site.parentOrganization.name} bünyesinde faaliyet gösteren özel öğretim kursudur.`;

const contactBlock: LegalBlock = {
  type: 'ul',
  items: [
    `Unvan: ${site.legalName}`,
    `Bağlı olduğu kurum: ${site.parentOrganization.name} (${site.parentOrganization.url.replace('https://', '')})`,
    `Adres: ${site.address.full}`,
    `E-posta: ${site.email}`,
    `Telefon: ${site.phoneDisplay}`,
  ],
};

export const legalDocs: LegalDoc[] = [
  {
    slug: 'gizlilik-politikasi',
    title: 'Gizlilik Politikası',
    metaTitle: 'Gizlilik Politikası | Halkalı Fen Bilimleri',
    description:
      'Halkalı Nazmi Arıkan Fen Bilimleri Özel Öğretim Kursu web sitesi gizlilik politikası: hangi verileri topladığımız, nasıl kullandığımız ve haklarınız.',
    blocks: [
      { type: 'p', text: `${controller} Bu Gizlilik Politikası, ${site.url.replace('https://', '')} alan adlı web sitemizi (“Site”) ziyaret ettiğinizde ve formlarımızı doldurduğunuzda kişisel verilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar.` },
      { type: 'h2', text: '1. Veri Sorumlusu' },
      contactBlock,
      { type: 'h2', text: '2. Topladığımız Bilgiler' },
      {
        type: 'ul',
        items: [
          'İletişim ve ön görüşme formlarında paylaştığınız ad-soyad, telefon numarası, e-posta adresi, öğrencinin sınıf düzeyi/okulu ve mesaj içeriği.',
          'Siteyi kullanırken otomatik olarak oluşan teknik veriler: IP adresi, tarayıcı ve cihaz bilgisi, ziyaret edilen sayfalar, ziyaret tarihi ve süresi.',
          'Çerezler ve benzeri teknolojiler aracılığıyla elde edilen kullanım ve reklam ölçüm verileri (ayrıntılar için Çerez Politikası’na bakınız).',
        ],
      },
      { type: 'h2', text: '3. Bilgileri Kullanma Amaçlarımız' },
      {
        type: 'ul',
        items: [
          'Kayıt, program ve ücret bilgisi taleplerinize dönüş yapmak; ön görüşme randevusu oluşturmak.',
          'Eğitim hizmetlerimizi sunmak, geliştirmek ve öğrenci/veli memnuniyetini artırmak.',
          'Sitenin güvenliğini sağlamak, teknik sorunları tespit etmek ve kötüye kullanımı önlemek.',
          'Google Ads ve benzeri platformlardaki reklam kampanyalarımızın performansını ölçmek (dönüşüm takibi).',
          'Yasal yükümlülüklerimizi yerine getirmek ve yetkili kurumların taleplerini karşılamak.',
        ],
      },
      { type: 'h2', text: '4. Bilgilerin Paylaşılması' },
      { type: 'p', text: 'Kişisel verileriniz satılmaz ve kiralanmaz. Verileriniz yalnızca yukarıdaki amaçlarla sınırlı olarak; bağlı olduğumuz ABD Eğitim Kurumları ile, barındırma (hosting), e-posta ve analiz hizmeti aldığımız tedarikçilerle, reklam ve ölçüm hizmet sağlayıcılarıyla (ör. Google) ve kanunen yetkili kamu kurum ve kuruluşlarıyla paylaşılabilir. Bu hizmet sağlayıcıların bir kısmının sunucuları yurt dışında bulunabilir; aktarım 6698 sayılı KVKK’nın 9. maddesine uygun olarak gerçekleştirilir.' },
      { type: 'h2', text: '5. Google Reklamları ve Üçüncü Taraf Hizmetler' },
      { type: 'p', text: 'Sitemizde Google Ads dönüşüm izleme ve yeniden pazarlama gibi Google hizmetleri kullanılabilir. Google dahil üçüncü taraf sağlayıcılar, sitemize ve diğer sitelere yaptığınız önceki ziyaretlere dayanarak reklam sunmak için çerezleri kullanabilir. Kişiselleştirilmiş reklamları Google Reklam Ayarları (adssettings.google.com) üzerinden devre dışı bırakabilir, üçüncü taraf çerezlerini www.aboutads.info adresinden yönetebilirsiniz. Google’ın verileri nasıl kullandığına ilişkin bilgi: policies.google.com/technologies/partner-sites.' },
      { type: 'h2', text: '6. Saklama Süresi' },
      { type: 'p', text: 'Form aracılığıyla iletilen bilgiler, talebiniz sonuçlandırılana ve ilgili mevzuatta öngörülen süreler dolana kadar saklanır; kayıt gerçekleşmezse en geç 2 yıl sonunda silinir, yok edilir veya anonim hale getirilir.' },
      { type: 'h2', text: '7. Güvenlik' },
      { type: 'p', text: 'Site, SSL/TLS (HTTPS) şifrelemesiyle yayınlanır. Verilerinize yetkisiz erişimi, kaybolmayı ve kötüye kullanımı önlemek için makul idari ve teknik tedbirler uygulanır.' },
      { type: 'h2', text: '8. Çocukların Gizliliği' },
      { type: 'p', text: '18 yaşından küçük öğrencilere ait bilgilerin veli veya yasal temsilci tarafından ya da onların bilgisi dahilinde paylaşılmasını rica ederiz. Velinin talebi halinde bu bilgiler derhal silinir.' },
      { type: 'h2', text: '9. Haklarınız' },
      { type: 'p', text: 'KVKK’nın 11. maddesi kapsamındaki haklarınızı ve başvuru yöntemini KVKK Aydınlatma Metni’nde bulabilirsiniz. Taleplerinizi yukarıdaki iletişim bilgileri üzerinden bize iletebilirsiniz.' },
      { type: 'h2', text: '10. Değişiklikler' },
      { type: 'p', text: 'Bu politika gerektiğinde güncellenebilir. Güncel sürüm her zaman bu sayfada, son güncelleme tarihiyle birlikte yayımlanır.' },
    ],
  },
  {
    slug: 'kvkk-aydinlatma-metni',
    title: 'KVKK Aydınlatma Metni',
    metaTitle: 'KVKK Aydınlatma Metni | Halkalı Fen Bilimleri',
    description:
      '6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında Halkalı Nazmi Arıkan Fen Bilimleri Özel Öğretim Kursu kişisel veri aydınlatma metni.',
    blocks: [
      { type: 'p', text: `6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, veri sorumlusu sıfatıyla ${site.legalName} olarak, kişisel verilerinizin işlenmesine ilişkin sizi aydınlatmak isteriz. ${controller}` },
      { type: 'h2', text: '1. Veri Sorumlusu' },
      contactBlock,
      { type: 'h2', text: '2. İşlenen Kişisel Veri Kategorileri' },
      {
        type: 'ul',
        items: [
          'Kimlik verisi: ad, soyad.',
          'İletişim verisi: telefon numarası, e-posta adresi.',
          'Eğitim verisi: öğrencinin sınıf düzeyi, okulu, hedefleri ve ilgilenilen program.',
          'Müşteri işlem verisi: talep, mesaj ve görüşme kayıtları.',
          'İşlem güvenliği verisi: IP adresi, tarayıcı bilgileri, site kullanım kayıtları.',
          'Pazarlama verisi: çerez ve reklam ölçüm verileri (açık rızanıza bağlı olarak).',
        ],
      },
      { type: 'h2', text: '3. Kişisel Verilerin İşlenme Amaçları' },
      {
        type: 'ul',
        items: [
          'Bilgi, kayıt ve ön görüşme taleplerinin alınması ve yanıtlanması,',
          'Eğitim ve öğretim faaliyetlerinin planlanması ve yürütülmesi,',
          'Veli ve öğrencilerle iletişimin sağlanması,',
          'Hizmet kalitesinin ölçülmesi ve geliştirilmesi,',
          'Bilgi güvenliği süreçlerinin yürütülmesi,',
          'Reklam ve tanıtım faaliyetlerinin yürütülmesi ve ölçülmesi,',
          'Mevzuattan kaynaklanan yükümlülüklerin yerine getirilmesi ve yetkili kuruluşlara bilgi verilmesi.',
        ],
      },
      { type: 'h2', text: '4. Hukuki Sebepler ve Toplama Yöntemi' },
      { type: 'p', text: 'Kişisel verileriniz; web sitemizdeki formlar, telefon, e-posta, WhatsApp, sosyal medya ve yüz yüze görüşmeler aracılığıyla, kısmen veya tamamen otomatik yollarla toplanır. Verileriniz KVKK’nın 5/2 maddesindeki “bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması”, “veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi” ve “ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati” hukuki sebeplerine; pazarlama ve reklam amaçlı çerezler bakımından ise 5/1 maddesi uyarınca açık rızanıza dayanılarak işlenir.' },
      { type: 'h2', text: '5. Kişisel Verilerin Aktarılması' },
      { type: 'p', text: 'Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak; bağlı bulunduğumuz ABD Eğitim Kurumları’na, hizmet aldığımız bilgi teknolojileri, barındırma, e-posta ve reklam/analiz tedarikçilerine (yurt dışında sunucusu bulunanlar dahil) ve kanunen yetkili kamu kurum ve kuruluşlarına (Milli Eğitim Bakanlığı vb.) KVKK’nın 8. ve 9. maddelerine uygun olarak aktarılabilir.' },
      { type: 'h2', text: '6. Saklama Süresi' },
      { type: 'p', text: 'Kişisel verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı süreleri boyunca saklanır; sürenin sonunda silinir, yok edilir veya anonim hale getirilir.' },
      { type: 'h2', text: '7. KVKK Madde 11 Kapsamındaki Haklarınız' },
      {
        type: 'ul',
        items: [
          'Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse buna ilişkin bilgi talep etme,',
          'İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,',
          'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,',
          'Eksik veya yanlış işlenmişse düzeltilmesini, KVKK’nın 7. maddesi çerçevesinde silinmesini veya yok edilmesini isteme ve bu işlemlerin aktarılan üçüncü kişilere bildirilmesini talep etme,',
          'Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme,',
          'Kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme.',
        ],
      },
      { type: 'h2', text: '8. Başvuru Yöntemi' },
      { type: 'p', text: `Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ’e uygun olarak; kimliğinizi tespit edici bilgilerle birlikte yazılı olarak ${site.address.full} adresine şahsen veya noter aracılığıyla iletebilir ya da ${site.email} adresine e-posta gönderebilirsiniz. Başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.` },
    ],
  },
  {
    slug: 'cerez-politikasi',
    title: 'Çerez Politikası',
    metaTitle: 'Çerez Politikası | Halkalı Fen Bilimleri',
    description:
      'Halkalı Fen Bilimleri web sitesinde kullanılan çerezler, kullanım amaçları ve çerez tercihlerinizi nasıl yönetebileceğiniz.',
    blocks: [
      { type: 'p', text: `${controller} Bu Çerez Politikası, ${site.url.replace('https://', '')} web sitesinde kullanılan çerezleri ve benzeri teknolojileri açıklar.` },
      { type: 'h2', text: '1. Çerez Nedir?' },
      { type: 'p', text: 'Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin dosyalarıdır. Sitenin düzgün çalışmasını, tercihlerinizin hatırlanmasını ve ziyaret istatistiklerinin ölçülmesini sağlar.' },
      { type: 'h2', text: '2. Kullandığımız Çerez Türleri' },
      {
        type: 'ul',
        items: [
          'Zorunlu çerezler: Sitenin temel işlevleri (dil yönlendirmesi, güvenlik) için gereklidir ve devre dışı bırakılamaz.',
          'Tercih çerezleri: Açık/koyu tema seçiminiz gibi tercihlerinizi hatırlar (tarayıcı yerel depolaması).',
          'Analitik çerezler: Ziyaretçi sayısı ve sayfa kullanımı gibi anonim istatistikleri ölçer.',
          'Reklam/pazarlama çerezleri: Google Ads dönüşüm izleme ve yeniden pazarlama amacıyla, reklamlarımızın etkinliğini ölçmek ve size ilgili reklamlar göstermek için kullanılabilir.',
        ],
      },
      { type: 'h2', text: '3. Üçüncü Taraf Çerezleri' },
      { type: 'p', text: 'Sitemizde Google LLC (Google Ads, Google Haritalar) gibi üçüncü taraf hizmetlerin çerezleri bulunabilir. Bu çerezler ilgili sağlayıcıların kendi gizlilik politikalarına tabidir: policies.google.com/privacy.' },
      { type: 'h2', text: '4. Çerezleri Nasıl Yönetebilirsiniz?' },
      { type: 'p', text: 'Tarayıcınızın ayarlarından çerezleri silebilir veya engelleyebilirsiniz (Chrome, Safari, Firefox, Edge “Ayarlar > Gizlilik” menüsü). Kişiselleştirilmiş Google reklamlarını adssettings.google.com adresinden kapatabilirsiniz. Zorunlu çerezlerin engellenmesi sitenin bazı bölümlerinin çalışmamasına yol açabilir.' },
      { type: 'h2', text: '5. İletişim' },
      contactBlock,
    ],
  },
];

export function getLegalDoc(slug: string) {
  return legalDocs.find((d) => d.slug === slug);
}

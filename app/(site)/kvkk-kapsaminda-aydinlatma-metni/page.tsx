import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import BreadcrumbListJsonLd from "@/app/components/seo/BreadcrumbListJsonLd";

export const metadata = {
  title: { absolute: "KVKK Kapsamında Aydınlatma Metni | Konsept Ofis" },
  description:
    "6698 sayılı KVKK kapsamında Konsept Ofis veri sorumlusu aydınlatma metni ve başvuru bilgileri.",
  alternates: { canonical: "/kvkk-kapsaminda-aydinlatma-metni" },
};

const linkClass = "text-[#0b7041] underline hover:no-underline";

const h2 =
  "mt-8 scroll-mt-24 text-[17px] font-semibold text-gray-900 first:mt-0 sm:mt-10";

const tableClass = "w-full border-collapse text-left text-[15px]";
const thClass = "border border-[#e5e5e5] bg-gray-50 px-3 py-2 font-semibold text-gray-900";
const tdClass = "border border-[#e5e5e5] px-3 py-2 align-top";

const ILGILI_KISILER = [
  "Sanal ofis, toplantı odası ve makam odası hizmeti alan müşterilerimiz ile müşteri şirketlerin yetkilileri ve çalışanları",
  "Hizmetlerimiz hakkında bilgi veya teklif talep eden potansiyel müşteriler",
  "Ofisimizi ziyaret eden misafirler",
  "konseptofis.com ziyaretçileri",
  "Tedarikçilerimiz ve iş ortaklarımızın yetkilileri ve çalışanları",
];

const VERI_KATEGORILERI: [string, string][] = [
  ["Kimlik", "Ad soyad, T.C. kimlik numarası, imza"],
  ["İletişim", "Telefon, e-posta, adres"],
  ["Mesleki", "Şirket unvanı, görev ve temsil yetkisi, vergi ve ticaret sicil bilgileri"],
  [
    "Müşteri işlem",
    "Sözleşme, fatura, rezervasyon kayıtları, posta ve kargo teslim kayıtları, talep ve yazışmalar",
  ],
  [
    "Finans",
    "IBAN, ödeme ve iade kayıtları (kart bilgileri ödeme kuruluşu tarafından işlenir, tarafımızca saklanmaz)",
  ],
  ["Hukuki işlem", "Tebligatlar, ihtarnameler, dava ve icra süreçlerine ilişkin bilgiler"],
  ["İşlem güvenliği", "IP adresi, site erişim kayıtları"],
  ["Görsel kayıt", "Ofis alanlarındaki kamera kayıtları"],
  [
    "Pazarlama",
    "Google reklamı üzerinden sitemize gelmeniz halinde reklam tıklama kimliği (GCLID), ziyaret edilen sayfa adresi, tarayıcı ve cihaz bilgisi ile sitemizdeki WhatsApp, telefon ve iletişim formu butonlarına yapılan tıklamalar",
  ],
];

const AMACLAR: [string, string][] = [
  [
    "Sanal ofis sözleşmesinin kurulması ve ifası; yasal adres, posta/kargo takibi, toplantı ve makam odası hizmetlerinin sunulması",
    "(c) Sözleşmenin kurulması veya ifası",
  ],
  ["Teklif ve bilgi taleplerinin yanıtlanması", "(c) Sözleşmenin kurulması"],
  ["Faturalandırma, tahsilat ve iade işlemleri", "(c) Sözleşmenin ifası; (ç) Hukuki yükümlülük"],
  [
    "Vergi Usul Kanunu, Türk Ticaret Kanunu ve ilgili mevzuattan doğan yükümlülüklerin yerine getirilmesi, vergi dairesi yoklamaları",
    "(ç) Hukuki yükümlülük",
  ],
  ["Yetkili kamu kurum ve kuruluşlarının bilgi taleplerinin karşılanması", "(ç) Hukuki yükümlülük"],
  [
    "Hak ve alacaklarımızın korunması, uyuşmazlıklarda delil olarak kullanılması",
    "(e) Bir hakkın tesisi, kullanılması veya korunması",
  ],
  ["Ofis ve site güvenliğinin sağlanması", "(f) Meşru menfaat"],
  [
    "Misafirlerin karşılanması ve ağırlanması",
    "(c) Sözleşmenin ifası; (f) Meşru menfaat",
  ],
  [
    "Reklam kampanyalarımızın etkinliğinin ölçülmesi ve reklam bütçesinin verimli kullanılması",
    "(f) Meşru menfaat",
  ],
];

const YURT_ICI_ALICILAR = [
  "Vergi daireleri, Gelir İdaresi Başkanlığı, ticaret sicili müdürlükleri, mahkemeler, icra daireleri ve diğer yetkili kamu kurum ve kuruluşları",
  "Mali müşavirimiz ve hukuk danışmanlarımız",
  "Bankalar ve ödeme kuruluşları",
  "E-fatura hizmet sağlayıcımız",
  "Kargo ve kurye şirketleri",
  "Bilişim, barındırma ve e-posta hizmeti aldığımız tedarikçiler",
];

const SAKLAMA: [string, string][] = [
  ["Sözleşme, fatura ve muhasebe kayıtları", "Sözleşme sona erdikten sonra 10 yıl (TTK m.82, TBK m.146)"],
  ["Posta, kargo ve tebligat teslim kayıtları", "Sözleşme sona erdikten sonra 10 yıl"],
  ["Sözleşmeye dönüşmeyen teklif ve bilgi talepleri", "Talepten itibaren 1 yıl"],
  [
    "Kamera kayıtları",
    "30 gün",
  ],
  [
    "Reklam ölçüm verileri",
    "Ölçüm amacının gerektirdiği süre boyunca, Google Ads hizmetinin saklama koşullarına uygun olarak",
  ],
];

const HAKLAR = [
  "Kişisel verilerinizin işlenip işlenmediğini öğrenme,",
  "İşlenmişse buna ilişkin bilgi talep etme,",
  "İşlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,",
  "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,",
  "Eksik veya yanlış işlenmiş olması halinde düzeltilmesini isteme,",
  "Kanun'un 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,",
  "Düzeltme, silme ve yok etme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme,",
  "Münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,",
  "Kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme",
];

export default function KvkkAydinlatmaMetniPage() {
  return (
    <>
      <BreadcrumbListJsonLd
        items={[
          { label: "Anasayfa", href: "/" },
          { label: "KVKK Aydınlatma Metni" },
        ]}
        pagePath="/kvkk-kapsaminda-aydinlatma-metni"
        id="ld-json-breadcrumb-kvkk-kapsaminda-aydinlatma-metni"
      />
      <main className="min-h-screen bg-[var(--background)]">
        <PageHeader
          title="KVKK Kapsamında Aydınlatma Metni"
          breadcrumbs={[
            { label: "Anasayfa", href: "/" },
            { label: "KVKK Aydınlatma Metni" },
          ]}
        />

        <section
          className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
          aria-label="KVKK kapsamında aydınlatma metni"
        >
          <div className="mx-auto max-w-3xl">
            <div className="space-y-4 text-[16px] leading-relaxed text-gray-600">
              <p className="text-[14px] italic">Son güncelleme: 02.12.2026</p>
              <p>
                Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu&apos;nun (&quot;Kanun&quot;)
                10. maddesi ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve
                Esaslar Hakkında Tebliğ uyarınca, kişisel verilerinizin nasıl işlendiği hakkında sizi
                bilgilendirmek amacıyla hazırlanmıştır.
              </p>

              <h2 className={h2}>1. Veri sorumlusu</h2>
              <p>
                Konsept Grup Ofis Hizmetleri Danışmanlık Ltd. Şti. (&quot;Konsept Ofis&quot;)
                <br />
                Adres: Mustafa Kemal Mah. Dumlupınar Blv. No:274/2 Mahall Ankara C2 Blok No:47, 06570
                Çankaya/Ankara
                <br />
                Ticaret Sicil No: 523795 · MERSİS No: 0576117676700001
                <br />
                E-posta: iletisim@konseptofis.com · Telefon: 0 (312) 911 95 57
              </p>

              <h2 className={h2}>2. Bu metnin kapsadığı kişiler</h2>
              <ul className="list-disc space-y-2 pl-5">
                {ILGILI_KISILER.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>

              <h2 className={h2}>3. İşlenen kişisel veri kategorileri</h2>
              <div className="overflow-x-auto">
                <table className={tableClass}>
                  <thead>
                    <tr>
                      <th className={thClass}>Kategori</th>
                      <th className={thClass}>Örnekler</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VERI_KATEGORILERI.map(([k, o]) => (
                      <tr key={k}>
                        <td className={tdClass}>{k}</td>
                        <td className={tdClass}>{o}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>Özel nitelikli kişisel verileriniz tarafımızca talep edilmez ve işlenmez.</p>

              <h2 className={h2}>4. İşleme amaçları ve hukuki sebepler</h2>
              <div className="overflow-x-auto">
                <table className={tableClass}>
                  <thead>
                    <tr>
                      <th className={thClass}>Amaç</th>
                      <th className={thClass}>Hukuki sebep (Kanun m.5/2)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AMACLAR.map(([a, s]) => (
                      <tr key={a}>
                        <td className={tdClass}>{a}</td>
                        <td className={tdClass}>{s}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className={h2}>5. Toplama yöntemi</h2>
              <p>
                Kişisel verileriniz; sözleşme ve eklerinin imzalanması, e-posta, telefon, WhatsApp,
                konseptofis.com üzerindeki formlar, ofisimizde yüz yüze görüşmeler ve kamera kayıtları
                aracılığıyla, otomatik, kısmen otomatik ve otomatik
                olmayan yollarla, 4. bölümde belirtilen hukuki sebeplere dayanılarak toplanmaktadır.
              </p>
              <p>
                Reklam ölçümüne ilişkin veriler, sitemizdeki Google Ads dönüşüm ölçüm etiketi
                aracılığıyla otomatik yollarla toplanır. Sitemizde reklam veya analitik amaçlı çerez
                kullanılmaz; cihazınıza bu amaçla herhangi bir bilgi kaydedilmez.
              </p>

              <h2 className={h2}>6. Yurt içine aktarım</h2>
              <p>
                Kişisel verileriniz, 4. bölümdeki amaçlarla sınırlı olarak ve Kanun&apos;un 8.
                maddesine uygun şekilde şu alıcılara aktarılabilir:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                {YURT_ICI_ALICILAR.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>

              <h2 className={h2}>7. Yurt dışına aktarım</h2>
              <p>
                Kişisel verileriniz, 4. bölümde belirtilen amaçlarla sınırlı olarak ve Kanun&apos;un 9.
                maddesine uygun şekilde yurt dışına aktarılabilecektir. Bu aktarım, Kanun&apos;un 9.
                maddesinin 6. fıkrasının (a) bendi uyarınca{" "}
                <Link href="/acik-riza-onayi/" className={linkClass}>
                  açık rızanıza
                </Link>{" "}
                dayanılarak gerçekleştirilir. Açık rızanızı dilediğiniz zaman
                iletisim@konseptofis.com adresine bildirerek geri alabilirsiniz.
              </p>
              <p>
                Reklam ölçümü kapsamındaki veriler, Google Ads hizmetinin sağlayıcıları Google Ireland
                Limited (İrlanda) ve Google LLC&apos;ye (ABD) aktarılmaktadır. Google, IP adreslerini
                toplama sırasında kısaltmaktadır. Bu aktarım, Kanun&apos;un 9. maddesinde öngörülen
                aktarım şartlarına uygun olarak gerçekleştirilmektedir.
              </p>

              <h2 className={h2}>8. Saklama süreleri</h2>
              <div className="overflow-x-auto">
                <table className={tableClass}>
                  <thead>
                    <tr>
                      <th className={thClass}>Veri</th>
                      <th className={thClass}>Süre</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SAKLAMA.map(([v, s]) => (
                      <tr key={v}>
                        <td className={tdClass}>{v}</td>
                        <td className={tdClass}>{s}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Sürelerin sona ermesiyle kişisel verileriniz silinir, yok edilir veya anonim hale
                getirilir.
              </p>

              <h2 className={h2}>9. Haklarınız</h2>
              <p>Kanun&apos;un 11. maddesi uyarınca;</p>
              <ul className="list-disc space-y-2 pl-5">
                {HAKLAR.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p>haklarına sahipsiniz.</p>

              <h2 className={h2}>10. Başvuru yöntemi</h2>
              <p>
                Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca başvurunuzu şu
                yollarla iletebilirsiniz:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  Islak imzalı dilekçeyle yukarıdaki adrese elden, iadeli taahhütlü posta veya noter
                  aracılığıyla
                </li>
                <li>
                  Güvenli elektronik imza veya mobil imza ile imzalanmış olarak
                  iletisim@konseptofis.com adresine
                </li>
                <li>
                  Daha önce tarafımıza bildirdiğiniz ve sistemimizde kayıtlı e-posta adresinizden
                  iletisim@konseptofis.com adresine
                </li>
                <li>
                  <Link href="/kvkk-basvuru-formu/" className={linkClass}>
                    KVKK Başvuru Formu
                  </Link>{" "}
                  üzerinden
                </li>
              </ul>
              <p>
                Başvurularınız talebin niteliğine göre en geç 30 gün içinde ücretsiz olarak
                sonuçlandırılır. İşlemin ayrıca bir maliyet gerektirmesi halinde Kişisel Verileri
                Koruma Kurulu&apos;nca belirlenen tarifedeki ücret alınabilir.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

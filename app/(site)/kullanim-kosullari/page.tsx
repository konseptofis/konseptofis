import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import BreadcrumbListJsonLd from "@/app/components/seo/BreadcrumbListJsonLd";

export const metadata = {
  title: { absolute: "Kullanım Koşulları | Konsept Ofis" },
  description: "Konsept Ofis web sitesi kullanım koşulları ve ilgili yasal metinler.",
  alternates: { canonical: "/kullanim-kosullari" },
};

const linkClass = "text-[#0b7041] underline hover:no-underline";

const sectionTitleClass =
  "mt-8 scroll-mt-24 text-[17px] font-semibold text-gray-900 sm:mt-10";

export default function KullanimKosullariPage() {
  return (
    <>
      <BreadcrumbListJsonLd
        items={[
          { label: "Anasayfa", href: "/" },
          { label: "Kullanım Koşulları" },
        ]}
        pagePath="/kullanim-kosullari"
        id="ld-json-breadcrumb-kullanim-kosullari"
      />
      <main className="min-h-screen bg-[var(--background)]">
        <PageHeader
          title="Kullanım Koşulları"
          breadcrumbs={[
            { label: "Anasayfa", href: "/" },
            { label: "Kullanım Koşulları" },
          ]}
        />

        <section
          className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
          aria-label="Kullanım koşulları metni"
        >
          <div className="mx-auto max-w-3xl">
            <div className="legal-doc space-y-4 text-[16px] leading-relaxed text-gray-600">
              <p className="text-[14px] italic">Son güncelleme: 30.11.2026</p>

              <h2 className={sectionTitleClass}>1. Taraflar ve kapsam</h2>
              <p>
                konseptofis.com (&quot;Site&quot;), Konsept Grup Ofis Hizmetleri Danışmanlık Ltd. Şti.
                (&quot;Konsept Ofis&quot;) tarafından işletilmektedir. Siteyi ziyaret eden veya kullanan
                herkes bu koşulları kabul etmiş sayılır. Koşulları kabul etmiyorsanız lütfen Siteyi
                kullanmayınız.
              </p>

              <h2 className={sectionTitleClass}>2. Sitenin niteliği</h2>
              <p>
                Sitedeki içerikler Konsept Ofis&apos;in hizmetleri hakkında genel bilgi vermek amacıyla
                hazırlanmıştır ve teklif niteliği taşımaz. Hizmet ilişkisi, taraflar arasında
                imzalanan sanal ofis kullanım sözleşmesiyle kurulur. Sitedeki bilgiler ile sözleşme
                arasında farklılık olması halinde sözleşme hükümleri esas alınır.
              </p>

              <h2 className={sectionTitleClass}>3. Fiyatlar ve içerik</h2>
              <p>
                Konsept Ofis, Sitedeki fiyatları ve içerikleri önceden bildirimde bulunmaksızın
                değiştirebilir. İçeriklerin güncel ve doğru olmasına özen gösterilmekle birlikte, olası
                yazım ve fiyat hatalarından Konsept Ofis sorumlu tutulamaz. Güncel fiyat, sözleşmede
                belirtilen fiyattır.
              </p>

              <h2 className={sectionTitleClass}>4. Kullanıcı yükümlülükleri</h2>
              <p>
                Kullanıcılar, Sitedeki formlar aracılığıyla gerçeğe aykırı, hukuka aykırı veya üçüncü
                kişilerin haklarını ihlal eden bilgi göndermemeyi ve Sitenin işleyişini engelleyecek
                herhangi bir faaliyette bulunmamayı kabul eder.
              </p>

              <h2 className={sectionTitleClass}>5. Fikri mülkiyet</h2>
              <p>
                Sitedeki logo, marka, metin, görsel, tasarım ve yazılım dahil tüm içeriklerin hakları
                Konsept Ofis&apos;e aittir. Bu içerikler Konsept Ofis&apos;in yazılı izni olmaksızın
                kopyalanamaz, çoğaltılamaz, dağıtılamaz veya ticari amaçla kullanılamaz.
              </p>

              <h2 className={sectionTitleClass}>6. Üçüncü taraf bağlantıları</h2>
              <p>
                Sitede yer alan üçüncü taraf sitelerine (örneğin Google Haritalar, WhatsApp, sosyal
                medya, kamu kurumlarının siteleri) verilen bağlantıların içeriğinden ve bu sitelerin
                kişisel veri uygulamalarından Konsept Ofis sorumlu değildir.
              </p>

              <h2 className={sectionTitleClass}>7. Kişisel veriler</h2>
              <p>
                Site üzerinden iletilen kişisel veriler,{" "}
                <Link href="/kvkk-kapsaminda-aydinlatma-metni/" className={linkClass}>
                  KVKK Aydınlatma Metni
                </Link>
                &apos;nde açıklandığı şekilde işlenir.
              </p>

              <h2 className={sectionTitleClass}>8. Değişiklikler</h2>
              <p>
                Konsept Ofis bu koşulları her zaman güncelleyebilir. Güncel koşullar Sitede
                yayımlandığı tarihte yürürlüğe girer.
              </p>

              <h2 className={sectionTitleClass}>9. Uygulanacak hukuk ve yetki</h2>
              <p>
                Bu koşullara Türk hukuku uygulanır. Tacirler arasındaki uyuşmazlıklarda Ankara
                Mahkemeleri ve İcra Daireleri yetkilidir.
              </p>

              <h2 className={sectionTitleClass}>10. İletişim</h2>
              <p>
                Konsept Grup Ofis Hizmetleri Danışmanlık Ltd. Şti., Mustafa Kemal Mah. Dumlupınar Blv.
                No:274/2 Mahall Ankara C2 Blok No:47, 06570 Çankaya/Ankara · iletisim@konseptofis.com ·
                0 (312) 911 95 57
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

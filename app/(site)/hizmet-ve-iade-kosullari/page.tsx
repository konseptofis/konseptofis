import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import BreadcrumbListJsonLd from "@/app/components/seo/BreadcrumbListJsonLd";

export const metadata = {
  title: { absolute: "Hizmet ve İade Koşulları | Konsept Ofis" },
  description:
    "Konsept Ofis sanal ofis, toplantı odası ve makam odası hizmetlerine ilişkin ödeme, fesih ve iade koşulları.",
  alternates: { canonical: "/hizmet-ve-iade-kosullari" },
};

const linkClass = "text-[#0b7041] underline hover:no-underline";

const sectionTitleClass =
  "mt-8 scroll-mt-24 text-[17px] font-semibold text-gray-900 sm:mt-10";

export default function HizmetVeIadeKosullariPage() {
  return (
    <>
      <BreadcrumbListJsonLd
        items={[
          { label: "Anasayfa", href: "/" },
          { label: "Hizmet ve İade Koşulları" },
        ]}
        pagePath="/hizmet-ve-iade-kosullari"
        id="ld-json-breadcrumb-hizmet-ve-iade-kosullari"
      />
      <main className="min-h-screen bg-[var(--background)]">
        <PageHeader
          title="Hizmet ve İade Koşulları"
          breadcrumbs={[
            { label: "Anasayfa", href: "/" },
            { label: "Hizmet ve İade Koşulları" },
          ]}
        />

        <section
          className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
          aria-label="Hizmet ve iade koşulları metni"
        >
          <div className="mx-auto max-w-3xl">
            <div className="legal-doc space-y-4 text-[16px] leading-relaxed text-gray-600">
              <p className="text-[14px] italic">Son güncelleme: 30.11.2026</p>

              <h2 className={sectionTitleClass}>1. Hizmetin niteliği</h2>
              <p>
                Konsept Grup Ofis Hizmetleri Danışmanlık Ltd. Şti. (&quot;Konsept Ofis&quot;)
                tarafından sunulan sanal ofis, toplantı odası ve makam odası hizmetleri; tacirlere,
                şirketlere ve serbest meslek sahiplerine ticari veya mesleki faaliyetleri için
                sunulmaktadır. Bu hizmetler tüketici işlemi niteliğinde değildir.
              </p>

              <h2 className={sectionTitleClass}>2. Sözleşme</h2>
              <p>
                Hizmet ilişkisi, taraflar arasında imzalanan 1 yıllık sanal ofis kullanım
                sözleşmesiyle kurulur. Bu sayfadaki koşullar bilgilendirme amacı taşır; sözleşmeyle
                farklılık olması halinde sözleşme hükümleri esas alınır.
              </p>

              <h2 className={sectionTitleClass}>3. Ücretler</h2>
              <p>
                Güncel ücretler{" "}
                <Link href="/fiyatlar" className={linkClass}>
                  Fiyatlar
                </Link>{" "}
                sayfasında yer alır. Sanal ofis ücreti yıllık olarak peşin tahsil edilir. Toplantı ve
                makam odası ücretleri saatliktir ve rezervasyon sırasında ödenir. Tüm ödemeler için
                Konsept Ofis tarafından fatura düzenlenir.
              </p>

              <h2 className={sectionTitleClass}>4. Ödeme yöntemleri</h2>
              <p>
                Ödemeler banka havalesi/EFT veya kredi kartı ile yapılabilir. Kart ile ödemeler,
                lisanslı ödeme kuruluşu altyapısı üzerinden 3D Secure ile alınır; kart bilgileri
                Konsept Ofis tarafından görüntülenmez ve saklanmaz.
              </p>

              <h2 className={sectionTitleClass}>5. Fesih ve ücret iadesi</h2>
              <p>
                Müşteri, sözleşmeyi dilediği zaman iletisim@konseptofis.com adresine e-posta
                göndererek feshedebilir. Fesih, bildirimin ulaştığı ayı takip eden aydan itibaren
                geçerli olur. Kullanılmayan ayların bedeli, yıllık ücretin on ikiye bölünmesiyle
                bulunan aylık bedel üzerinden hesaplanarak iade edilir. Sözleşmeye aykırılık nedeniyle
                Konsept Ofis tarafından yapılan fesihlerde sözleşmenin ilgili hükümleri uygulanır.
              </p>

              <h2 className={sectionTitleClass}>6. İade yöntemi</h2>
              <p>
                Kredi kartı ile yapılan ödemelerin iadesi ödemenin yapıldığı karta, havale/EFT ile
                yapılan ödemelerin iadesi müşterinin bildirdiği şirket hesabına yapılır. Karta yapılan
                iadelerin hesaba yansıma süresi kartı veren bankaya göre değişir.
              </p>

              <h2 className={sectionTitleClass}>7. Oda rezervasyonları</h2>
              <p>
                Toplantı ve makam odası rezervasyonları ücretin ödenmesiyle kesinleşir. Kesinleşen
                rezervasyonların müşteri tarafından iptali halinde ücret iadesi yapılmaz.
              </p>

              <h2 className={sectionTitleClass}>8. İletişim</h2>
              <p>
                Hizmet ve ödemelerle ilgili talepleriniz için: iletisim@konseptofis.com · 0 (312) 911
                95 57
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

import Link from "next/link";
import PageHeader from "@/app/components/PageHeader";
import BreadcrumbListJsonLd from "@/app/components/seo/BreadcrumbListJsonLd";

export const metadata = {
  title: { absolute: "Açık Rıza Onayı | Konsept Ofis" },
  description:
    "6698 sayılı KVKK kapsamında Konsept Ofis için kişisel verilerin yurt dışına aktarımına ilişkin açık rıza beyanı.",
  alternates: { canonical: "/acik-riza-onayi" },
};

const linkClass = "text-[#0b7041] underline hover:no-underline";

export default function AcikRizaOnayiPage() {
  return (
    <>
      <BreadcrumbListJsonLd
        items={[{ label: "Anasayfa", href: "/" }, { label: "Açık Rıza Onayı" }]}
        pagePath="/acik-riza-onayi"
        id="ld-json-breadcrumb-acik-riza-onayi"
      />
      <main className="min-h-screen bg-[var(--background)]">
        <PageHeader
          title="Açık Rıza Onayı"
          breadcrumbs={[
            { label: "Anasayfa", href: "/" },
            { label: "Açık Rıza Onayı" },
          ]}
        />

        <section
          className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
          aria-labelledby="acik-riza-heading"
        >
          <div className="mx-auto max-w-3xl">
            <h2
              id="acik-riza-heading"
              className="mb-6 text-[17px] font-semibold leading-snug text-gray-900 sm:text-[18px]"
            >
              Yurt dışına aktarım açık rıza beyanı
            </h2>

            <div className="space-y-4 text-[16px] leading-relaxed text-gray-600">
              <p>
                Konsept Grup Ofis Hizmetleri Danışmanlık Ltd. Şti. tarafından hazırlanan{" "}
                <Link href="/kvkk-kapsaminda-aydinlatma-metni/" className={linkClass}>
                  KVKK Aydınlatma Metni
                </Link>
                &apos;ni okudum. Kimlik, iletişim, müşteri işlem ve işlem güvenliği verilerimin;
                barındırma, veritabanı, e-posta, mesajlaşma ve reklam ölçümü hizmetlerinin sunulması
                amacıyla sunucuları yurt dışında bulunan hizmet sağlayıcılara aktarılmasına, bu
                ülkelerde Türkiye&apos;dekine eşdeğer bir koruma düzeyi bulunmayabileceği konusunda
                bilgilendirilmiş olarak, 6698 sayılı Kanun&apos;un 9. maddesinin 6. fıkrasının (a)
                bendi uyarınca açık rıza veriyorum.
              </p>
              <p>
                Bu rızamı dilediğim zaman iletisim@konseptofis.com adresine bildirerek geri
                alabileceğimi biliyorum.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

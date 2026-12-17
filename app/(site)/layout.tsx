import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import MobileContactBar from "@/app/components/MobileContactBar";
import ScrollToTopButton from "@/app/components/ScrollToTopButton";
import GoogleAds from "@/app/components/GoogleAds";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <div>{children}</div>
      {/* Sabit mobil iletişim çubuğu footer'ın alt satırını (KVKK vb. linkler) kapatmasın */}
      <div className="bg-white pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
        <Footer />
      </div>
      <MobileContactBar />
      <ScrollToTopButton />
      <GoogleAds />
    </>
  );
}

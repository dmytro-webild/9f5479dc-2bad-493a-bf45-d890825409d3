"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import FeatureCardTwelve from "@/components/sections/feature/FeatureCardTwelve";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import MetricCardSeven from "@/components/sections/metrics/MetricCardSeven";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Sparkles, Wrench, CheckCircle, Award, MessageCircle, Instagram, MapPin, Server, Package, Settings, Rocket, CheckSquare, AlertCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="mediumLarge"
      background="noiseDiagonalGradient"
      cardStyle="gradient-radial"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="İmza Jant"
          navItems={[
            { name: "Hizmetler", id: "services" },
            { name: "Galeri", id: "gallery" },
            { name: "SSS", id: "faq" },
            { name: "İletişim", id: "contact" },
            { name: "WhatsApp", id: "https://wa.me/905076561263" },
          ]}
          bottomLeftText="Ankara, Türkiye"
          bottomRightText="+90 507 656 12 63"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Jantlarınız İçin Profesyonel Çözümler"
          description="İvedik O.S.B. Yenimahalle Ankara'da bulunan İmza Jant olarak Türkiye'nin her yerine profesyonel jant yenileme hizmetleri sunuyoruz."
          tag="Kalite ve Güvenilirlik"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          buttons={[
            { text: "WhatsApp ile İletişim", href: "https://wa.me/905076561263" },
            { text: "Hizmetlerimizi Keşfet", href: "#services" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/mechanic-preparing-check-list_1170-1647.jpg"
          imageAlt="Profesyonel jant yenileme hizmeti"
          imagePosition="right"
          mediaAnimation="blur-reveal"
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwelve
          title="Sunduğumuz Hizmetler"
          description="Profesyonel ekipman ve deneyimli uzman kadromuzla, jantlarınıza yeni bir hayat kazandırıyoruz."
          tag="Hizmetler"
          tagIcon={Wrench}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              id: "painting",              label: "Boyama",              title: "Jant Boyama",              items: [
                "Profesyonel boya sistemleri",                "Dayanıklı ve uzun ömürlü sonuç",                "İlk günkü görünümü geri kazandırma",                "Tüm renk seçenekleri mevcut"
              ],
            },
            {
              id: "cnc",              label: "CNC",              title: "Jant CNC İşleme",              items: [
                "Diamond cut jantlar için hassas işleme",                "Profesyonel CNC makineleri kullanımı",                "Yüzey işlemesi ve cilalama",                "Mükemmel sonuç garantisi"
              ],
            },
            {
              id: "polish",              label: "Polisaj",              title: "Jant Polisaj",              items: [
                "Alüminyum jantların parlatılması",                "Ayna görünümü kazandırma",                "Profesyonel polisaj işlemi",                "Koruyucu kaplama uygulaması"
              ],
            },
            {
              id: "offset",              label: "Ofset",              title: "Jant Ofsetleme",              items: [
                "Aracın duruşunu düzenleme",                "Jant hizasını ayarlama",                "Profesyonel offset ayarları",                "Denge ve güvenlik testi"
              ],
            },
            {
              id: "repair",              label: "Tamir",              title: "Jant Tamir ve Düzeltme",              items: [
                "Eğilmiş jantların düzeltilmesi",                "Hasar görmüş jantların onarılması",                "Özel makineler ile işlem",                "Güvenli kullanıma hazır hale getirme"
              ],
            },
          ]}
        />
      </div>

      <div id="deployment" data-section="deployment">
        <FeatureCardTwelve
          title="Dağıtım ve Kurulum Rehberi"
          description="Kapsamlı dağıtım talimatları, ortam kurulumu, derleme işlemi, barındırma seçenekleri ve dağıtım sonrası doğrulama adımları."
          tag="Teknik Rehber"
          tagIcon={Rocket}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              id: "environment",              label: "Ortam Kurulumu",              title: "Geliştirme Ortamını Ayarla",              items: [
                "Node.js 18+ ve npm/yarn yükleme",                ".env dosyasını konfigüre etme",                "Bağımlılıkları yükleme: npm install",                "Geliştirme sunucusunu başlatma: npm run dev"
              ],
            },
            {
              id: "build",              label: "Derleme Süreci",              title: "Üretim Derlemesi Yapısı",              items: [
                "Optimizasyon: npm run build",                "Yapı çıktısını doğrulama",                "Yerel olarak test etme: npm run start",                "Hata kontrolleri ve performans denetimi"
              ],
            },
            {
              id: "hosting",              label: "Barındırma Seçenekleri",              title: "Barındırma Platformlarını Seç",              items: [
                "Vercel (Next.js için optimize edilmiş)",                "Netlify (CI/CD entegrasyonlu)",                "AWS, Google Cloud, Azure (ölçeklenebilir)",                "Kendi sunucusu (tam kontrol)"
              ],
            },
            {
              id: "deployment",              label: "Dağıtım Süreci",              title: "Uygulamayı Dağıt",              items: [
                "Git deposunu bağla",                "Dağıtım yapılandırmasını ayarla",                "CI/CD pipeline'ı etkinleştir",                "Otomatik dağıtımı başlat"
              ],
            },
            {
              id: "verification",              label: "Doğrulama",              title: "Dağıtım Sonrası Kontrolleri Yap",              items: [
                "Canlı URL'de işlevsellik testi",                "Performans metriklerini kontrol et",                "SSL sertifikası doğrulaması",                "Hata kaydında anomali kontrol et"
              ],
            },
            {
              id: "monitoring",              label: "İzleme",              title: "Devam Eden Süreyi İzle",              items: [
                "Uptime monitörü kurup etkinleştir",                "Hata uyarılarını ayarla",                "Performans metriklerini takip et",                "Düzenli bakım ve güncellemeler yap"
              ],
            },
          ]}
        />
      </div>

      <div id="gallery" data-section="gallery">
        <ProductCardOne
          title="Biten İşler"
          description="Müşteri memnuniyetimizin kanıtı - Tamamlanan profesyonel jant yenileme projeleri."
          tag="Başarı Hikayeleri"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="bento-grid"
          products={[
            {
              id: "1",              name: "Chrome Jant Yenileme",              price: "Tamamlandı",              imageSrc: "http://img.b2bpic.net/free-photo/gas-burner-with-flame-modern-stove-kitchen-style_169016-69263.jpg",              imageAlt: "Chrome jant yenileme örneği"
            },
            {
              id: "2",              name: "Siyah Jant Boyama",              price: "Mükemmel Sonuç",              imageSrc: "http://img.b2bpic.net/free-photo/person-working-car-wrapping_23-2149342631.jpg",              imageAlt: "Siyah jant boyama örneği"
            },
            {
              id: "3",              name: "Diamond Cut İşleme",              price: "Premium Kalite",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-young-man-checking-car-tires_23-2148332948.jpg",              imageAlt: "Diamond cut jant işleme örneği"
            },
            {
              id: "4",              name: "Alüminyum Polisaj",              price: "Parlak Görünüm",              imageSrc: "http://img.b2bpic.net/free-photo/closeup-tail-light-red-vintage-car-parked-outdoors-rain_181624-11787.jpg",              imageAlt: "Alüminyum jant polisajı örneği"
            },
            {
              id: "5",              name: "Tamir ve Düzeltme",              price: "İkinci Şans",              imageSrc: "http://img.b2bpic.net/free-photo/mechanic-fixing-car-tyre_1170-1665.jpg",              imageAlt: "Hasar görmüş jant tamir örneği"
            },
            {
              id: "6",              name: "Renkli Tasarım",              price: "Kişiselleştirilmiş",              imageSrc: "http://img.b2bpic.net/free-vector/neon-lights-fireworks-frame_1017-21124.jpg",              imageAlt: "Özel renkli jant tasarımı"
            },
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          title="Müşteri Memnuniyeti"
          description="İmza Jant, Türkiye'nin dört bir yanında binlerce müşterinin güveniyle hizmet veriyoruz."
          tag="Başarı Metrikleri"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          metrics={[
            {
              id: "1",              value: "+1000",              title: "Mutlu Müşteri",              items: ["Türkiye genelinde hizmet", "Yüksek memnuniyet oranı"],
            },
            {
              id: "2",              value: "100%",              title: "Kalite Garantisi",              items: ["Profesyonel ekipman", "Uzman teknisyenler"],
            },
            {
              id: "3",              value: "24/7",              title: "WhatsApp Destek",              items: ["Hızlı yanıt süresi", "Canlı fiyatlandırma"],
            },
            {
              id: "4",              value: "5",              title: "Profesyonel Hizmet",              items: ["Boyama, CNC, Polisaj", "Tamir ve Düzeltme"],
            },
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Sıkça Sorulan Sorular"
          sideDescription="Jant yenileme hizmetleri hakkında merak ettikleriniz."
          textPosition="left"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
          faqs={[
            {
              id: "1",              title: "Jant boyama ne kadar sürer?",              content: "Jant boyama işleminin süresi jantın boyutuna ve durumuna göre değişiklik gösterir. Genellikle 2-4 gün içinde tamamlanır. İşlem hızı için lütfen WhatsApp üzerinden iletişime geçiniz."
            },
            {
              id: "2",              title: "Türkiye'nin her yerine hizmet veriyor musunuz?",              content: "Evet! İmza Jant olarak Ankara'da bulunan ofisimizden Türkiye'nin her yerine profesyonel jant yenileme hizmetleri sunuyoruz. Kargo ile gönderim veya kişisel teslimat seçenekleri mevcuttur."
            },
            {
              id: "3",              title: "Jantımı size nasıl gösterebilirim?",              content: "En kolay yol WhatsApp üzerinden jantınızın fotoğraflarını göndermektir. +90 507 656 12 63 numarasına net ve açık fotoğraflar gönderin. Ekibimiz hemen size geri dönüş yapacaktır."
            },
            {
              id: "4",              title: "Fiyat nasıl belirlenir?",              content: "Fiyatlandırma jantın boyutu, durumu, uygulanacak hizmet türü ve renk tercihine göre belirlenir. WhatsApp üzerinden fotoğraf gönderdikten sonra, size anında fiyat tarifesi verilir."
            },
            {
              id: "5",              title: "Jant tamiri güvenli midir?",              content: "Evet, tamamen güvenlidir. Profesyonel CNC makineleriyle ve deneyimli teknisyenlerimizle yapılan tamirler 100% güvenli kullanım sağlar. Her jant, proses tamamlandıktan sonra denge ve güvenlik testlerinden geçer."
            },
            {
              id: "6",              title: "Ödeme şekilleri nelerdir?",              content: "Nakit, banka transferi, kredi kartı ve mobil ödeme yöntemi kabul edilir. WhatsApp üzerinden yapılan fiyat tarifesinde ödeme tercihleri hakkında detaylı bilgi alabilirsiniz."
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Hemen Bağlanın"
          tagIcon={MessageCircle}
          tagAnimation="slide-up"
          title="Jantınızın Fotoğrafını WhatsApp Üzerinden Gönderin"
          description="Size hızlıca fiyat verelim. Profesyonel ekibimiz her sorunuza yanıt vermeye hazır. Ankara'dan Türkiye'nin her yerine hizmet sunuyoruz."
          buttons={[
            { text: "WhatsApp ile İletişim", href: "https://wa.me/905076561263" },
            { text: "Instagram'da Bizi Takip Edin", href: "https://www.instagram.com/imzajant06" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "gradient-bars" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="İmza Jant"
          copyrightText="© 2025 İmza Jant - Profesyonel Jant Yenileme Hizmetleri"
          socialLinks={[
            {
              icon: Instagram,
              href: "https://www.instagram.com/imzajant06",              ariaLabel: "Instagram"
            },
            {
              icon: MessageCircle,
              href: "https://wa.me/905076561263",              ariaLabel: "WhatsApp"
            },
            {
              icon: MapPin,
              href: "#",              ariaLabel: "Konum"
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}

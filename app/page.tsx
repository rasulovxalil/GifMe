import ServicesSection from './Body/ServicesSection';
import Footer from './Footer/Footer';
import Header from './Header/Header';
import siteData from './data.json';


export default function Home() {
  return (
    <>
      
        <Header
          heroText={{ en: siteData.header.en, ka: siteData.header.ka }}
          phone={siteData.header.phone}
          email={siteData.header.email}
          backgroundImageUrl={siteData.header.backgroundImageUrl}
        />
        <ServicesSection />
        <Footer />
    </>
  );
}

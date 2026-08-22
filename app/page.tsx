import ServicesSection from './Body/ServicesSection';
import Footer from './Footer/Footer';
import Header from './Header/Header';
import { Box } from '@mui/material';

export default function Home() {
  return (
    <>

     <Header
      heroTitle="The Gif Me™ DFW is a Photo Booth company serving in Georgia."
      heroDescription="15+ booth experiences, from our vintage VW buses to Trading Cards, and the new Scribble Booth, built by photographers with 20 years behind the camera."
      phone="+995 000 00 00 00"
      email="info@gifme.com"
      backgroundImageUrl="https://images.squarespace-cdn.com/content/v1/5346d09ae4b09bb5c7db8d69/1398774438238-44ALMFJPKKHQS5TZXSC4/19-37-51-0155-websize.jpg?format=2500w"
    />
    <ServicesSection/>
    <Box sx={{ flex: 1 }} /> {/* empty space, pushes the footer down if content is short */}
    <Footer/>
     </>
  );
}

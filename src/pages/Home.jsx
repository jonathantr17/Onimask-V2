import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import ProductGrid from "../components/ProductGrid";
import OffersGrid from "../components/OffersGrid";
import NuestraHistoria from "../components/NuestraHistoria";
import CarouselSection from "../components/CarouselSection";

export default function Home() {
  return (
    <>
      <Hero />
      <CarouselSection />
      <ProductGrid />
      <OffersGrid />
      <NuestraHistoria />
      <WhyChooseUs />
    </>
  );
}
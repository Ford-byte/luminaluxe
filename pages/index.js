import AboutSection from "./components/blocks/AboutSection";
import Banner from "./components/blocks/Banner";
import GallerySection from "./components/blocks/GallerySection";
import HeroSection from "./components/blocks/HeroSection";
import TestemonialSection from "./components/blocks/TestemonialSection";
import BreadCrumbs from "./components/partials/BreadCrumbs";

export default function Home() {
  return (
    <div>
      <BreadCrumbs />
      <Banner />
      <HeroSection />
      <AboutSection />
      <GallerySection />
      <TestemonialSection />
    </div>
  );
}

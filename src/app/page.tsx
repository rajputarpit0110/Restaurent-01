import Hero from "@/components/Sections/Hero";
import About from "@/components/Sections/About";
import SignatureDishes from "@/components/Sections/SignatureDishes";
import MenuShowcase from "@/components/Sections/MenuShowcase";
import Gallery from "@/components/Sections/Gallery";
import ReservationFooter from "@/components/Sections/ReservationFooter";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <SignatureDishes />
      <MenuShowcase />
      <Gallery />
      <ReservationFooter />
    </>
  );
}

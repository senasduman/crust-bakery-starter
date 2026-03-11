import { Navbar } from "@/components/layout";
import {
  ContactSection,
  Footer,
  Hero,
  InstagramGrid,
  MenuSection,
  OpeningHours,
  PreOrder,
  ShopTeaser,
} from "@/components/sections";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <OpeningHours />
      <MenuSection />
      <PreOrder />
      <ShopTeaser />
      <InstagramGrid />
      <ContactSection />
      <Footer />
    </main>
  );
}

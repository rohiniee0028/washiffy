import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import FAQ from "@/components/FAQ";
import StoreLocations from "@/components/StoreLocations";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Pricing from "@/components/Pricing";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Stats />
        <FAQ />
        <StoreLocations />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Index;

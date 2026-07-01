import Providers from "@/components/Providers";
import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import StatsCounter from "@/components/StatsCounter";
import TasteSimulator from "@/components/TasteSimulator";
import KitCards from "@/components/KitCards";
import ProductDetail from "@/components/ProductDetail";
import TeaLeafCards from "@/components/TeaLeafCards";
import Reviews from "@/components/Reviews";
import TasteQuiz from "@/components/TasteQuiz";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

export default function Home() {
  return (
    <Providers>
      <LoadingScreen />
      <Header />
      <Cart />
      <main>
        <Hero />
        <BrandStory />
        <StatsCounter />
        <TasteSimulator />
        <KitCards />
        <ProductDetail />
        <TeaLeafCards />
        <Reviews />
        <TasteQuiz />
        <FAQ />
      </main>
      <Footer />
    </Providers>
  );
}

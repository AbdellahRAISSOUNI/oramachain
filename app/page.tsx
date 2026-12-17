import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ProductReveal from '../components/home/ProductReveal';
import Capabilities from '../components/home/Capabilities';
import Closing from '../components/home/Closing';

export default function Home() {
  return (
    <>
      <Header tone="dark" />
      <main>
        <HeroSection />
        <ProductReveal />
        <Capabilities />
      </main>
      <Closing />
    </>
  );
}

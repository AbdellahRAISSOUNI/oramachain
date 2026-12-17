import Header from '../components/Header';
import CorridorStory from '../components/home/CorridorStory';
import ProductReveal from '../components/home/ProductReveal';
import Closing from '../components/home/Closing';

export default function Home() {
  return (
    <>
      <Header tone="dark" />
      <main>
        <CorridorStory />
        <ProductReveal />
      </main>
      <Closing />
    </>
  );
}

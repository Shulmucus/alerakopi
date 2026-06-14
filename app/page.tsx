import { Hero } from '../components/Hero';
import { ProductGrid } from '../components/ProductGrid';
import { OriginsSection } from '../components/OriginsSection';
import { AboutSection } from '../components/AboutSection';
import { FAQSection } from '../components/FAQSection';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <ProductGrid />
      <OriginsSection />
      <AboutSection />
      <FAQSection />
    </main>
  );
}

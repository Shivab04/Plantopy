import { lazy, Suspense } from 'react';
import { HeroSection } from './sections/HeroSection';

const StorySection = lazy(() => import('./sections/StorySection').then(m => ({ default: m.StorySection })));
const ProductSection = lazy(() => import('./sections/ProductSection').then(m => ({ default: m.ProductSection })));
const ExploreSection = lazy(() => import('./sections/ExploreSection').then(m => ({ default: m.ExploreSection })));
const TastingSection = lazy(() => import('./sections/TastingSection').then(m => ({ default: m.TastingSection })));
const FooterSection = lazy(() => import('./sections/FooterSection').then(m => ({ default: m.FooterSection })));

function App() {
  return (
    <main className="relative w-full overflow-x-hidden bg-[#0D2818]">
      <HeroSection />
      <Suspense fallback={<div className="min-h-screen bg-[#0D2818]" />}>
        <StorySection />
        <ProductSection />
        <ExploreSection />
        <TastingSection />
        <FooterSection />
      </Suspense>
    </main>
  );
}

export default App;

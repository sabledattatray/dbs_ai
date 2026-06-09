import { Hero } from '../components/sections/Hero';
import { Stats } from '../components/sections/Stats';
import { Features } from '../components/sections/Features';
import { DashboardPreview } from '../components/sections/DashboardPreview';

export function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <DashboardPreview />
    </>
  );
}

import Vision from "@/components/vision";
import Hero from "@/components/Hero";
import Mypriority from '@/components/Mypriorities';
import Blog from '@/components/Blog';
import Gallery from '@/components/Gallery';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Vision />
      <Mypriority />
      <Blog />
      <Gallery />
    </main>
  );
}

import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import { useDocumentTitle } from '../lib/useDocumentTitle';

export default function Home() {
  useDocumentTitle();

  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
    </div>
  );
}

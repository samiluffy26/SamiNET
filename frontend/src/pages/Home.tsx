import { motion } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { ContentRow } from '../components/ContentRow';
import { mockContent } from '../data/mockContent';
import { Footer } from '../components/Footer';

export default function Home() {
  const featuredContent = mockContent.find(c => c.featured) || mockContent[0];
  const trendingContent = mockContent.filter(c => c.trending);
  const animeContent = mockContent.filter(c => c.type === 'anime');
  const moviesContent = mockContent.filter(c => c.type === 'movie');
  const seriesContent = mockContent.filter(c => c.type === 'series');
  const actionContent = mockContent.filter(c => c.genre.includes('Acción'));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background"
    >
      <Navbar />
      
      <HeroSection content={featuredContent} />

      <div className="relative -mt-32 z-10 space-y-8 pb-20">
        <ContentRow title="🔥 Tendencias Ahora" content={trendingContent} />
        <ContentRow title="🎬 Películas Destacadas" content={moviesContent} />
        <ContentRow title="📺 Series Populares" content={seriesContent} />
        <ContentRow title="⚔️ Acción y Aventura" content={actionContent} />
        <ContentRow title="🎌 Anime Recomendado" content={animeContent} />
      </div>

      <Footer />
    </motion.div>
  );
}

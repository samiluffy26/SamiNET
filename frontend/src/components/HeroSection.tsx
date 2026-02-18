import { motion } from 'motion/react';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Content } from '../data/mockContent';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface HeroSectionProps {
  content: Content;
}

export function HeroSection({ content }: HeroSectionProps) {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={content.backdrop}
          alt={content.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-6"
          >
            {/* Badges */}
            <div className="flex items-center gap-3">
              <Badge className="bg-red-600 hover:bg-red-700">
                {content.featured ? 'Destacado' : 'Nuevo'}
              </Badge>
              <Badge variant="secondary">
                {content.type === 'movie' ? 'Película' : content.type === 'series' ? 'Serie' : 'Anime'}
              </Badge>
              {content.trending && (
                <Badge variant="outline">
                  🔥 Tendencia
                </Badge>
              )}
            </div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl drop-shadow-2xl"
            >
              {content.title}
            </motion.h1>

            {/* Meta Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-4 text-sm"
            >
              <span className="text-green-500">{(content.rating * 20).toFixed(0)}% Match</span>
              <span>{content.year}</span>
              <span className="border border-muted px-2 py-0.5">{content.maturityRating}</span>
              {content.duration && <span>{content.duration}</span>}
              {content.episodes && <span>{content.episodes.length} Episodios</span>}
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg max-w-xl leading-relaxed"
            >
              {content.description}
            </motion.p>

            {/* Genres */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-2"
            >
              {content.genre.map((g) => (
                <Badge key={g} variant="outline">
                  {g}
                </Badge>
              ))}
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex gap-4"
            >
              <Button size="lg" className="gap-2" asChild>
                <Link to={`/watch/${content._id}`}>
                  <Play className="w-5 h-5" />
                  Reproducir
                </Link>
              </Button>
              <Button size="lg" variant="secondary" className="gap-2" asChild>
                <Link to={`/content/${content._id}`}>
                  <Info className="w-5 h-5" />
                  Más Información
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mute Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-8 right-8 p-3 rounded-full border-2 border-white/50 bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-colors"
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </motion.button>
    </div>
  );
}

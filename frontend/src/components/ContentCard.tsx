import { motion } from 'motion/react';
import { Play, Plus, Info, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Content } from '../data/mockContent';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ContentCardProps {
  content: Content;
  index?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function ContentCard({ content, index = 0, size = 'md' }: ContentCardProps) {
  const sizeClasses = {
    sm: 'w-40 h-60',
    md: 'w-48 h-72',
    lg: 'w-56 h-80',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      className={`relative group cursor-pointer rounded-lg overflow-hidden ${sizeClasses[size]} flex-shrink-0`}
    >
      <Link to={`/content/${content._id}`}>
        <img
          src={content.poster}
          alt={content.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Overlay on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
            <h3 className="line-clamp-1">{content.title}</h3>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs">{content.rating}</span>
              </div>
              <Badge variant="secondary" className="text-xs">
                {content.type === 'movie' ? 'Película' : content.type === 'series' ? 'Serie' : 'Anime'}
              </Badge>
              <span className="text-xs text-muted-foreground">{content.year}</span>
            </div>

            <div className="flex gap-2">
              <Button size="sm" className="flex-1" asChild>
                <Link to={`/watch/${content._id}`}>
                  <Play className="w-3 h-3 mr-1" />
                  Ver
                </Link>
              </Button>
              <Button size="sm" variant="secondary">
                <Plus className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="secondary">
                <Info className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Trending Badge */}
        {content.trending && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-red-600 hover:bg-red-700">
              Tendencia
            </Badge>
          </div>
        )}

        {/* Rating Badge */}
        <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/70 px-2 py-1 rounded">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs">{content.rating}</span>
        </div>
      </Link>
    </motion.div>
  );
}

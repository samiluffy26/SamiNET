import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ThumbsUp, ThumbsDown, Plus } from 'lucide-react';
import { VideoPlayer } from '../components/VideoPlayer';
import { mockContent } from '../data/mockContent';
import { Button } from '../components/ui/button';
import { ContentRow } from '../components/ContentRow';
import { toast } from 'sonner@2.0.3';

export default function Watch() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const episodeId = searchParams.get('episode');

  const content = mockContent.find(c => c._id === id);
  
  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1>Contenido no encontrado</h1>
          <Button onClick={() => navigate('/browse')} className="mt-4">
            Volver
          </Button>
        </div>
      </div>
    );
  }

  const currentEpisode = episodeId 
    ? content.episodes?.find(e => e._id === episodeId)
    : null;

  const videoSrc = currentEpisode ? currentEpisode.videoUrl : content.videoUrl;
  const videoTitle = currentEpisode 
    ? `${content.title} - T${currentEpisode.season}E${currentEpisode.episodeNumber}: ${currentEpisode.title}`
    : content.title;

  const similarContent = mockContent.filter(c => 
    c._id !== id && c.genre.some(g => content.genre.includes(g))
  ).slice(0, 6);

  const handleVideoEnd = () => {
    if (currentEpisode && content.episodes) {
      const currentIndex = content.episodes.findIndex(e => e._id === episodeId);
      const nextEpisode = content.episodes[currentIndex + 1];
      
      if (nextEpisode) {
        toast.success('Reproduciendo siguiente episodio...');
        setTimeout(() => {
          navigate(`/watch/${id}?episode=${nextEpisode._id}`);
        }, 3000);
      }
    }
  };

  const handleAddToWatchlist = () => {
    toast.success('Agregado a tu lista');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-background"
    >
      {/* Back Button */}
      <div className="absolute top-4 left-4 z-50">
        <Button
          variant="secondary"
          size="icon"
          className="rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      </div>

      {/* Video Player */}
      <VideoPlayer
        src={videoSrc}
        poster={content.backdrop}
        title={videoTitle}
        onEnded={handleVideoEnd}
      />

      {/* Content Info */}
      <div className="container mx-auto px-4 md:px-8 py-12 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <h1 className="mb-4">{content.title}</h1>
          
          {currentEpisode && (
            <div className="mb-4">
              <h2 className="text-muted-foreground">
                Temporada {currentEpisode.season}, Episodio {currentEpisode.episodeNumber}: {currentEpisode.title}
              </h2>
            </div>
          )}

          <p className="text-muted-foreground mb-6">
            {currentEpisode?.description || content.description}
          </p>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">¿Te gustó?</span>
              <Button variant="outline" size="sm">
                <ThumbsUp className="w-4 h-4 mr-2" />
                Me gusta
              </Button>
              <Button variant="outline" size="sm">
                <ThumbsDown className="w-4 h-4 mr-2" />
                No me gusta
              </Button>
            </div>
            <Button variant="outline" size="sm" onClick={handleAddToWatchlist}>
              <Plus className="w-4 h-4 mr-2" />
              Agregar a mi lista
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <span className="text-sm text-muted-foreground">Reparto:</span>
              <p>{content.cast.join(', ')}</p>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Géneros:</span>
              <p>{content.genre.join(', ')}</p>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Clasificación:</span>
              <p>{content.maturityRating}</p>
            </div>
          </div>
        </motion.div>

        {/* Episodes List */}
        {content.episodes && content.episodes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="mb-6">Episodios</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.episodes.map((episode) => (
                <div
                  key={episode._id}
                  className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-colors ${
                    episode._id === episodeId ? 'border-primary' : 'border-transparent hover:border-primary/50'
                  }`}
                  onClick={() => navigate(`/watch/${id}?episode=${episode._id}`)}
                >
                  <div className="aspect-video relative">
                    <img
                      src={episode.thumbnail}
                      alt={episode.title}
                      className="w-full h-full object-cover"
                    />
                    {episode._id === episodeId && (
                      <div className="absolute top-2 right-2 bg-primary px-2 py-1 rounded text-xs">
                        Reproduciendo
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-1 mb-1">
                      {episode.episodeNumber}. {episode.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">{episode.duration}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {episode.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Similar Content */}
        {similarContent.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <ContentRow title="Contenido Similar" content={similarContent} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

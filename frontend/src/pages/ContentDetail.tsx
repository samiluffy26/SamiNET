import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Play, Plus, Share2, Star, Calendar, Clock, Film as FilmIcon } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { mockContent, mockReviews } from '../data/mockContent';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { toast } from 'sonner@2.0.3';
import { ContentRow } from '../components/ContentRow';

export default function ContentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const content = mockContent.find(c => c._id === id);
  const reviews = mockReviews.filter(r => r.contentId === id);
  const similarContent = mockContent.filter(c => 
    c._id !== id && c.genre.some(g => content?.genre.includes(g))
  ).slice(0, 6);

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1>Contenido no encontrado</h1>
          <Button onClick={() => navigate('/browse')} className="mt-4">
            Volver a Explorar
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToWatchlist = () => {
    toast.success('Agregado a tu lista');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Enlace copiado al portapapeles');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={content.backdrop}
            alt={content.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="relative h-full flex items-end">
          <div className="container mx-auto px-4 md:px-8 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl space-y-6"
            >
              <h1>{content.title}</h1>
              
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span>{content.rating}</span>
                </div>
                <Badge variant="secondary">{content.year}</Badge>
                <Badge>{content.maturityRating}</Badge>
                {content.duration && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{content.duration}</span>
                  </div>
                )}
                {content.episodes && (
                  <div className="flex items-center gap-1">
                    <FilmIcon className="w-4 h-4" />
                    <span className="text-sm">{content.episodes.length} episodios</span>
                  </div>
                )}
              </div>

              <p className="text-lg leading-relaxed">{content.description}</p>

              <div className="flex flex-wrap gap-2">
                {content.genre.map(g => (
                  <Badge key={g} variant="outline">{g}</Badge>
                ))}
              </div>

              <div className="flex gap-3">
                <Button size="lg" asChild>
                  <Link to={`/watch/${content._id}`}>
                    <Play className="w-5 h-5 mr-2" />
                    Reproducir
                  </Link>
                </Button>
                <Button size="lg" variant="secondary" onClick={handleAddToWatchlist}>
                  <Plus className="w-5 h-5 mr-2" />
                  Mi Lista
                </Button>
                <Button size="lg" variant="outline" onClick={handleShare}>
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Details */}
      <div className="container mx-auto px-4 md:px-8 py-12 space-y-12">
        {/* Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          <div className="md:col-span-2 space-y-6">
            <div>
              <h2 className="mb-4">Información</h2>
              <dl className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm text-muted-foreground">Director</dt>
                  <dd>{content.director}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Idioma</dt>
                  <dd>{content.language}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Año</dt>
                  <dd>{content.year}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Vistas</dt>
                  <dd>{(content.views / 1000000).toFixed(1)}M</dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="mb-3">Reparto</h3>
              <div className="flex flex-wrap gap-2">
                {content.cast.map(actor => (
                  <Badge key={actor} variant="secondary">{actor}</Badge>
                ))}
              </div>
            </div>
          </div>

          <div>
            <img
              src={content.poster}
              alt={content.title}
              className="w-full rounded-lg shadow-xl"
            />
          </div>
        </motion.div>

        {/* Episodes */}
        {content.episodes && content.episodes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="mb-6">Episodios</h2>
            <div className="space-y-4">
              {content.episodes.map((episode) => (
                <div
                  key={episode._id}
                  className="flex gap-4 p-4 rounded-lg bg-card hover:bg-accent transition-colors cursor-pointer group"
                  onClick={() => navigate(`/watch/${content._id}?episode=${episode._id}`)}
                >
                  <div className="relative w-48 h-28 flex-shrink-0 rounded overflow-hidden">
                    <img
                      src={episode.thumbnail}
                      alt={episode.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-8 h-8" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="group-hover:text-primary transition-colors">
                          {episode.episodeNumber}. {episode.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{episode.duration}</p>
                      </div>
                      <Badge variant="outline">T{episode.season}E{episode.episodeNumber}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {episode.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="mb-6">Reseñas de la Comunidad</h2>
          <div className="space-y-6">
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <div key={review._id} className="p-6 rounded-lg bg-card">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={review.userAvatar} />
                      <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p>{review.userName}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString('es-ES')}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-8">
                Aún no hay reseñas. ¡Sé el primero en dejar una!
              </p>
            )}
          </div>
        </motion.div>

        {/* Similar Content */}
        {similarContent.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <ContentRow title="Contenido Similar" content={similarContent} />
          </motion.div>
        )}
      </div>
    </div>
  );
}

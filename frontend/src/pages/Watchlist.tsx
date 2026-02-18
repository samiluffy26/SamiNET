import { useState } from 'react';
import { motion } from 'motion/react';
import { Trash2, Film } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ContentCard } from '../components/ContentCard';
import { mockContent } from '../data/mockContent';
import { Button } from '../components/ui/button';
import { toast } from 'sonner@2.0.3';

export default function Watchlist() {
  // En producción, esto vendría de la API del usuario
  const [watchlist, setWatchlist] = useState(mockContent.slice(0, 4));

  const handleRemove = (id: string) => {
    setWatchlist(prev => prev.filter(item => item._id !== id));
    toast.success('Eliminado de tu lista');
  };

  const handleClearAll = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar todo de tu lista?')) {
      setWatchlist([]);
      toast.success('Lista limpiada');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-20 container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2">Mi Lista</h1>
              <p className="text-muted-foreground">
                {watchlist.length} elemento{watchlist.length !== 1 ? 's' : ''} en tu lista
              </p>
            </div>
            {watchlist.length > 0 && (
              <Button variant="destructive" onClick={handleClearAll}>
                <Trash2 className="w-4 h-4 mr-2" />
                Limpiar Todo
              </Button>
            )}
          </div>

          {/* Content Grid */}
          {watchlist.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {watchlist.map((item, index) => (
                <div key={item._id} className="relative group">
                  <ContentCard content={item} index={index} />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-20"
                    onClick={() => handleRemove(item._id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Film className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="mb-2">Tu lista está vacía</h2>
              <p className="text-muted-foreground mb-6">
                Agrega películas, series y anime para verlos más tarde
              </p>
              <Button onClick={() => window.location.href = '/browse'}>
                Explorar Contenido
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

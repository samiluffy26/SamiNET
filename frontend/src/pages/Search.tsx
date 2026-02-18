import { useState } from 'react';
import { motion } from 'motion/react';
import { Search as SearchIcon, X } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ContentCard } from '../components/ContentCard';
import { getFilteredContent } from '../data/mockContent';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

export default function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    if (searchQuery.trim()) {
      const filtered = getFilteredContent({ search: searchQuery });
      setResults(filtered);
      setHasSearched(true);
    } else {
      setResults([]);
      setHasSearched(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setHasSearched(false);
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
          {/* Search Header */}
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1>Buscar Contenido</h1>
            <p className="text-muted-foreground">
              Encuentra tus películas, series y anime favoritos
            </p>

            {/* Search Bar */}
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar por título, género, actor..."
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-12 pr-12 h-14 text-lg"
                autoFocus
              />
              {query && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                  onClick={handleClear}
                >
                  <X className="w-5 h-5" />
                </Button>
              )}
            </div>
          </div>

          {/* Results */}
          {hasSearched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="mb-6">
                <p className="text-muted-foreground">
                  {results.length} resultado{results.length !== 1 ? 's' : ''} encontrado{results.length !== 1 ? 's' : ''} para "{query}"
                </p>
              </div>

              {results.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                  {results.map((item, index) => (
                    <ContentCard key={item._id} content={item} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <SearchIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h2 className="mb-2">No se encontraron resultados</h2>
                  <p className="text-muted-foreground">
                    Intenta buscar con diferentes palabras clave
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {/* No Search Yet */}
          {!hasSearched && (
            <div className="text-center py-20">
              <SearchIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h2 className="mb-2">¿Qué te gustaría ver?</h2>
              <p className="text-muted-foreground">
                Escribe el nombre de una película, serie o anime
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

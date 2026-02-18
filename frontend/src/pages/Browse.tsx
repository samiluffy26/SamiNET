import { useState } from 'react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from '../components/Navbar';
import { ContentCard } from '../components/ContentCard';
import api from '../api';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Skeleton } from '../components/ui/skeleton';

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedType, setSelectedType] = useState(searchParams.get('type') || 'all');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  const { data, isLoading } = useQuery({
    queryKey: ['content', selectedType, selectedGenre, selectedYear],
    queryFn: async () => {
      const params: any = {};
      if (selectedType !== 'all') params.type = selectedType;
      if (selectedGenre !== 'all') params.genre = selectedGenre;
      if (selectedYear !== 'all') params.year = selectedYear;

      const response = await api.get('/content', { params });
      return response.data;
    }
  });

  const content = data?.content || [];

  const genres = ['Acción', 'Ciencia Ficción', 'Aventura', 'Drama', 'Fantasía', 'Misterio', 'Thriller'];
  const years = [2024, 2023, 2022, 2021];

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
    if (type === 'all') {
      searchParams.delete('type');
    } else {
      searchParams.set('type', type);
    }
    setSearchParams(searchParams);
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
          <div>
            <h1 className="mb-2">Explorar Contenido</h1>
            <p className="text-muted-foreground">
              Descubre películas, series y anime
            </p>
          </div>

          {/* Filters */}
          <div className="space-y-4">
            {/* Type Tabs */}
            <Tabs value={selectedType} onValueChange={handleTypeChange}>
              <TabsList className="w-full md:w-auto">
                <TabsTrigger value="all">Todo</TabsTrigger>
                <TabsTrigger value="movie">Películas</TabsTrigger>
                <TabsTrigger value="series">Series</TabsTrigger>
                <TabsTrigger value="anime">Anime</TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Genre and Year Filters */}
            <div className="flex flex-wrap gap-4">
              <Select value={selectedGenre} onValueChange={setSelectedGenre}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Género" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los géneros</SelectItem>
                  {genres.map((genre) => (
                    <SelectItem key={genre} value={genre}>
                      {genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Año" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los años</SelectItem>
                  {years.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => {
                  setSelectedGenre('all');
                  setSelectedYear('all');
                  setSelectedType('all');
                  setSearchParams({});
                }}
              >
                Limpiar Filtros
              </Button>
            </div>
          </div>

          {/* Results */}
          <div>
            <p className="text-sm text-muted-foreground mb-4">
              {content.length} resultados encontrados
            </p>

            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {[...Array(12)].map((_, i) => (
                  <Skeleton key={i} className="aspect-[2/3] rounded-lg" />
                ))}
              </div>
            ) : content.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {content.map((item: any, index: number) => (
                  <ContentCard key={item._id} content={item} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted-foreground">
                  No se encontraron resultados con los filtros seleccionados
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

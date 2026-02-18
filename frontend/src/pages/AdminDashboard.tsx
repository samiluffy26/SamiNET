import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Film, Users, TrendingUp, Eye, Edit, Trash2 } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Navbar } from '../components/Navbar';
import api from '../api';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner@2.0.3';

export default function AdminDashboard() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['admin-content'],
    queryFn: async () => {
      const response = await api.get('/admin/content'); // Ajustar si el endpoint es diferente
      return response.data;
    }
  });

  const contents = data?.content || [];

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/content/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-content'] });
      toast.success('Contenido eliminado');
    },
    onError: () => toast.error('Error al eliminar contenido')
  });

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este contenido?')) {
      deleteMutation.mutate(id);
    }
  };

  const stats = [
    { label: 'Total Contenido', value: contents.length, icon: Film, color: 'bg-blue-500' },
    { label: 'Usuarios Activos', value: '1,234', icon: Users, color: 'bg-green-500' },
    { label: 'Vistas Totales', value: '5.2M', icon: Eye, color: 'bg-purple-500' },
    { label: 'Tendencias', value: String(contents.filter((c: any) => c.trending).length), icon: TrendingUp, color: 'bg-red-500' },
  ];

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
              <h1 className="mb-2">Panel de Administración</h1>
              <p className="text-muted-foreground">
                Gestiona contenido, usuarios y configuraciones
              </p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar Contenido
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Agregar Nuevo Contenido</DialogTitle>
                </DialogHeader>
                <form className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Título</Label>
                      <Input id="title" placeholder="Nombre del contenido" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="type">Tipo</Label>
                      <Select>
                        <SelectTrigger id="type">
                          <SelectValue placeholder="Seleccionar tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="movie">Película</SelectItem>
                          <SelectItem value="series">Serie</SelectItem>
                          <SelectItem value="anime">Anime</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Descripción</Label>
                    <Textarea id="description" placeholder="Descripción del contenido" rows={4} />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="year">Año</Label>
                      <Input id="year" type="number" placeholder="2024" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="rating">Calificación</Label>
                      <Input id="rating" type="number" step="0.1" placeholder="4.5" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="genres">Géneros (separados por coma)</Label>
                    <Input id="genres" placeholder="Acción, Aventura, Drama" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="videoUrl">URL del Video (HLS)</Label>
                    <Input id="videoUrl" placeholder="https://example.com/video.m3u8" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="poster">URL del Póster</Label>
                    <Input id="poster" placeholder="https://example.com/poster.jpg" />
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button type="submit" onClick={(e) => {
                      e.preventDefault();
                      toast.success('Contenido agregado (demo)');
                      setIsAddDialogOpen(false);
                    }}>
                      Agregar
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat: any, index: number) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full ${stat.color}`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="content" className="space-y-6">
            <TabsList>
              <TabsTrigger value="content">Contenido</TabsTrigger>
              <TabsTrigger value="users">Usuarios</TabsTrigger>
              <TabsTrigger value="analytics">Analíticas</TabsTrigger>
              <TabsTrigger value="settings">Configuración</TabsTrigger>
            </TabsList>

            {/* Content Tab */}
            <TabsContent value="content">
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Título</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Año</TableHead>
                      <TableHead>Calificación</TableHead>
                      <TableHead>Vistas</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contents.map((content) => (
                      <TableRow key={content._id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img
                              src={content.poster}
                              alt={content.title}
                              className="w-12 h-16 object-cover rounded"
                            />
                            <span>{content.title}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {content.type === 'movie' ? 'Película' : content.type === 'series' ? 'Serie' : 'Anime'}
                          </Badge>
                        </TableCell>
                        <TableCell>{content.year}</TableCell>
                        <TableCell>{content.rating}</TableCell>
                        <TableCell>{(content.views / 1000000).toFixed(1)}M</TableCell>
                        <TableCell>
                          {content.trending && (
                            <Badge className="bg-red-600">Tendencia</Badge>
                          )}
                          {content.featured && (
                            <Badge className="bg-yellow-600">Destacado</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="icon" variant="outline">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="destructive"
                              onClick={() => handleDelete(content._id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card className="p-6">
                <p className="text-muted-foreground">
                  Gestión de usuarios (En desarrollo)
                </p>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics">
              <Card className="p-6">
                <p className="text-muted-foreground">
                  Analíticas y reportes (En desarrollo)
                </p>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings">
              <Card className="p-6">
                <p className="text-muted-foreground">
                  Configuración del sistema (En desarrollo)
                </p>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}

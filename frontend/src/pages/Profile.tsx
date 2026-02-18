import { motion } from 'motion/react';
import { User, Mail, Calendar, Shield, Settings, LogOut } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Card } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Badge } from '../components/ui/badge';

export default function Profile() {
  const { user, logout } = useAuth();

  if (!user) return null;

  const stats = [
    { label: 'Películas Vistas', value: '24' },
    { label: 'Series Siguiendo', value: '8' },
    { label: 'Horas de Visualización', value: '156' },
    { label: 'En Mi Lista', value: '12' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 pb-20 container mx-auto px-4 md:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Profile Header */}
          <Card className="p-8">
            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
              <Avatar className="w-32 h-32">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                  <h1>{user.name}</h1>
                  {user.role === 'admin' && (
                    <Badge variant="default" className="bg-red-600">
                      <Shield className="w-3 h-3 mr-1" />
                      Admin
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mb-4">
                  <Mail className="w-4 h-4" />
                  <span>{user.email}</span>
                </div>

                <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Miembro desde Enero 2024</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
                <Button variant="outline" onClick={logout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Cerrar Sesión
                </Button>
              </div>
            </div>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center">
                  <p className="text-3xl mb-2">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Account Settings */}
          <Card className="p-6">
            <h2 className="mb-6">Configuración de Cuenta</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3">
                <div>
                  <p>Cambiar Contraseña</p>
                  <p className="text-sm text-muted-foreground">
                    Actualiza tu contraseña regularmente
                  </p>
                </div>
                <Button variant="outline">Cambiar</Button>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between py-3">
                <div>
                  <p>Preferencias de Idioma</p>
                  <p className="text-sm text-muted-foreground">
                    Español (México)
                  </p>
                </div>
                <Button variant="outline">Cambiar</Button>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between py-3">
                <div>
                  <p>Calidad de Video</p>
                  <p className="text-sm text-muted-foreground">
                    Automática
                  </p>
                </div>
                <Button variant="outline">Ajustar</Button>
              </div>

              <Separator />
              
              <div className="flex items-center justify-between py-3">
                <div>
                  <p>Notificaciones</p>
                  <p className="text-sm text-muted-foreground">
                    Administra tus preferencias de notificaciones
                  </p>
                </div>
                <Button variant="outline">Configurar</Button>
              </div>
            </div>
          </Card>

          {/* Privacy */}
          <Card className="p-6">
            <h2 className="mb-6">Privacidad y Seguridad</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3">
                <div>
                  <p>Historial de Visualización</p>
                  <p className="text-sm text-muted-foreground">
                    Ver y administrar tu historial
                  </p>
                </div>
                <Button variant="outline">Ver</Button>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between py-3">
                <div>
                  <p>Descargar Mis Datos</p>
                  <p className="text-sm text-muted-foreground">
                    Obtén una copia de tu información
                  </p>
                </div>
                <Button variant="outline">Descargar</Button>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-destructive">Eliminar Cuenta</p>
                  <p className="text-sm text-muted-foreground">
                    Esta acción es permanente
                  </p>
                </div>
                <Button variant="destructive">Eliminar</Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

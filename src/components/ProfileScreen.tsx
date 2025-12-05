import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Avatar } from './ui/avatar';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  Settings, 
  Edit, 
  BookOpen, 
  Users, 
  Calendar, 
  Star, 
  Download, 
  Eye,
  Mail,
  GraduationCap,
  MapPin,
  LogOut,
  Save,
  X
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ProfileScreen({ user, onLogout }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState({
    nombre: user?.nombre || '',
    apellidos: user?.apellidos || '',
    email: user?.email || '',
    matricula: user?.matricula || '',
    carrera: 'Ingeniería en Sistemas Computacionales',
    semestre: '8vo',
    bio: 'Estudiante apasionado por el desarrollo backend y machine learning. Interesado en contribuir a proyectos de investigación académica.',
    ubicacion: 'Chalco, Estado de México',
    intereses: ['Backend Development', 'Machine Learning', 'Web Development', 'Investigación', 'Python', 'Node.js']
  });

  const userStats = {
    publicaciones: 3,
    conexiones: 24,
    eventosAsistidos: 8,
    proyectosColaboracion: 5
  };

  const recentActivity = [
    {
      id: 1,
      type: 'publication',
      title: 'Publicó "Backend de una plataforma web para investigaciones"',
      date: '2024-01-20',
      icon: BookOpen
    },
    {
      id: 2,
      type: 'connection',
      title: 'Se conectó con María García López',
      date: '2024-01-18',
      icon: Users
    },
    {
      id: 3,
      type: 'event',
      title: 'Se registró en "Workshop: Desarrollo Full Stack"',
      date: '2024-01-15',
      icon: Calendar
    },
    {
      id: 4,
      type: 'achievement',
      title: 'Alcanzó 100 visualizaciones en sus publicaciones',
      date: '2024-01-10',
      icon: Eye
    }
  ];

  const publications = [
    {
      id: 1,
      title: "Backend de una plataforma web destinada a almacenar y compartir investigaciones",
      coauthors: "Aremi Morales, Uriel Valderrama",
      date: "2024-01-20",
      downloads: 127,
      views: 1234,
      rating: 4.5,
      status: "Publicado"
    },
    {
      id: 2,
      title: "Sistema de autenticación segura para aplicaciones web",
      coauthors: "Uriel Valderrama",
      date: "2023-12-15",
      downloads: 89,
      views: 892,
      rating: 4.3,
      status: "Publicado"
    },
    {
      id: 3,
      title: "Análisis comparativo de frameworks de desarrollo backend",
      coauthors: "Uriel Valderrama, Carlos López",
      date: "2023-11-10",
      downloads: 156,
      views: 2103,
      rating: 4.7,
      status: "En revisión"
    }
  ];

  const handleSaveProfile = () => {
    // Aquí se enviarían los cambios al backend
    console.log('Guardando perfil:', editedUser);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedUser({
      nombre: user?.nombre || '',
      apellidos: user?.apellidos || '',
      email: user?.email || '',
      matricula: user?.matricula || '',
      carrera: 'Ingeniería en Sistemas Computacionales',
      semestre: '8vo',
      bio: 'Estudiante apasionado por el desarrollo backend y machine learning. Interesado en contribuir a proyectos de investigación académica.',
      ubicacion: 'Chalco, Estado de México',
      intereses: ['Backend Development', 'Machine Learning', 'Web Development', 'Investigación', 'Python', 'Node.js']
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl">Mi Perfil</h1>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                <Settings className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" onClick={onLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Profile header */}
          <div className="flex items-start gap-4">
            <Avatar className="w-20 h-20">
              <div className="w-full h-full bg-green-500 flex items-center justify-center text-white text-xl">
                {user?.nombre?.[0]}{user?.apellidos?.[0]}
              </div>
            </Avatar>

            <div className="flex-1 min-w-0">
              {isEditing ? (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Nombre"
                      value={editedUser.nombre}
                      onChange={(e) => setEditedUser({...editedUser, nombre: e.target.value})}
                      className="flex-1"
                    />
                    <Input
                      placeholder="Apellidos"
                      value={editedUser.apellidos}
                      onChange={(e) => setEditedUser({...editedUser, apellidos: e.target.value})}
                      className="flex-1"
                    />
                  </div>
                  <Input
                    placeholder="Carrera"
                    value={editedUser.carrera}
                    onChange={(e) => setEditedUser({...editedUser, carrera: e.target.value})}
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSaveProfile} className="bg-green-500 hover:bg-green-600 text-white">
                      <Save className="w-4 h-4 mr-1" />
                      Guardar
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                      <X className="w-4 h-4 mr-1" />
                      Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-lg">{user?.nombre} {user?.apellidos}</h2>
                    <Button size="sm" variant="ghost" onClick={() => setIsEditing(true)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-gray-600 mb-2">{editedUser.carrera} • {editedUser.semestre} semestre</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      <span>{user?.email}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GraduationCap className="w-4 h-4" />
                      <span>{user?.matricula}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="text-center">
              <div className="text-lg text-green-600">{userStats.publicaciones}</div>
              <div className="text-xs text-gray-500">Publicaciones</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-green-600">{userStats.conexiones}</div>
              <div className="text-xs text-gray-500">Conexiones</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-green-600">{userStats.eventosAsistidos}</div>
              <div className="text-xs text-gray-500">Eventos</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-green-600">{userStats.proyectosColaboracion}</div>
              <div className="text-xs text-gray-500">Proyectos</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <Tabs defaultValue="about" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="about">Acerca de</TabsTrigger>
            <TabsTrigger value="publications">Publicaciones</TabsTrigger>
            <TabsTrigger value="activity">Actividad</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-4">
            <Card className="p-4 bg-white">
              <h3 className="mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-green-500" />
                Biografía
              </h3>
              {isEditing ? (
                <Textarea
                  placeholder="Escribe algo sobre ti..."
                  value={editedUser.bio}
                  onChange={(e) => setEditedUser({...editedUser, bio: e.target.value})}
                  className="min-h-[100px]"
                />
              ) : (
                <p className="text-gray-700">{editedUser.bio}</p>
              )}
            </Card>

            <Card className="p-4 bg-white">
              <h3 className="mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-500" />
                Ubicación
              </h3>
              {isEditing ? (
                <Input
                  placeholder="Tu ubicación"
                  value={editedUser.ubicacion}
                  onChange={(e) => setEditedUser({...editedUser, ubicacion: e.target.value})}
                />
              ) : (
                <p className="text-gray-700">{editedUser.ubicacion}</p>
              )}
            </Card>

            <Card className="p-4 bg-white">
              <h3 className="mb-3 flex items-center gap-2">
                <Star className="w-5 h-5 text-green-500" />
                Áreas de Interés
              </h3>
              <div className="flex flex-wrap gap-2">
                {editedUser.intereses.map((interes, index) => (
                  <Badge key={index} variant="secondary" className="bg-green-100 text-green-700">
                    {interes}
                  </Badge>
                ))}
              </div>
              {isEditing && (
                <Input
                  placeholder="Agregar nuevos intereses (separados por comas)"
                  className="mt-3"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && e.target.value.trim()) {
                      const newInterests = e.target.value.split(',').map(i => i.trim());
                      setEditedUser({
                        ...editedUser, 
                        intereses: [...editedUser.intereses, ...newInterests]
                      });
                      e.target.value = '';
                    }
                  }}
                />
              )}
            </Card>
          </TabsContent>

          <TabsContent value="publications" className="space-y-4">
            {publications.map((pub) => (
              <Card key={pub.id} className="p-4 bg-white">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-green-600 line-clamp-2 flex-1">{pub.title}</h3>
                  <Badge 
                    variant={pub.status === 'Publicado' ? 'default' : 'secondary'}
                    className="ml-2 shrink-0"
                  >
                    {pub.status}
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm mb-2">Autores: {pub.coauthors}</p>
                <p className="text-gray-500 text-sm mb-3">
                  Publicado el {new Date(pub.date).toLocaleDateString('es-ES')}
                </p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{pub.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Download className="w-4 h-4" />
                    <span>{pub.downloads}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{pub.views}</span>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="activity" className="space-y-4">
            {recentActivity.map((activity) => (
              <Card key={activity.id} className="p-4 bg-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <activity.icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800">{activity.title}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(activity.date).toLocaleDateString('es-ES', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
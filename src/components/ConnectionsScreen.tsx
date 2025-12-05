import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Avatar } from './ui/avatar';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Search, UserPlus, MessageSquare, Users, BookOpen, GraduationCap } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ConnectionsScreen({ user }) {
  const [searchQuery, setSearchQuery] = useState('');

  const connections = [
    {
      id: 1,
      nombre: "María García",
      apellidos: "López",
      rol: "Estudiante",
      carrera: "Ingeniería en Sistemas",
      semestre: "8vo",
      intereses: ["Machine Learning", "Backend", "Investigación"],
      publicaciones: 3,
      conexiones: 12,
      avatar: null,
      isConnected: true,
      mutualConnections: 5
    },
    {
      id: 2,
      nombre: "Dr. Carlos",
      apellidos: "Mendoza",
      rol: "Profesor",
      carrera: "Ingeniería en Sistemas",
      especialidad: "Inteligencia Artificial",
      intereses: ["IA", "Deep Learning", "Visión Computacional"],
      publicaciones: 15,
      conexiones: 45,
      avatar: null,
      isConnected: false,
      mutualConnections: 2
    },
    {
      id: 3,
      nombre: "Ana",
      apellidos: "Rodríguez",
      rol: "Investigadora",
      carrera: "Ingeniería en Datos",
      especialidad: "Data Science",
      intereses: ["Data Science", "Python", "Estadística"],
      publicaciones: 8,
      conexiones: 28,
      avatar: null,
      isConnected: false,
      mutualConnections: 1
    }
  ];

  const suggestedConnections = [
    {
      id: 4,
      nombre: "Pedro",
      apellidos: "Martínez",
      rol: "Estudiante",
      carrera: "Ingeniería en Sistemas",
      semestre: "6to",
      intereses: ["Backend", "Web Development", "Node.js"],
      publicaciones: 2,
      conexiones: 8,
      avatar: null,
      compatibilidad: 85,
      razon: "Intereses similares en Backend"
    },
    {
      id: 5,
      nombre: "Lucia",
      apellidos: "Torres",
      rol: "Estudiante",
      carrera: "Ingeniería en Datos",
      semestre: "7mo",
      intereses: ["Machine Learning", "Python", "Investigación"],
      publicaciones: 4,
      conexiones: 15,
      avatar: null,
      compatibilidad: 92,
      razon: "Colaboró en proyectos similares"
    },
    {
      id: 6,
      nombre: "Jorge",
      apellidos: "Hernández",
      rol: "Profesor",
      carrera: "Ingeniería en Sistemas",
      especialidad: "Desarrollo Web",
      intereses: ["Frontend", "React", "UX/UI"],
      publicaciones: 12,
      conexiones: 35,
      avatar: null,
      compatibilidad: 78,
      razon: "Área de especialización relacionada"
    }
  ];

  const userInterests = ["Backend", "Web Development", "Machine Learning", "Investigación"];

  const filteredConnections = connections.filter(person =>
    `${person.nombre} ${person.apellidos}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    person.intereses.some(interes => interes.toLowerCase().includes(searchQuery.toLowerCase())) ||
    person.carrera.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSuggestions = suggestedConnections.filter(person =>
    `${person.nombre} ${person.apellidos}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    person.intereses.some(interes => interes.toLowerCase().includes(searchQuery.toLowerCase())) ||
    person.carrera.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleConnect = (personId) => {
    console.log('Conectando con usuario:', personId);
  };

  const handleMessage = (personId) => {
    console.log('Enviando mensaje a:', personId);
  };

  const PersonCard = ({ person, showCompatibility = false, isConnected = false }) => (
    <Card className="p-4 bg-white">
      <div className="flex gap-3">
        <Avatar className="w-12 h-12">
          <div className="w-full h-full bg-green-500 flex items-center justify-center text-white">
            {person.nombre[0]}{person.apellidos[0]}
          </div>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-green-600">{person.nombre} {person.apellidos}</h3>
            {showCompatibility && (
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                {person.compatibilidad}% compatible
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2 mb-2 text-sm text-gray-600">
            <GraduationCap className="w-4 h-4" />
            <span>{person.rol}</span>
            {person.semestre && <span>• {person.semestre} semestre</span>}
          </div>

          <p className="text-sm text-gray-600 mb-2">{person.carrera}</p>
          
          {person.especialidad && (
            <p className="text-sm text-gray-600 mb-2">Especialidad: {person.especialidad}</p>
          )}

          {showCompatibility && person.razon && (
            <p className="text-xs text-blue-600 mb-2">{person.razon}</p>
          )}

          {/* Interests */}
          <div className="flex flex-wrap gap-1 mb-3">
            {person.intereses.map((interes, index) => (
              <Badge 
                key={index} 
                variant="outline" 
                className={`text-xs ${
                  userInterests.includes(interes) ? 'bg-green-50 border-green-300 text-green-700' : ''
                }`}
              >
                {interes}
              </Badge>
            ))}
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              <span>{person.publicaciones} publicaciones</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{person.conexiones} conexiones</span>
            </div>
            {person.mutualConnections && (
              <span className="text-blue-600">{person.mutualConnections} en común</span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            {isConnected ? (
              <>
                <Button size="sm" variant="outline" onClick={() => handleMessage(person.id)}>
                  <MessageSquare className="w-4 h-4 mr-1" />
                  Mensaje
                </Button>
                <Button size="sm" variant="outline">
                  Ver perfil
                </Button>
              </>
            ) : (
              <>
                <Button 
                  size="sm" 
                  className="bg-green-500 hover:bg-green-600 text-white"
                  onClick={() => handleConnect(person.id)}
                >
                  <UserPlus className="w-4 h-4 mr-1" />
                  Conectar
                </Button>
                <Button size="sm" variant="outline">
                  Ver perfil
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <h1 className="text-xl mb-4">Conectar con Personas</h1>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar por nombre, intereses, carrera..."
            className="pl-10 bg-gray-50 border-gray-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <Tabs defaultValue="suggestions" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="suggestions">Sugerencias</TabsTrigger>
            <TabsTrigger value="connections">Mis Conexiones</TabsTrigger>
          </TabsList>

          <TabsContent value="suggestions" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2>Personas que podrían interesarte</h2>
              <span className="text-sm text-gray-500">{filteredSuggestions.length} sugerencias</span>
            </div>
            
            {filteredSuggestions.map((person) => (
              <PersonCard 
                key={person.id} 
                person={person} 
                showCompatibility={true}
                isConnected={false}
              />
            ))}

            {filteredSuggestions.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">
                  {searchQuery 
                    ? 'No se encontraron personas que coincidan con tu búsqueda.'
                    : 'No hay sugerencias disponibles en este momento.'}
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="connections" className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2>Tus Conexiones</h2>
              <span className="text-sm text-gray-500">{filteredConnections.length} conexiones</span>
            </div>

            {filteredConnections.map((person) => (
              <PersonCard 
                key={person.id} 
                person={person} 
                showCompatibility={false}
                isConnected={person.isConnected}
              />
            ))}

            {filteredConnections.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">
                  {searchQuery 
                    ? 'No se encontraron conexiones que coincidan con tu búsqueda.'
                    : 'Aún no tienes conexiones. ¡Explora las sugerencias!'}
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
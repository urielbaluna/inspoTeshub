import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, Clock, MapPin, Users, Plus, Search, Filter } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

export function EventsScreen({ user }) {
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const events = [
    {
      id: 1,
      title: "Conferencia de Inteligencia Artificial 2024",
      description: "Una conferencia dedicada a los últimos avances en IA y machine learning aplicados en la educación superior.",
      date: "2024-02-15",
      time: "09:00",
      location: "Auditorio Principal - TESECH",
      organizer: "Dr. Carlos Mendoza",
      attendees: 45,
      maxAttendees: 100,
      category: "Conferencia",
      tags: ["IA", "Machine Learning", "Educación"],
      image: "https://images.unsplash.com/photo-1751917272106-23e3de73bf2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbnRpZmljJTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc1ODc0MTA5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      registered: false
    },
    {
      id: 2,
      title: "Workshop: Desarrollo Full Stack",
      description: "Taller práctico sobre desarrollo web moderno usando React, Node.js y bases de datos NoSQL.",
      date: "2024-02-20",
      time: "14:00",
      location: "Laboratorio de Cómputo 3",
      organizer: "Ing. Ana Rodríguez",
      attendees: 12,
      maxAttendees: 25,
      category: "Workshop",
      tags: ["React", "Node.js", "Full Stack"],
      image: "https://images.unsplash.com/photo-1751917272106-23e3de73bf2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbnRpZmljJTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc1ODc0MTA5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      registered: true
    },
    {
      id: 3,
      title: "Simposio de Investigación Estudiantil",
      description: "Evento anual donde estudiantes presentan sus proyectos de investigación y tesis.",
      date: "2024-03-05",
      time: "10:00",
      location: "Centro de Convenciones",
      organizer: "Coordinación de Investigación",
      attendees: 89,
      maxAttendees: 200,
      category: "Simposio",
      tags: ["Investigación", "Tesis", "Presentaciones"],
      image: "https://images.unsplash.com/photo-1751917272106-23e3de73bf2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbnRpZmljJTIwY29uZmVyZW5jZSUyMGV2ZW50fGVufDF8fHx8MTc1ODc0MTA5MHww&ixlib=rb-4.1.0&q=80&w=1080",
      registered: false
    }
  ];

  const categories = ['all', 'Conferencia', 'Workshop', 'Simposio', 'Seminario'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    maxAttendees: '',
    category: 'Conferencia',
    tags: ''
  });

  const handleCreateEvent = (e) => {
    e.preventDefault();
    // Aquí se enviaría el evento al backend
    console.log('Crear evento:', newEvent);
    setShowCreateEvent(false);
    setNewEvent({
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      maxAttendees: '',
      category: 'Conferencia',
      tags: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl">Eventos Académicos</h1>
          <Dialog open={showCreateEvent} onOpenChange={setShowCreateEvent}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                <Plus className="w-4 h-4 mr-1" />
                Crear
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md mx-4">
              <DialogHeader>
                <DialogTitle>Crear Nuevo Evento</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateEvent} className="space-y-4 mt-4">
                <Input
                  placeholder="Título del evento"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  required
                />
                <Textarea
                  placeholder="Descripción del evento"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  required
                />
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                    required
                  />
                  <Input
                    type="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                    required
                  />
                </div>
                <Input
                  placeholder="Ubicación"
                  value={newEvent.location}
                  onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                  required
                />
                <Input
                  type="number"
                  placeholder="Capacidad máxima"
                  value={newEvent.maxAttendees}
                  onChange={(e) => setNewEvent({...newEvent, maxAttendees: e.target.value})}
                  required
                />
                <select
                  className="w-full p-2 border border-gray-300 rounded-md"
                  value={newEvent.category}
                  onChange={(e) => setNewEvent({...newEvent, category: e.target.value})}
                >
                  {categories.filter(cat => cat !== 'all').map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                <Input
                  placeholder="Etiquetas (separadas por comas)"
                  value={newEvent.tags}
                  onChange={(e) => setNewEvent({...newEvent, tags: e.target.value})}
                />
                <Button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white">
                  Crear Evento
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar eventos..."
              className="pl-10 bg-gray-50 border-gray-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? "default" : "outline"}
                className={`whitespace-nowrap ${
                  selectedCategory === category 
                    ? "bg-green-500 hover:bg-green-600 text-white" 
                    : ""
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? 'Todos' : category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Events list */}
      <div className="p-4 space-y-4">
        {filteredEvents.map((event) => (
          <Card key={event.id} className="p-4 bg-white">
            <div className="flex gap-3">
              <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden shrink-0">
                <ImageWithFallback
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-green-600 line-clamp-2">{event.title}</h3>
                  <Badge variant="secondary" className="ml-2 shrink-0">
                    {event.category}
                  </Badge>
                </div>

                <p className="text-gray-700 text-sm mb-3 line-clamp-2">{event.description}</p>

                {/* Event details */}
                <div className="space-y-1 mb-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(event.date).toLocaleDateString('es-ES', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{event.attendees}/{event.maxAttendees} asistentes</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {event.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Action button */}
                <Button 
                  size="sm" 
                  className={`${
                    event.registered 
                      ? "bg-gray-500 hover:bg-gray-600" 
                      : "bg-green-500 hover:bg-green-600"
                  } text-white`}
                  disabled={event.attendees >= event.maxAttendees && !event.registered}
                >
                  {event.registered ? 'Registrado' : 
                   event.attendees >= event.maxAttendees ? 'Lleno' : 'Registrarse'}
                </Button>
              </div>
            </div>
          </Card>
        ))}

        {filteredEvents.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">
              {searchQuery || selectedCategory !== 'all' 
                ? 'No se encontraron eventos que coincidan con los filtros.'
                : 'No hay eventos disponibles en este momento.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
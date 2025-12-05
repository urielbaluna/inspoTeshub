import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Avatar } from './ui/avatar';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Search, Bell, Plus, FileText, Star, Download, Eye, MessageSquare } from 'lucide-react';
import { Input } from './ui/input';

export function FeedScreen({ user }) {
  const [searchQuery, setSearchQuery] = useState('');

  const researchPapers = [
    {
      id: 1,
      title: "Backend de una plataforma web destinada a almacenar y compartir investigaciones",
      author: "Aremi Morales, Uriel Valderrama",
      description: "Backend de una plataforma web destinada a almacenar y compartir investigaciones y proyectos académicos del Tecnológico de Estudios Superiores de Chalco, promoviendo la difusión del conocimiento de manera segura y accesible, así como proporcionar retroalimentación sobre su contenido.",
      tags: ["Backend", "Web Development", "Academic Platform"],
      rating: 4.5,
      downloads: 127,
      views: 1234,
      comments: 8,
      type: "PDF",
      image: "https://images.unsplash.com/photo-1628074958474-bdc62cb00284?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwcmVzZWFyY2glMjBkb2N1bWVudHN8ZW58MXx8fHwxNzU4NzQxMDkwfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 2,
      title: "Sistema de Gestión de Inventario con IoT",
      author: "María García, Carlos López",
      description: "Implementación de un sistema automatizado de gestión de inventario utilizando tecnologías IoT para mejorar la eficiencia en almacenes.",
      tags: ["IoT", "Inventory Management", "Automation"],
      rating: 4.8,
      downloads: 89,
      views: 892,
      comments: 12,
      type: "PDF",
      image: "https://images.unsplash.com/photo-1628074958474-bdc62cb00284?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwcmVzZWFyY2glMjBkb2N1bWVudHN8ZW58MXx8fHwxNzU4NzQxMDkwfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 3,
      title: "Análisis de Algoritmos de Machine Learning para Predicción Académica",
      author: "Ana Rodríguez, Pedro Martínez",
      description: "Estudio comparativo de diferentes algoritmos de aprendizaje automático aplicados a la predicción del rendimiento académico estudiantil.",
      tags: ["Machine Learning", "Academic Analytics", "Data Science"],
      rating: 4.3,
      downloads: 156,
      views: 2103,
      comments: 15,
      type: "PDF",
      image: "https://images.unsplash.com/photo-1628074958474-bdc62cb00284?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwcmVzZWFyY2glMjBkb2N1bWVudHN8ZW58MXx8fHwxNzU4NzQxMDkwfDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const filteredPapers = researchPapers.filter(paper =>
    paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    paper.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    paper.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <span className="text-gray-800 text-xl">tes</span>
            <span className="bg-green-500 text-white px-2 py-1 rounded text-xl">hub</span>
          </div>
          <div className="flex items-center gap-3">
            <Bell className="w-6 h-6 text-gray-600" />
            <Avatar className="w-8 h-8">
              <div className="w-full h-full bg-green-500 flex items-center justify-center text-white text-sm">
                {user?.nombre?.[0]}{user?.apellidos?.[0]}
              </div>
            </Avatar>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar investigaciones, autores, temas..."
            className="pl-10 bg-gray-50 border-gray-200"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Quick actions */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white whitespace-nowrap">
            <Plus className="w-4 h-4 mr-1" />
            Publicar
          </Button>
          <Button size="sm" variant="outline" className="whitespace-nowrap">
            Mis documentos
          </Button>
          <Button size="sm" variant="outline" className="whitespace-nowrap">
            Favoritos
          </Button>
          <Button size="sm" variant="outline" className="whitespace-nowrap">
            Recientes
          </Button>
        </div>

        {/* Research papers */}
        <div className="space-y-4">
          {filteredPapers.map((paper) => (
            <Card key={paper.id} className="p-4 bg-white">
              <div className="flex gap-3">
                <div className="w-16 h-20 bg-gray-200 rounded-lg flex items-center justify-center shrink-0">
                  <FileText className="w-8 h-8 text-gray-500" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-green-600 mb-1 line-clamp-2">{paper.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{paper.author}</p>
                  <p className="text-gray-700 text-sm mb-3 line-clamp-3">{paper.description}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {paper.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{paper.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="w-4 h-4" />
                      <span>{paper.downloads}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{paper.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      <span>{paper.comments}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                      Ver
                    </Button>
                    <Button size="sm" variant="outline">
                      Descargar
                    </Button>
                    <Button size="sm" variant="outline">
                      Guardar
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Load more */}
        {filteredPapers.length > 0 && (
          <div className="text-center py-4">
            <Button variant="outline">Cargar más investigaciones</Button>
          </div>
        )}

        {filteredPapers.length === 0 && searchQuery && (
          <div className="text-center py-8">
            <p className="text-gray-500">No se encontraron investigaciones que coincidan con tu búsqueda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
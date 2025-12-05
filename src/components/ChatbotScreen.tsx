import React, { useState, useRef, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar } from './ui/avatar';
import { Badge } from './ui/badge';
import { Send, Bot, User, BookOpen, Calendar, Users, Lightbulb, Mic } from 'lucide-react';

export function ChatbotScreen({ user }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: `¡Hola ${user?.nombre}! Soy tu asistente académico de TesHub. Puedo ayudarte con:

• 📚 Buscar investigaciones y documentos
• 📅 Información sobre eventos académicos  
• 👥 Conectar con personas afines
• 💡 Sugerencias para tus proyectos
• 📖 Recomendaciones de recursos

¿En qué puedo ayudarte hoy?`,
      timestamp: new Date()
    }
  ]);
  
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickActions = [
    { icon: BookOpen, text: "Buscar investigaciones", query: "¿Puedes ayudarme a buscar investigaciones sobre machine learning?" },
    { icon: Calendar, text: "Eventos próximos", query: "¿Qué eventos académicos hay próximamente?" },
    { icon: Users, text: "Conectar personas", query: "¿Con quién me recomiendas conectar según mis intereses?" },
    { icon: Lightbulb, text: "Ideas para proyectos", query: "¿Tienes ideas para proyectos de investigación en mi área?" }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateBotResponse = (userMessage) => {
    setIsTyping(true);
    
    setTimeout(() => {
      let botResponse = "";
      const lowerMessage = userMessage.toLowerCase();

      if (lowerMessage.includes("investigacion") || lowerMessage.includes("documento") || lowerMessage.includes("paper")) {
        botResponse = `📚 Encontré algunas investigaciones relacionadas con tu consulta:

1. **"Backend de una plataforma web para investigaciones"** - Aremi Morales, Uriel Valderrama
   ⭐ 4.5 estrellas | 127 descargas

2. **"Sistema de Gestión de Inventario con IoT"** - María García, Carlos López  
   ⭐ 4.8 estrellas | 89 descargas

¿Te gustaría que te muestre más detalles sobre alguna de estas investigaciones?`;
      } else if (lowerMessage.includes("evento") || lowerMessage.includes("conferencia") || lowerMessage.includes("workshop")) {
        botResponse = `📅 Aquí tienes los próximos eventos académicos:

**Esta semana:**
• **Conferencia de IA 2024** - 15 Feb, 9:00 AM
  📍 Auditorio Principal - 45/100 registrados

• **Workshop Full Stack** - 20 Feb, 2:00 PM  
  📍 Lab de Cómputo 3 - 12/25 registrados

¿Te interesa registrarte en alguno?`;
      } else if (lowerMessage.includes("conectar") || lowerMessage.includes("persona") || lowerMessage.includes("gente")) {
        botResponse = `👥 Basándome en tus intereses en Backend, Web Development y Machine Learning, te recomiendo conectar con:

**Lucia Torres** - 92% compatible
• Estudiante de 7mo semestre  
• Intereses: ML, Python, Investigación
• Razón: Colaboró en proyectos similares

**Pedro Martínez** - 85% compatible
• Estudiante de 6to semestre
• Intereses: Backend, Web Dev, Node.js
• Razón: Intereses similares en Backend

¿Te gustaría que te ayude a conectar con alguno de ellos?`;
      } else if (lowerMessage.includes("proyecto") || lowerMessage.includes("idea") || lowerMessage.includes("investigacion")) {
        botResponse = `💡 Aquí tienes algunas ideas para proyectos basadas en tu perfil:

**Para Backend/Web Development:**
• Sistema de gestión académica con microservicios
• API para análisis de datos educativos
• Plataforma de colaboración estudiantil

**Para Machine Learning:**
• Predicción del rendimiento académico
• Sistema de recomendación de recursos educativos  
• Análisis de sentimientos en foros estudiantiles

¿Te interesa profundizar en alguna de estas ideas?`;
      } else if (lowerMessage.includes("ayuda") || lowerMessage.includes("hola") || lowerMessage.includes("que puedes hacer")) {
        botResponse = `¡Hola! Puedo ayudarte con muchas cosas:

🔍 **Búsquedas inteligentes** - Encuentra investigaciones, documentos y recursos
📊 **Análisis de contenido** - Resúmenes y comparaciones de papers
🎯 **Recomendaciones personalizadas** - Basadas en tus intereses y actividad
📅 **Gestión de eventos** - Información y recordatorios
👥 **Networking académico** - Sugerencias de conexiones
💬 **Asistencia en proyectos** - Ideas y orientación

¿Hay algo específico en lo que pueda ayudarte?`;
      } else {
        botResponse = `Entiendo tu consulta sobre "${userMessage}". 

Como asistente académico, puedo ayudarte mejor si me proporcionas más contexto. ¿Te interesa información sobre:

• 📚 Investigaciones y documentos académicos
• 📅 Eventos y conferencias  
• 👥 Conexiones con otros estudiantes/investigadores
• 💡 Ideas para proyectos de investigación

¿Podrías ser más específico sobre lo que necesitas?`;
      }

      setMessages(prev => [...prev, {
        id: Date.now(),
        type: 'bot',
        content: botResponse,
        timestamp: new Date()
      }]);
      
      setIsTyping(false);
    }, 1500);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    simulateBotResponse(inputMessage);
    setInputMessage('');
  };

  const handleQuickAction = (query) => {
    const newMessage = {
      id: Date.now(),
      type: 'user',
      content: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    simulateBotResponse(query);
  };

  const formatTimestamp = (date) => {
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center gap-3">
        <Avatar className="w-10 h-10">
          <div className="w-full h-full bg-green-500 flex items-center justify-center text-white">
            <Bot className="w-6 h-6" />
          </div>
        </Avatar>
        <div>
          <h1 className="text-lg">Asistente TesHub</h1>
          <p className="text-sm text-gray-500">Siempre disponible para ayudarte</p>
        </div>
        <Badge variant="secondary" className="ml-auto bg-green-100 text-green-700">
          En línea
        </Badge>
      </div>

      {/* Quick actions */}
      <div className="p-4 bg-white border-b">
        <p className="text-sm text-gray-600 mb-3">Acciones rápidas:</p>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              className="h-auto p-3 text-left justify-start"
              onClick={() => handleQuickAction(action.query)}
            >
              <action.icon className="w-4 h-4 mr-2 text-green-500" />
              <span className="text-xs">{action.text}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <Avatar className="w-8 h-8 shrink-0">
              <div className={`w-full h-full flex items-center justify-center text-white ${
                message.type === 'user' ? 'bg-blue-500' : 'bg-green-500'
              }`}>
                {message.type === 'user' ? 
                  <User className="w-5 h-5" /> : 
                  <Bot className="w-5 h-5" />
                }
              </div>
            </Avatar>
            
            <div className={`flex-1 max-w-[80%] ${message.type === 'user' ? 'text-right' : ''}`}>
              <Card className={`p-3 ${
                message.type === 'user' 
                  ? 'bg-blue-500 text-white ml-auto' 
                  : 'bg-white'
              }`}>
                <div className="whitespace-pre-wrap text-sm">
                  {message.content}
                </div>
              </Card>
              <p className="text-xs text-gray-500 mt-1">
                {formatTimestamp(message.timestamp)}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <Avatar className="w-8 h-8">
              <div className="w-full h-full bg-green-500 flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
            </Avatar>
            <Card className="p-3 bg-white">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </Card>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t p-4">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            type="text"
            placeholder="Escribe tu pregunta..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            className="flex-1"
            disabled={isTyping}
          />
          <Button 
            type="button" 
            size="icon" 
            variant="outline"
            className="shrink-0"
          >
            <Mic className="w-4 h-4" />
          </Button>
          <Button 
            type="submit" 
            size="icon" 
            className="bg-green-500 hover:bg-green-600 text-white shrink-0"
            disabled={isTyping || !inputMessage.trim()}
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
        <p className="text-xs text-gray-500 mt-2 text-center">
          El asistente puede cometer errores. Verifica la información importante.
        </p>
      </div>
    </div>
  );
}
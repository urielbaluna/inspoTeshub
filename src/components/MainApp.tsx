import React, { useState } from 'react';
import { FeedScreen } from './FeedScreen';
import { EventsScreen } from './EventsScreen';
import { ConnectionsScreen } from './ConnectionsScreen';
import { ChatbotScreen } from './ChatbotScreen';
import { ProfileScreen } from './ProfileScreen';
import { Home, Calendar, Users, MessageSquare, User } from 'lucide-react';

export function MainApp({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('feed');

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'feed':
        return <FeedScreen user={user} />;
      case 'events':
        return <EventsScreen user={user} />;
      case 'connections':
        return <ConnectionsScreen user={user} />;
      case 'chatbot':
        return <ChatbotScreen user={user} />;
      case 'profile':
        return <ProfileScreen user={user} onLogout={onLogout} />;
      default:
        return <FeedScreen user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-16">
      {/* Main content */}
      <div className="flex-1">
        {renderActiveScreen()}
      </div>

      {/* Bottom navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center">
          <button
            onClick={() => setActiveTab('feed')}
            className={`flex flex-col items-center p-2 ${
              activeTab === 'feed' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <Home size={24} />
            <span className="text-xs mt-1">Inicio</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`flex flex-col items-center p-2 ${
              activeTab === 'events' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <Calendar size={24} />
            <span className="text-xs mt-1">Eventos</span>
          </button>

          <button
            onClick={() => setActiveTab('connections')}
            className={`flex flex-col items-center p-2 ${
              activeTab === 'connections' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <Users size={24} />
            <span className="text-xs mt-1">Conectar</span>
          </button>

          <button
            onClick={() => setActiveTab('chatbot')}
            className={`flex flex-col items-center p-2 ${
              activeTab === 'chatbot' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <MessageSquare size={24} />
            <span className="text-xs mt-1">Asistente</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center p-2 ${
              activeTab === 'profile' ? 'text-green-500' : 'text-gray-400'
            }`}
          >
            <User size={24} />
            <span className="text-xs mt-1">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
}
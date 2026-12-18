import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import InboxList from '../components/InboxList';
import ChatWindow from '../components/ChatWindow';
import CrmCard from '../components/CrmCard';
import api from '../services/api';

export default function DashboardPage() {
  const [conversations, setConversations] = useState([]);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchConversations() {
      try {
        const response = await api.get('/api/conversations');
        setConversations(response.data);
        if (response.data.length > 0) {
          setSelectedChatId(response.data[0].id);
        }
      } catch (err) {
        console.error('Failed to load conversations:', err);
        setError('Failed to load conversations');
      } finally {
        setLoading(false);
      }
    }

    fetchConversations();
  }, []);

  const selectedChat = conversations.find(c => c.id === selectedChatId);

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-red-50">
        <div className="text-center">
          <p className="text-red-600 font-medium">{error}</p>
          <p className="text-sm text-red-500 mt-2">Make sure your backend server is running on http://localhost:3001</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Left: Inbox List */}
      <InboxList
        conversations={conversations}
        selectedChatId={selectedChatId}
        onSelectChat={setSelectedChatId}
        loading={loading}
      />

      {/* Center: Chat Window */}
      <ChatWindow
        chatId={selectedChatId}
        loading={loading}
      />

      {/* Right: CRM Card */}
      <CrmCard
        chat={selectedChat}
        onUpdateChat={(updatedChat) => {
          setConversations(conversations.map(c =>
            c.id === updatedChat.id ? updatedChat : c
          ));
        }}
      />
    </div>
  );
}

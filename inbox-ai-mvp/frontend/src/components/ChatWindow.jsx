import { useState, useEffect } from 'react';
import api from '../services/api';

export default function ChatWindow({ chatId, loading }) {
  const [chat, setChat] = useState(null);
  const [chatLoading, setChatLoading] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!chatId) return;

    async function fetchChat() {
      setChatLoading(true);
      try {
        const response = await api.get(`/api/conversations/${chatId}`);
        setChat(response.data);
      } catch (err) {
        console.error('Failed to load chat:', err);
      } finally {
        setChatLoading(false);
      }
    }

    fetchChat();
  }, [chatId]);

  const handleSendMessage = async () => {
    if (!messageText.trim() || !chatId) return;

    setSending(true);
    try {
      const response = await api.post(`/api/conversations/${chatId}/messages`, {
        text: messageText,
        type: 'outgoing'
      });

      setMessageText('');
      setChat({
        ...chat,
        messages: [...(chat.messages || []), response.data]
      });
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (loading || !chatId) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50">
        <p className="text-slate-400 text-sm">Select a conversation to start</p>
      </div>
    );
  }

  if (chatLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50">
        <p className="text-slate-400 text-sm">Loading messages...</p>
      </div>
    );
  }

  if (!chat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50">
        <p className="text-slate-400 text-sm">Failed to load conversation</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
      {/* Chat Header */}
      <div className="px-6 py-4 border-b border-slate-200 bg-white shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900 text-sm">{chat.name}</h2>
            <p className="text-xs text-slate-500 mt-1">
              {chat.phone} · {chat.city}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold text-slate-900">{chat.dealValue}</p>
            <p className="text-xs text-slate-500">Deal Value</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50" style={{ backgroundImage: 'radial-gradient(#cbd5e1 0.85px, transparent 0.85px)', backgroundSize: '18px 18px' }}>
        {!chat.messages || chat.messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-slate-400 text-sm">
            <p>No messages yet</p>
          </div>
        ) : (
          chat.messages.map(m => {
            const isOutgoing = m.sender === 'agent' || m.sender === 'ai';
            const isSent = m.status === 'read' || m.status === 'sent';

            return (
              <div key={m.id} className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-xs px-3.5 py-2.5 rounded-2xl text-xs shadow-xs ${
                  m.sender === 'agent'
                    ? 'bg-emerald-600 text-white rounded-br-sm'
                    : m.sender === 'ai'
                      ? 'bg-indigo-600 text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                }`}>
                  {m.sender === 'ai' && (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-indigo-200 mb-1">
                      <span>✨ AI Agent</span>
                    </div>
                  )}
                  <p className="leading-relaxed whitespace-pre-line break-words">{m.text}</p>
                  <div className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                    isOutgoing ? 'text-white/75' : 'text-slate-400'
                  }`}>
                    <span>{m.time}</span>
                    {isOutgoing && isSent && <span>✓</span>}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Message Composer */}
      <div className="p-3 bg-white border-t border-slate-200 shrink-0">
        <div className="flex items-center gap-2">
          <textarea
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message... (Shift+Enter for new line)"
            disabled={sending}
            className="flex-1 resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
            rows="2"
          />
          <button
            onClick={handleSendMessage}
            disabled={sending || !messageText.trim()}
            className="px-4 py-2.5 rounded-xl font-semibold text-xs text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {sending ? '...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
}

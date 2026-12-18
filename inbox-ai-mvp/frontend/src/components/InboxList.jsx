import { useState } from 'react';

export default function InboxList({ conversations, selectedChatId, onSelectChat, loading }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = conversations.filter(c => {
    if (filter === 'unread' && !c.unread) return false;
    if (filter === 'resolved' && c.status !== 'resolved') return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="w-80 border-r border-slate-200 bg-white flex flex-col overflow-hidden">
      {/* Header & Search */}
      <div className="p-4 border-b border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="font-bold text-slate-900 text-sm">Team Inbox</h1>
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-slate-100 text-slate-600">
            {filtered.length}
          </span>
        </div>

        <div className="relative">
          <svg className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {['all', 'unread', 'resolved'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition ${
                filter === f
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
        {loading ? (
          <div className="p-8 text-center text-xs text-slate-400">Loading conversations...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">No conversations found</div>
        ) : (
          filtered.map(c => {
            const isSelected = c.id === selectedChatId;
            const lastMsg = c.messages?.[c.messages.length - 1];
            return (
              <button
                key={c.id}
                onClick={() => onSelectChat(c.id)}
                className={`w-full text-left p-3 flex items-start gap-2.5 transition ${
                  isSelected ? 'bg-emerald-50/80 border-l-3 border-emerald-600' : 'hover:bg-slate-50'
                }`}
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0">
                  {c.name.substring(0, 2).toUpperCase()}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-xs font-semibold text-slate-900 truncate">{c.name}</p>
                    <span className="text-[10px] text-slate-400 shrink-0">
                      {lastMsg?.time || 'No messages'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {lastMsg?.text || 'Start a conversation'}
                  </p>
                  <div className="flex items-center justify-between mt-1.5 gap-1">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      c.stage === 'Won' ? 'bg-emerald-100 text-emerald-700'
                      : c.stage === 'Demo' ? 'bg-indigo-100 text-indigo-700'
                      : c.stage === 'Qualified' ? 'bg-amber-100 text-amber-700'
                      : 'bg-slate-100 text-slate-600'
                    }`}>
                      {c.stage || 'New'}
                    </span>
                    {c.unread > 0 && (
                      <span className="w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

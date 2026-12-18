import { useState } from 'react';
import api from '../services/api';

export default function CrmCard({ chat, onUpdateChat }) {
  const [updating, setUpdating] = useState(false);

  if (!chat) {
    return (
      <div className="w-96 border-l border-slate-200 bg-white flex items-center justify-center">
        <p className="text-slate-400 text-sm">No chat selected</p>
      </div>
    );
  }

  const handleStageChange = async (newStage) => {
    setUpdating(true);
    try {
      const response = await api.patch(`/conversations/${chat.id}`, { stage: newStage });
      onUpdateChat(response.data);
    } catch (err) {
      console.error('Failed to update stage:', err);
    } finally {
      setUpdating(false);
    }
  };

  const handleAssigneeChange = async (agentId) => {
    setUpdating(true);
    try {
      const response = await api.patch(`/conversations/${chat.id}`, { assignedAgent: agentId });
      onUpdateChat(response.data);
    } catch (err) {
      console.error('Failed to update assignee:', err);
    } finally {
      setUpdating(false);
    }
  };

  const stages = ['New', 'Qualified', 'Demo', 'Won', 'Lost'];
  const agents = [
    { id: 'unassigned', name: 'Unassigned' },
    { id: 'agent1', name: 'Alice' },
    { id: 'agent2', name: 'Bob' },
    { id: 'agent3', name: 'Charlie' },
  ];

  return (
    <div className="w-96 border-l border-slate-200 bg-white flex flex-col overflow-hidden h-full">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-gradient-to-r from-emerald-50 to-transparent">
        <h3 className="font-bold text-slate-900 text-sm">Contact Info</h3>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Name & Phone */}
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Name</p>
          <p className="text-sm font-bold text-slate-900 mt-1">{chat.name}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase">Phone</p>
          <p className="text-sm text-slate-700 mt-1 font-mono">{chat.phone}</p>
        </div>

        {/* City & Deal Value */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">City</p>
            <p className="text-sm text-slate-700 mt-1">{chat.city}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase">Deal Value</p>
            <p className="text-sm font-semibold text-emerald-700 mt-1">{chat.dealValue}</p>
          </div>
        </div>

        {/* Stage Selector */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-slate-500 uppercase">Pipeline Stage</p>
            {updating && <span className="text-[10px] text-slate-400">Updating...</span>}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {stages.map(s => (
              <button
                key={s}
                onClick={() => handleStageChange(s)}
                disabled={updating}
                className={`text-xs font-medium py-1.5 px-2 rounded transition ${
                  chat.stage === s
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                } disabled:opacity-50`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Assignee Dropdown */}
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase block mb-2">
            Assigned Agent
          </label>
          <select
            value={chat.assignedAgent || 'unassigned'}
            onChange={e => handleAssigneeChange(e.target.value)}
            disabled={updating}
            className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
          >
            {agents.map(a => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>

        {/* Tags */}
        {chat.tags && chat.tags.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Tags</p>
            <div className="flex flex-wrap gap-1.5">
              {chat.tags.map(tag => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 rounded-full bg-indigo-100 text-indigo-700 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Internal Notes */}
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Notes (Phase 2)</p>
          <textarea
            disabled
            placeholder="Internal notes coming in Phase 2..."
            className="w-full text-xs rounded-lg border border-slate-200 bg-slate-50 p-2 disabled:opacity-50 disabled:cursor-not-allowed"
            rows="3"
          />
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-3 border-t border-slate-200 space-y-2 bg-slate-50">
        <button
          disabled
          className="w-full px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-700 opacity-50 cursor-not-allowed"
        >
          AI Toggle (Phase 2)
        </button>
        <button
          disabled
          className="w-full px-3 py-2 text-xs font-semibold rounded-lg bg-slate-200 text-slate-600 opacity-50 cursor-not-allowed"
        >
          Resolve Chat (Phase 2)
        </button>
      </div>
    </div>
  );
}

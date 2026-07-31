import React, { useState, useEffect } from 'react';
import { Mail, MailOpen, Trash2, Eye, Calendar, User, Clock, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function MessageInbox() {
  const [messages, setMessages] = useState([]);
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: '', message: '' });

  const { token } = useAuth();

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/messages', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setMessages(data);
      }
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [token]);

  const toggleReadStatus = async (msg) => {
    const newReadState = msg.is_read ? 0 : 1;
    try {
      const res = await fetch(`/api/messages/${msg.id}/read`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ is_read: newReadState })
      });

      if (res.ok) {
        setMessages(messages.map(m => m.id === msg.id ? { ...m, is_read: newReadState } : m));
        if (selectedMsg && selectedMsg.id === msg.id) {
          setSelectedMsg({ ...selectedMsg, is_read: newReadState });
        }
      }
    } catch (err) {
      console.error('Error toggling read status:', err);
    }
  };

  const handleDelete = async (msgId) => {
    if (!window.confirm('Delete this message permanently?')) return;

    try {
      const res = await fetch(`/api/messages/${msgId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.ok) {
        setMessages(messages.filter(m => m.id !== msgId));
        if (selectedMsg && selectedMsg.id === msgId) setSelectedMsg(null);
        setStatus({ type: 'success', message: 'Message deleted.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Failed to delete message.' });
    }
  };

  const openMessageModal = (msg) => {
    setSelectedMsg(msg);
    if (!msg.is_read) {
      toggleReadStatus(msg);
    }
  };

  const unreadCount = messages.filter(m => !m.is_read).length;

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Mail className="w-5 h-5 text-cyan-500" />
            <span>Contact Submissions Inbox</span>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500 text-white text-xs font-extrabold">
                {unreadCount} New
              </span>
            )}
          </h3>
          <p className="text-xs text-slate-500">
            View messages sent through your portfolio contact form.
          </p>
        </div>

        <button
          onClick={fetchMessages}
          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
          title="Refresh Messages"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {status.message && (
        <div
          className={`p-4 rounded-2xl flex items-center space-x-3 text-sm font-medium ${
            status.type === 'success'
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
              : 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
          }`}
        >
          {status.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span>{status.message}</span>
        </div>
      )}

      {/* Messages List Table / Cards */}
      <div className="space-y-3">
        {messages.length > 0 ? (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                !msg.is_read
                  ? 'bg-cyan-500/5 dark:bg-cyan-950/20 border-cyan-500/40 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div
                onClick={() => openMessageModal(msg)}
                className="flex items-start space-x-4 cursor-pointer flex-1"
              >
                <div
                  className={`p-3 rounded-2xl mt-1 ${
                    !msg.is_read
                      ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/30'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {!msg.is_read ? <Mail className="w-5 h-5" /> : <MailOpen className="w-5 h-5" />}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-3">
                    <h4 className={`text-base ${!msg.is_read ? 'font-extrabold text-slate-900 dark:text-white' : 'font-semibold text-slate-700 dark:text-slate-300'}`}>
                      {msg.name}
                    </h4>
                    <span className="text-xs text-slate-400 font-normal">({msg.email})</span>
                  </div>

                  <p className="text-sm font-bold text-cyan-600 dark:text-cyan-400 line-clamp-1">
                    {msg.subject}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    {msg.message}
                  </p>

                  <span className="text-[10px] text-slate-400 font-medium inline-block">
                    {new Date(msg.created_at).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 self-end sm:self-center">
                <button
                  onClick={() => openMessageModal(msg)}
                  className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-cyan-500 hover:text-white transition-all text-xs font-semibold flex items-center space-x-1"
                >
                  <Eye className="w-4 h-4" />
                  <span>View</span>
                </button>

                <button
                  onClick={() => toggleReadStatus(msg)}
                  className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-all text-xs font-semibold"
                  title={msg.is_read ? 'Mark as Unread' : 'Mark as Read'}
                >
                  {msg.is_read ? <Mail className="w-4 h-4 text-slate-400" /> : <MailOpen className="w-4 h-4 text-cyan-500" />}
                </button>

                <button
                  onClick={() => handleDelete(msg.id)}
                  className="p-2 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all text-xs font-semibold"
                  title="Delete Message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/40 rounded-3xl border border-slate-200 dark:border-slate-800">
            <Mail className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">Your inbox is empty. No messages received yet.</p>
          </div>
        )}
      </div>

      {/* View Message Modal Overlay */}
      {selectedMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-xl bg-white dark:bg-[#131b2e] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Message Details
                  </h3>
                  <p className="text-xs text-slate-400">
                    Received on {new Date(selectedMsg.created_at).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <p className="text-xs font-bold uppercase text-slate-400">From</p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{selectedMsg.name}</p>
                <a href={`mailto:${selectedMsg.email}`} className="text-xs text-cyan-600 dark:text-cyan-400 font-semibold underline block">
                  {selectedMsg.email}
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
                <p className="text-xs font-bold uppercase text-slate-400">Subject</p>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{selectedMsg.subject}</p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
                <p className="text-xs font-bold uppercase text-slate-400">Message Content</p>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {selectedMsg.message}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-800">
              <a
                href={`mailto:${selectedMsg.email}?subject=Re: ${encodeURIComponent(selectedMsg.subject)}`}
                className="gradient-btn px-5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2"
              >
                <Mail className="w-4 h-4" />
                <span>Reply via Email</span>
              </a>

              <button
                onClick={() => setSelectedMsg(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

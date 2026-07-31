import React, { useState, useEffect } from 'react';
import { Shield, User, Award, Mail, LogOut, Home, Activity, CheckCircle, BarChart3 } from 'lucide-react';
import ContentEditor from './ContentEditor';
import CertificateEditor from './CertificateEditor';
import MessageInbox from './MessageInbox';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard({ onExitAdmin, initialSettings, certificates = [], onRefreshData }) {
  const [activeTab, setActiveTab] = useState('content');
  const [messages, setMessages] = useState([]);
  const { user, logout, token } = useAuth();

  useEffect(() => {
    if (token) {
      fetch('/api/messages', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => Array.isArray(data) && setMessages(data))
        .catch(err => console.error(err));
    }
  }, [token]);

  const unreadCount = messages.filter(m => !m.is_read).length;

  return (
    <section className="pt-28 pb-20 min-h-screen bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Welcome Banner */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 border-l-4 border-l-purple-600">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-extrabold shadow-lg shadow-purple-500/30">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                <span>Admin Dashboard</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                  Live Sync Connected
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Logged in as <strong className="text-slate-700 dark:text-slate-200">{user?.email}</strong> ({user?.name})
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onExitAdmin}
              className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-700 text-xs font-bold transition-all flex items-center space-x-1.5"
            >
              <Home className="w-4 h-4" />
              <span>Back to Public SPA</span>
            </button>

            <button
              onClick={logout}
              className="px-4 py-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white text-xs font-bold transition-all flex items-center space-x-1.5"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-3xl flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-cyan-500/10 text-cyan-500">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Certificates</p>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{certificates.length} Total</h3>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-indigo-500/10 text-indigo-500">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Contact Messages</p>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {messages.length} ({unreadCount} Unread)
              </h3>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl flex items-center space-x-4">
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-500">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Database Status</p>
              <h3 className="text-2xl font-extrabold text-emerald-500">SQLite Active</h3>
            </div>
          </div>
        </div>

        {/* Admin Section Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 space-x-2">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex items-center space-x-2 px-6 py-3 font-bold text-sm border-b-2 transition-all ${
              activeTab === 'content'
                ? 'border-cyan-500 text-cyan-500'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile & Site Content</span>
          </button>

          <button
            onClick={() => setActiveTab('certificates')}
            className={`flex items-center space-x-2 px-6 py-3 font-bold text-sm border-b-2 transition-all ${
              activeTab === 'certificates'
                ? 'border-cyan-500 text-cyan-500'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Certificates Manager</span>
          </button>

          <button
            onClick={() => setActiveTab('inbox')}
            className={`flex items-center space-x-2 px-6 py-3 font-bold text-sm border-b-2 transition-all relative ${
              activeTab === 'inbox'
                ? 'border-cyan-500 text-cyan-500'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Inbox Submissions</span>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-cyan-500 text-white text-[10px] font-bold">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* Main Tab Content Panel */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl min-h-[500px]">
          {activeTab === 'content' && (
            <ContentEditor
              initialSettings={initialSettings}
              onSettingsUpdated={onRefreshData}
            />
          )}

          {activeTab === 'certificates' && (
            <CertificateEditor
              certificates={certificates}
              onRefresh={onRefreshData}
            />
          )}

          {activeTab === 'inbox' && (
            <MessageInbox />
          )}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { ArrowUp, Heart, Shield } from 'lucide-react';

export default function Footer({ onOpenAdmin, settings }) {
  const { full_name = 'Alex Morgan' } = settings || {};

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-extrabold text-sm">
              AM
            </div>
            <p className="text-sm font-medium">
              &copy; {new Date().getFullYear()} <span className="text-slate-200 font-bold">{full_name}</span>. All rights reserved.
            </p>
          </div>

          <div className="flex items-center space-x-6 text-sm">
            <button
              onClick={onOpenAdmin}
              className="hover:text-cyan-400 flex items-center space-x-1 font-medium transition-colors"
            >
              <Shield className="w-4 h-4" />
              <span>Admin Portal</span>
            </button>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all flex items-center space-x-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-xs font-bold">Top</span>
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}

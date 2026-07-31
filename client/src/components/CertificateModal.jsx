import React, { useEffect } from 'react';
import { X, ExternalLink, Calendar, Award, Building, FileText } from 'lucide-react';

export default function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!certificate) return null;

  const isPdf = certificate.image_url?.toLowerCase().endsWith('.pdf');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md transition-opacity animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#131b2e] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-500">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                {certificate.title}
              </h3>
              <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                Issued by {certificate.issuer}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Certificate Media View */}
          <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-2xl p-2 flex items-center justify-center border border-slate-200 dark:border-slate-800 min-h-[300px]">
            {isPdf ? (
              <iframe
                src={certificate.image_url}
                title={certificate.title}
                className="w-full h-[450px] rounded-xl"
              />
            ) : (
              <img
                src={certificate.image_url}
                alt={certificate.title}
                className="max-h-[500px] w-auto object-contain rounded-xl shadow-lg"
              />
            )}
          </div>

          {/* Details & Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80">
              <div className="flex items-center space-x-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <Building className="w-4 h-4 text-cyan-500" />
                <span>Issuing Body</span>
              </div>
              <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                {certificate.issuer}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80">
              <div className="flex items-center space-x-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <Calendar className="w-4 h-4 text-cyan-500" />
                <span>Issue Date</span>
              </div>
              <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                {certificate.issue_date}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80">
              <div className="flex items-center space-x-2 text-slate-400 text-xs font-bold uppercase mb-1">
                <FileText className="w-4 h-4 text-cyan-500" />
                <span>Credential ID</span>
              </div>
              <p className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                {certificate.credential_id || 'N/A'}
              </p>
            </div>
          </div>

          {/* Description */}
          {certificate.description && (
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800">
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                About this Certification
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {certificate.description}
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
          {certificate.credential_url ? (
            <a
              href={certificate.credential_url}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-btn px-5 py-2.5 rounded-xl text-sm flex items-center space-x-2"
            >
              <span>Verify Credential</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <div></div>
          )}

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium text-sm transition-all"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

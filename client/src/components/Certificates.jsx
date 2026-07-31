import React, { useState } from 'react';
import { Award, Eye, Calendar, Building, ExternalLink, CheckCircle } from 'lucide-react';
import CertificateModal from './CertificateModal';

export default function Certificates({ certificates = [] }) {
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(certificates.map(c => c.category || 'General')))];

  const filteredCerts = activeCategory === 'All'
    ? certificates
    : certificates.filter(c => (c.category || 'General') === activeCategory);

  return (
    <section id="certificates" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Certifications & Honors</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Verified Industry Credentials
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            Click any certificate to inspect full details, high-res view, and official verification links.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mx-auto"></div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        {filteredCerts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCerts.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className="glass-card rounded-3xl overflow-hidden group cursor-pointer hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Card Thumbnail Container */}
                  <div className="relative h-52 bg-slate-900 overflow-hidden">
                    <img
                      src={cert.image_url}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                      <span className="px-4 py-2 rounded-xl bg-white/20 backdrop-blur-md text-white text-xs font-bold flex items-center space-x-1.5">
                        <Eye className="w-4 h-4" />
                        <span>View Certificate</span>
                      </span>
                    </div>

                    {/* Category Tag */}
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-cyan-400 text-xs font-bold border border-slate-700">
                      {cert.category || 'General'}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center space-x-2 text-xs text-cyan-600 dark:text-cyan-400 font-bold uppercase tracking-wider">
                      <Building className="w-3.5 h-3.5" />
                      <span>{cert.issuer}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-cyan-500 transition-colors">
                      {cert.title}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 py-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center space-x-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{cert.issue_date}</span>
                  </div>
                  <div className="flex items-center space-x-1 font-bold text-cyan-600 dark:text-cyan-400">
                    <span>Inspect</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 glass-card rounded-3xl">
            <Award className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-500">No certificates found in this category.</p>
          </div>
        )}

      </div>

      {/* Modal Popup */}
      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}

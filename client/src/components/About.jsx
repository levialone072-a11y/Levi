import React, { useState } from 'react';
import { User, Briefcase, GraduationCap, Code, CheckCircle2 } from 'lucide-react';

export default function About({ settings, skills = [], experience = [], education = [] }) {
  const [activeTab, setActiveTab] = useState('skills');

  const { about_bio = '' } = settings || {};

  // Group skills by category if desired
  const categories = Array.from(new Set(skills.map(s => s.category)));

  return (
    <section id="about" className="py-24 bg-slate-100/50 dark:bg-[#0e1424] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <User className="w-4 h-4" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Architecting Robust & Scalable Solutions
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full mx-auto"></div>
        </div>

        {/* Biography & Story */}
        <div className="glass-card p-8 sm:p-10 rounded-3xl mb-16 shadow-lg">
          <h3 className="text-2xl font-bold mb-4 gradient-text">Professional Biography</h3>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed whitespace-pre-line">
            {about_bio}
          </p>
        </div>

        {/* Tab Navigation (Skills / Experience / Education) */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md">
            <button
              onClick={() => setActiveTab('skills')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === 'skills'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Code className="w-4 h-4" />
              <span>Technical Skills</span>
            </button>

            <button
              onClick={() => setActiveTab('experience')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === 'experience'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Work Experience</span>
            </button>

            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === 'education'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.length > 0 ? (
              categories.map(cat => (
                <div key={cat} className="glass-card p-6 sm:p-8 rounded-3xl space-y-6">
                  <h4 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500" />
                    <span>{cat}</span>
                  </h4>
                  <div className="space-y-4">
                    {skills.filter(s => s.category === cat).map(sk => (
                      <div key={sk.id} className="space-y-2">
                        <div className="flex justify-between items-center text-sm font-medium">
                          <span className="text-slate-700 dark:text-slate-300">{sk.name}</span>
                          <span className="text-cyan-600 dark:text-cyan-400 font-bold">{sk.proficiency}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${sk.proficiency}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center col-span-2 text-slate-500">No skills added yet.</p>
            )}
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="max-w-4xl mx-auto space-y-6">
            {experience.map(exp => (
              <div key={exp.id} className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden group hover:border-cyan-500/50 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">{exp.title}</h4>
                    <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">{exp.company}</p>
                  </div>
                  <span className="mt-2 sm:mt-0 inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 text-xs font-bold w-fit">
                    {exp.period}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'education' && (
          <div className="max-w-4xl mx-auto space-y-6">
            {education.map(edu => (
              <div key={edu.id} className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden border-l-4 border-l-cyan-500">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">{edu.degree}</h4>
                    <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">{edu.institution}</p>
                  </div>
                  <span className="mt-2 sm:mt-0 inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-xs font-bold w-fit">
                    {edu.period}
                  </span>
                </div>
                {edu.description && (
                  <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

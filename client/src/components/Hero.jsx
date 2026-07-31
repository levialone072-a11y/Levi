import React from 'react';
import { Download, Mail, Github, Linkedin, Twitter, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Hero({ settings }) {
  const {
    full_name = 'Alex Morgan',
    professional_title = 'Senior Full Stack Engineer & Cloud Architect',
    hero_intro = 'Building high-performance web applications, scalable cloud infrastructure, and modern digital experiences with passion & precision.',
    cv_url = '#',
    profile_image_url = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    github_url = 'https://github.com',
    linkedin_url = 'https://linkedin.com',
    twitter_url = 'https://twitter.com'
  } = settings || {};

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Background Decorative Glow Blobs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 text-sm font-semibold border border-cyan-500/30">
              <Sparkles className="w-4 h-4 text-cyan-500" />
              <span>Available for Senior Tech & Architecture Roles</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Hello, I'm <br />
              <span className="gradient-text">{full_name}</span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300">
              {professional_title}
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {hero_intro}
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#contact"
                className="gradient-btn px-7 py-3.5 rounded-2xl flex items-center space-x-2 font-semibold"
              >
                <Mail className="w-5 h-5" />
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>

              <a
                href={cv_url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-400 font-semibold shadow-md transition-all duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Links & Trust Indicators */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-center lg:justify-start space-x-6">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Connect</span>
              {github_url && (
                <a href={github_url} target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyan-500 hover:scale-110 transition-all">
                  <Github className="w-5 h-5" />
                </a>
              )}
              {linkedin_url && (
                <a href={linkedin_url} target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyan-500 hover:scale-110 transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {twitter_url && (
                <a href={twitter_url} target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyan-500 hover:scale-110 transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Right Profile Photo with Glass Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              {/* Decorative Frame Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 rounded-3xl blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

              {/* Profile Image Card */}
              <div className="relative glass-card p-3 rounded-3xl overflow-hidden max-w-sm sm:max-w-md">
                <img
                  src={profile_image_url}
                  alt={full_name}
                  className="w-full h-96 sm:h-[420px] object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
                />

                {/* Floating Metric Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/50 dark:border-slate-700/50 shadow-xl flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold text-slate-400">Experience</h4>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">8+ Years Full Stack Architecture</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

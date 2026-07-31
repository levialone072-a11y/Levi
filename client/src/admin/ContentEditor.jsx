import React, { useState, useEffect } from 'react';
import { Save, Upload, CheckCircle2, AlertCircle, Loader2, User, Mail, Link as LinkIcon, FileText, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ContentEditor({ initialSettings, onSettingsUpdated }) {
  const [formData, setFormData] = useState({
    full_name: '',
    professional_title: '',
    hero_intro: '',
    about_bio: '',
    cv_url: '',
    profile_image_url: '',
    email: '',
    phone: '',
    location: '',
    github_url: '',
    linkedin_url: '',
    twitter_url: ''
  });

  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const { token } = useAuth();

  useEffect(() => {
    if (initialSettings) {
      setFormData({
        full_name: initialSettings.full_name || '',
        professional_title: initialSettings.professional_title || '',
        hero_intro: initialSettings.hero_intro || '',
        about_bio: initialSettings.about_bio || '',
        cv_url: initialSettings.cv_url || '',
        profile_image_url: initialSettings.profile_image_url || '',
        email: initialSettings.email || '',
        phone: initialSettings.phone || '',
        location: initialSettings.location || '',
        github_url: initialSettings.github_url || '',
        linkedin_url: initialSettings.linkedin_url || '',
        twitter_url: initialSettings.twitter_url || ''
      });
    }
  }, [initialSettings]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = async (e, fieldName, setUploading) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setStatus({ type: '', message: '' });

    const fileData = new FormData();
    fileData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fileData
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setFormData((prev) => ({ ...prev, [fieldName]: data.url }));
      setStatus({ type: 'success', message: `${file.name} uploaded successfully.` });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'File upload failed.' });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update settings');

      setStatus({ type: 'success', message: 'Portfolio content and site settings saved successfully!' });
      if (onSettingsUpdated) onSettingsUpdated(data.settings);
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Error updating settings.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <User className="w-5 h-5 text-cyan-500" />
            <span>Profile & Homepage Content Manager</span>
          </h3>
          <p className="text-xs text-slate-500">
            Edit your biography, hero text, contact info, and media assets in real time.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          disabled={saving}
          className="gradient-btn px-6 py-2.5 rounded-xl font-bold text-sm flex items-center space-x-2 shadow-md"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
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

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: Basic Info & Hero */}
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            1. Hero Header & General Identity
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Professional Title</label>
              <input
                type="text"
                name="professional_title"
                value={formData.professional_title}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Hero Short Intro</label>
            <textarea
              name="hero_intro"
              rows="2"
              value={formData.hero_intro}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
            ></textarea>
          </div>
        </div>

        {/* Section 2: Media Uploads (Profile Photo & CV) */}
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center space-x-2">
            <ImageIcon className="w-4 h-4" />
            <span>2. Media Assets (Profile Photo & Curriculum Vitae)</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Profile Photo */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400">
                Profile Image URL or Upload File
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  name="profile_image_url"
                  value={formData.profile_image_url}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
                />
                <label className="px-4 py-2.5 rounded-xl bg-cyan-500 text-white font-semibold text-xs flex items-center space-x-1 cursor-pointer hover:bg-cyan-600">
                  {uploadingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, 'profile_image_url', setUploadingImage)}
                  />
                </label>
              </div>
              {formData.profile_image_url && (
                <img src={formData.profile_image_url} alt="Profile Preview" className="w-16 h-16 rounded-xl object-cover mt-2 border border-slate-300 dark:border-slate-700" />
              )}
            </div>

            {/* CV Document */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400">
                CV File URL or Upload PDF
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  name="cv_url"
                  value={formData.cv_url}
                  onChange={handleChange}
                  placeholder="/uploads/my-cv.pdf"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
                />
                <label className="px-4 py-2.5 rounded-xl bg-indigo-500 text-white font-semibold text-xs flex items-center space-x-1 cursor-pointer hover:bg-indigo-600">
                  {uploadingCv ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  <span>Upload PDF</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, 'cv_url', setUploadingCv)}
                  />
                </label>
              </div>
            </div>

          </div>
        </div>

        {/* Section 3: Biography Narrative */}
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span>3. About Me Biography</span>
          </h4>
          <textarea
            name="about_bio"
            rows="6"
            value={formData.about_bio}
            onChange={handleChange}
            placeholder="Write your comprehensive biography..."
            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm leading-relaxed"
          ></textarea>
        </div>

        {/* Section 4: Contact & Socials */}
        <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center space-x-2">
            <Mail className="w-4 h-4" />
            <span>4. Contact Details & Social Handles</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">GitHub URL</label>
              <input
                type="text"
                name="github_url"
                value={formData.github_url}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">LinkedIn URL</label>
              <input
                type="text"
                name="linkedin_url"
                value={formData.linkedin_url}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Twitter / X URL</label>
              <input
                type="text"
                name="twitter_url"
                value={formData.twitter_url}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}

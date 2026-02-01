import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSave, FiUpload } from 'react-icons/fi';
import { toast } from 'react-toastify';
import dataService from '../../../services/dataService';
import { initialData } from '../../../data/initialData';

const ProfilePanel = () => {
  const [profile, setProfile] = useState(initialData.profile);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setIsLoading(true);
    try {
      const data = await dataService.getProfile();
      if (data) setProfile(data);
    } catch (error) {
      toast.error('Failed to load profile data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      await dataService.updateProfile(profile);
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="loading-shimmer w-full h-full rounded-lg" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Profile Settings</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Update your personal information and contact details
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Basic Info */}
        <div className="card">
          <h3 className="text-xl font-bold mb-6">Basic Information</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                name="title"
                value={profile.title}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Tagline</label>
              <input
                type="text"
                name="tagline"
                value={profile.tagline}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">About (Supports multiple paragraphs)</label>
              <textarea
                name="about"
                value={profile.about}
                onChange={handleChange}
                rows="8"
                className="input-field resize-none"
                placeholder="Separate paragraphs with double line breaks..."
                required
              />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Tip: Use double line breaks to create new paragraphs
              </p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="card">
          <h3 className="text-xl font-bold mb-6">Contact Information</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Location</label>
              <input
                type="text"
                name="location"
                value={profile.location}
                onChange={handleChange}
                className="input-field"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="card">
          <h3 className="text-xl font-bold mb-6">Social Links</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">GitHub URL</label>
              <input
                type="url"
                name="github"
                value={profile.github}
                onChange={handleChange}
                className="input-field"
                placeholder="https://github.com/yourusername"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">LinkedIn URL</label>
              <input
                type="url"
                name="linkedin"
                value={profile.linkedin}
                onChange={handleChange}
                className="input-field"
                placeholder="https://linkedin.com/in/yourusername"
              />
            </div>
          </div>
        </div>

        {/* Resume */}
        <div className="card">
          <h3 className="text-xl font-bold mb-6">Resume</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Resume URL</label>
              <input
                type="url"
                name="resumeUrl"
                value={profile.resumeUrl}
                onChange={handleChange}
                className="input-field"
                placeholder="/resume.pdf or full URL"
              />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Upload your resume to the public folder and enter the path, or use a full URL
              </p>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>Note:</strong> To upload a resume file, place it in the <code className="px-2 py-1 bg-blue-100 dark:bg-blue-900/40 rounded">public</code> folder 
                of your project, then reference it here (e.g., <code className="px-2 py-1 bg-blue-100 dark:bg-blue-900/40 rounded">/resume.pdf</code>)
              </p>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <motion.button
            type="submit"
            disabled={isSaving}
            className="btn-primary flex items-center gap-2 disabled:opacity-50"
            whileHover={{ scale: isSaving ? 1 : 1.05 }}
            whileTap={{ scale: isSaving ? 1 : 0.95 }}
          >
            <FiSave />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default ProfilePanel;

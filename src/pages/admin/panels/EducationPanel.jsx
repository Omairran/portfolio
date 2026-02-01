import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSave } from 'react-icons/fi';
import { toast } from 'react-toastify';
import dataService from '../../../services/dataService';
import { initialData } from '../../../data/initialData';

const EducationPanel = () => {
  const [education, setEducation] = useState(initialData.education[0] || {});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadEducation();
  }, []);

  const loadEducation = async () => {
    try {
      const data = await dataService.getEducation();
      if (data && data.length > 0) setEducation(data[0]);
    } catch (error) {
      toast.error('Failed to load education');
    }
  };

  const handleChange = (e) => {
    setEducation(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAchievementChange = (index, value) => {
    const newAchievements = [...(education.achievements || [])];
    newAchievements[index] = value;
    setEducation(prev => ({ ...prev, achievements: newAchievements }));
  };

  const addAchievement = () => {
    setEducation(prev => ({
      ...prev,
      achievements: [...(prev.achievements || []), '']
    }));
  };

  const removeAchievement = (index) => {
    setEducation(prev => ({
      ...prev,
      achievements: prev.achievements.filter((_, i) => i !== index)
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    const cleanedData = {
      ...education,
      achievements: education.achievements?.filter(a => a.trim()) || []
    };

    try {
      await dataService.updateEducation(education.id || 'edu1', cleanedData);
      toast.success('Education updated successfully!');
    } catch (error) {
      toast.error('Failed to update education');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Education</h2>
        <p className="text-gray-600 dark:text-gray-400">Update your educational background</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="card">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Degree</label>
              <input
                type="text"
                name="degree"
                value={education.degree || ''}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Institution</label>
              <input
                type="text"
                name="institution"
                value={education.institution || ''}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Period</label>
              <input
                type="text"
                name="period"
                value={education.period || ''}
                onChange={handleChange}
                className="input-field"
                placeholder="2022 - 2026"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                name="description"
                value={education.description || ''}
                onChange={handleChange}
                className="input-field"
                rows="3"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium">Achievements</label>
                <button
                  type="button"
                  onClick={addAchievement}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  + Add Achievement
                </button>
              </div>

              <div className="space-y-3">
                {(education.achievements || []).map((achievement, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={achievement}
                      onChange={(e) => handleAchievementChange(index, e.target.value)}
                      className="input-field flex-1"
                      placeholder="Enter an achievement"
                    />
                    {education.achievements.length > 0 && (
                      <button
                        type="button"
                        onClick={() => removeAchievement(index)}
                        className="px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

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

export default EducationPanel;

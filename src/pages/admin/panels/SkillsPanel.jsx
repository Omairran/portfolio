import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSave, FiPlus, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import dataService from '../../../services/dataService';
import { initialData } from '../../../data/initialData';

const SkillsPanel = () => {
  const [skills, setSkills] = useState(initialData.skills);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      const data = await dataService.getSkills();
      if (data) setSkills(data);
    } catch (error) {
      toast.error('Failed to load skills');
    }
  };

  const handleSkillChange = (category, index, field, value) => {
    setSkills(prev => ({
      ...prev,
      [category]: prev[category].map((skill, i) => 
        i === index ? { ...skill, [field]: value } : skill
      )
    }));
  };

  const addSkill = (category, withLevel = false) => {
    setSkills(prev => ({
      ...prev,
      [category]: [...prev[category], withLevel ? { name: '', level: 50 } : '']
    }));
  };

  const removeSkill = (category, index) => {
    setSkills(prev => ({
      ...prev,
      [category]: prev[category].filter((_, i) => i !== index)
    }));
  };

  const handleArrayChange = (category, index, value) => {
    setSkills(prev => ({
      ...prev,
      [category]: prev[category].map((item, i) => i === index ? value : item)
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    // Clean up empty entries
    const cleanedSkills = {
      languages: skills.languages.filter(s => s.name.trim()),
      frameworks: skills.frameworks.filter(s => s.name.trim()),
      core: skills.core.filter(s => s.trim()),
      tools: skills.tools.filter(s => s.trim()),
      soft: skills.soft.filter(s => s.trim())
    };

    try {
      await dataService.updateSkills(cleanedSkills);
      toast.success('Skills updated successfully!');
    } catch (error) {
      toast.error('Failed to update skills');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl"
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Skills Management</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Update your technical and soft skills
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Languages */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Programming Languages</h3>
            <button
              type="button"
              onClick={() => addSkill('languages', true)}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              + Add Language
            </button>
          </div>

          <div className="space-y-4">
            {skills.languages.map((skill, index) => (
              <div key={index} className="grid md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-5">
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => handleSkillChange('languages', index, 'name', e.target.value)}
                    className="input-field"
                    placeholder="Language name"
                  />
                </div>
                <div className="md:col-span-5">
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={skill.level}
                      onChange={(e) => handleSkillChange('languages', index, 'level', parseInt(e.target.value))}
                      className="flex-1"
                    />
                    <span className="w-12 text-center font-medium">{skill.level}%</span>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <button
                    type="button"
                    onClick={() => removeSkill('languages', index)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg w-full"
                  >
                    <FiTrash2 className="mx-auto" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Frameworks */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Frameworks & Libraries</h3>
            <button
              type="button"
              onClick={() => addSkill('frameworks', true)}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              + Add Framework
            </button>
          </div>

          <div className="space-y-4">
            {skills.frameworks.map((skill, index) => (
              <div key={index} className="grid md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-5">
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => handleSkillChange('frameworks', index, 'name', e.target.value)}
                    className="input-field"
                    placeholder="Framework name"
                  />
                </div>
                <div className="md:col-span-5">
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={skill.level}
                      onChange={(e) => handleSkillChange('frameworks', index, 'level', parseInt(e.target.value))}
                      className="flex-1"
                    />
                    <span className="w-12 text-center font-medium">{skill.level}%</span>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <button
                    type="button"
                    onClick={() => removeSkill('frameworks', index)}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg w-full"
                  >
                    <FiTrash2 className="mx-auto" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Competencies */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Core Competencies</h3>
            <button
              type="button"
              onClick={() => addSkill('core')}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              + Add Competency
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {skills.core.map((skill, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => handleArrayChange('core', index, e.target.value)}
                  className="input-field flex-1"
                  placeholder="Competency name"
                />
                <button
                  type="button"
                  onClick={() => removeSkill('core', index)}
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Tools & Technologies</h3>
            <button
              type="button"
              onClick={() => addSkill('tools')}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              + Add Tool
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {skills.tools.map((skill, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => handleArrayChange('tools', index, e.target.value)}
                  className="input-field flex-1"
                  placeholder="Tool name"
                />
                <button
                  type="button"
                  onClick={() => removeSkill('tools', index)}
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Soft Skills</h3>
            <button
              type="button"
              onClick={() => addSkill('soft')}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              + Add Skill
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {skills.soft.map((skill, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => handleArrayChange('soft', index, e.target.value)}
                  className="input-field flex-1"
                  placeholder="Soft skill"
                />
                <button
                  type="button"
                  onClick={() => removeSkill('soft', index)}
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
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

export default SkillsPanel;

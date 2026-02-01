import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiSave, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import dataService from '../../../services/dataService';

const ExperiencePanel = () => {
  const [experiences, setExperiences] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingExp, setEditingExp] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    period: '',
    description: '',
    responsibilities: ['']
  });

  useEffect(() => {
    loadExperience();
  }, []);

  const loadExperience = async () => {
    try {
      const data = await dataService.getExperience();
      if (data) setExperiences(data);
    } catch (error) {
      toast.error('Failed to load experience');
    }
  };

  const handleOpenModal = (exp = null) => {
    if (exp) {
      setEditingExp(exp);
      setFormData({
        ...exp,
        responsibilities: exp.responsibilities || ['']
      });
    } else {
      setEditingExp(null);
      setFormData({
        title: '',
        company: '',
        period: '',
        description: '',
        responsibilities: ['']
      });
    }
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleResponsibilityChange = (index, value) => {
    const newResp = [...formData.responsibilities];
    newResp[index] = value;
    setFormData(prev => ({ ...prev, responsibilities: newResp }));
  };

  const addResponsibility = () => {
    setFormData(prev => ({
      ...prev,
      responsibilities: [...prev.responsibilities, '']
    }));
  };

  const removeResponsibility = (index) => {
    setFormData(prev => ({
      ...prev,
      responsibilities: prev.responsibilities.filter((_, i) => i !== index)
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const cleanedData = {
      ...formData,
      responsibilities: formData.responsibilities.filter(r => r.trim())
    };

    try {
      if (editingExp) {
        await dataService.updateExperience(editingExp.id, cleanedData);
        toast.success('Experience updated!');
      } else {
        await dataService.addExperience(cleanedData);
        toast.success('Experience added!');
      }
      loadExperience();
      setShowModal(false);
    } catch (error) {
      toast.error('Failed to save experience');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this experience?')) return;
    try {
      await dataService.deleteExperience(id);
      toast.success('Experience deleted');
      loadExperience();
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold mb-2">Experience Management</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage work experience</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn-primary flex items-center gap-2">
          <FiPlus /> Add Experience
        </button>
      </div>

      <div className="space-y-6">
        {experiences.map(exp => (
          <div key={exp.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{exp.title}</h3>
                <p className="text-primary-600">{exp.company}</p>
                <p className="text-sm text-gray-500">{exp.period}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleOpenModal(exp)} className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded">
                  <FiEdit2 />
                </button>
                <button onClick={() => handleDelete(exp.id)} className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded">
                  <FiTrash2 />
                </button>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-400">{exp.description}</p>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-dark-800 rounded-xl max-w-2xl w-full p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold">{editingExp ? 'Edit' : 'Add'} Experience</h3>
              <button onClick={() => setShowModal(false)}><FiX className="w-6 h-6" /></button>
            </div>
            
            <form onSubmit={handleSave} className="space-y-4">
              <input name="title" value={formData.title} onChange={handleChange} className="input-field" placeholder="Job Title" required />
              <input name="company" value={formData.company} onChange={handleChange} className="input-field" placeholder="Company" required />
              <input name="period" value={formData.period} onChange={handleChange} className="input-field" placeholder="Jan 2023 - Present" required />
              <textarea name="description" value={formData.description} onChange={handleChange} className="input-field" rows="3" placeholder="Description" />
              
              <div>
                <div className="flex justify-between mb-2">
                  <label className="font-medium">Responsibilities</label>
                  <button type="button" onClick={addResponsibility} className="text-sm text-primary-600">+ Add</button>
                </div>
                {formData.responsibilities.map((resp, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input value={resp} onChange={e => handleResponsibilityChange(i, e.target.value)} className="input-field flex-1" />
                    {formData.responsibilities.length > 1 && (
                      <button type="button" onClick={() => removeResponsibility(i)} className="p-2 text-red-600"><FiTrash2 /></button>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-4">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary flex items-center gap-2"><FiSave /> Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExperiencePanel;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiSave, FiX, FiStar } from 'react-icons/fi';
import { toast } from 'react-toastify';
import dataService from '../../../services/dataService';
import { validateVideoUrl } from '../../../data/initialData';

const ProjectsPanel = () => {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState(getEmptyProject());

  function getEmptyProject() {
    return {
      title: '',
      description: '',
      tech: [],
      github: '',
      liveDemo: '',
      featured: false,
      category: 'Web Development',
      videoUrl: '',
      videoType: '',
      thumbnailUrl: '',
      highlights: ['']
    };
  }

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setIsLoading(true);
    try {
      const data = await dataService.getProjects();
      if (data) setProjects(data);
    } catch (error) {
      toast.error('Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenModal = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData({
        ...project,
        tech: Array.isArray(project.tech) ? project.tech : [],
        highlights: project.highlights || ['']
      });
    } else {
      setEditingProject(null);
      setFormData(getEmptyProject());
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProject(null);
    setFormData(getEmptyProject());
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTechChange = (value) => {
    const techArray = value.split(',').map(t => t.trim()).filter(t => t);
    setFormData(prev => ({ ...prev, tech: techArray }));
  };

  const handleHighlightChange = (index, value) => {
    const newHighlights = [...formData.highlights];
    newHighlights[index] = value;
    setFormData(prev => ({ ...prev, highlights: newHighlights }));
  };

  const addHighlight = () => {
    setFormData(prev => ({
      ...prev,
      highlights: [...prev.highlights, '']
    }));
  };

  const removeHighlight = (index) => {
    setFormData(prev => ({
      ...prev,
      highlights: prev.highlights.filter((_, i) => i !== index)
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    // Validate video URL if provided
    if (formData.videoUrl && formData.videoType) {
      const validation = validateVideoUrl(formData.videoUrl, formData.videoType);
      if (!validation.valid) {
        toast.error('Invalid video URL for the selected type');
        return;
      }
    }

    // Clean up highlights
    const cleanedData = {
      ...formData,
      highlights: formData.highlights.filter(h => h.trim() !== '')
    };

    try {
      if (editingProject) {
        await dataService.updateProject(editingProject.id, cleanedData);
        toast.success('Project updated successfully!');
      } else {
        await dataService.addProject(cleanedData);
        toast.success('Project added successfully!');
      }
      
      loadProjects();
      handleCloseModal();
    } catch (error) {
      toast.error('Failed to save project');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      await dataService.deleteProject(id);
      toast.success('Project deleted successfully!');
      loadProjects();
    } catch (error) {
      toast.error('Failed to delete project');
    }
  };

  const ProjectModal = () => (
    <AnimatePresence>
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={handleCloseModal}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-dark-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white dark:bg-dark-800 border-b border-gray-200 dark:border-dark-700 px-6 py-4 flex items-center justify-between z-10">
              <h3 className="text-2xl font-bold">
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </h3>
              <button onClick={handleCloseModal} className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg">
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-6">
              {/* Basic Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Project Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="input-field"
                    required
                  >
                    <option value="Web Development">Web Development</option>
                    <option value="Machine Learning">Machine Learning</option>
                    <option value="Database">Database</option>
                    <option value="Systems Programming">Systems Programming</option>
                    <option value="Mobile Development">Mobile Development</option>
                  </select>
                </div>

                <div className="flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={formData.featured}
                      onChange={handleChange}
                      className="w-5 h-5 text-primary-600 rounded"
                    />
                    <span className="text-sm font-medium flex items-center gap-2">
                      <FiStar className="text-primary-600" />
                      Featured Project
                    </span>
                  </label>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className="input-field resize-none"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Tech Stack (comma-separated) *</label>
                  <input
                    type="text"
                    value={formData.tech.join(', ')}
                    onChange={(e) => handleTechChange(e.target.value)}
                    className="input-field"
                    placeholder="React, Node.js, MongoDB"
                    required
                  />
                </div>
              </div>

              {/* Highlights */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium">Project Highlights</label>
                  <button
                    type="button"
                    onClick={addHighlight}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                  >
                    + Add Highlight
                  </button>
                </div>
                <div className="space-y-3">
                  {formData.highlights.map((highlight, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={highlight}
                        onChange={(e) => handleHighlightChange(index, e.target.value)}
                        className="input-field flex-1"
                        placeholder="Enter a key highlight or achievement"
                      />
                      {formData.highlights.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeHighlight(index)}
                          className="p-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                        >
                          <FiTrash2 />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">GitHub URL</label>
                  <input
                    type="url"
                    name="github"
                    value={formData.github}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="https://github.com/..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Live Demo URL</label>
                  <input
                    type="url"
                    name="liveDemo"
                    value={formData.liveDemo}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="https://..."
                  />
                </div>
              </div>

              {/* Video Section */}
              <div className="border-t border-gray-200 dark:border-dark-700 pt-6">
                <h4 className="text-lg font-bold mb-4">Project Video (Optional)</h4>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Video Type</label>
                    <select
                      name="videoType"
                      value={formData.videoType}
                      onChange={handleChange}
                      className="input-field"
                    >
                      <option value="">No Video</option>
                      <option value="youtube">YouTube</option>
                      <option value="drive">Google Drive</option>
                      <option value="mp4">Direct MP4</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Video URL</label>
                    <input
                      type="url"
                      name="videoUrl"
                      value={formData.videoUrl}
                      onChange={handleChange}
                      className="input-field"
                      placeholder={
                        formData.videoType === 'youtube' ? 'https://youtube.com/watch?v=...' :
                        formData.videoType === 'drive' ? 'https://drive.google.com/file/d/...' :
                        formData.videoType === 'mp4' ? 'https://.../video.mp4' :
                        'Select video type first'
                      }
                      disabled={!formData.videoType}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Thumbnail URL (Optional)</label>
                    <input
                      type="url"
                      name="thumbnailUrl"
                      value={formData.thumbnailUrl}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="https://.../thumbnail.jpg"
                    />
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      Leave empty to use default thumbnail
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-4 pt-4 border-t border-gray-200 dark:border-dark-700">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary flex items-center gap-2">
                  <FiSave />
                  {editingProject ? 'Update Project' : 'Add Project'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Projects Management</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Add, edit, or remove your portfolio projects
          </p>
        </div>
        <motion.button
          onClick={() => handleOpenModal()}
          className="btn-primary flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FiPlus />
          Add Project
        </motion.button>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="loading-shimmer h-64 rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card"
            >
              {project.featured && (
                <div className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium rounded-full mb-4">
                  <FiStar className="w-4 h-4" />
                  Featured
                </div>
              )}
              
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.slice(0, 3).map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs font-medium bg-gray-200 dark:bg-dark-700 rounded"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="px-2 py-1 text-xs font-medium bg-gray-200 dark:bg-dark-700 rounded">
                    +{project.tech.length - 3} more
                  </span>
                )}
              </div>

              {project.videoUrl && (
                <div className="mb-4 text-sm text-primary-600 dark:text-primary-400">
                  📹 Video: {project.videoType}
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenModal(project)}
                  className="btn-secondary flex-1 flex items-center justify-center gap-2"
                >
                  <FiEdit2 />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="px-4 py-2 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                >
                  <FiTrash2 />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {!isLoading && projects.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            No projects yet. Add your first project to get started!
          </p>
        </div>
      )}

      <ProjectModal />
    </div>
  );
};

export default ProjectsPanel;

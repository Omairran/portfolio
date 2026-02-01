import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import { 
  FiHome, FiUser, FiCode, FiBriefcase, FiLogOut, 
  FiFolder, FiSettings, FiMenu, FiX 
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';

// Admin Panels
import ProfilePanel from './panels/ProfilePanel';
import ProjectsPanel from './panels/ProjectsPanel';
import SkillsPanel from './panels/SkillsPanel';
import ExperiencePanel from './panels/ExperiencePanel';
import EducationPanel from './panels/EducationPanel';

const AdminDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { logout, currentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      toast.success('Logged out successfully');
      navigate('/');
    }
  };

  const navItems = [
    { name: 'Overview', path: '/admin', icon: FiHome, exact: true },
    { name: 'Profile', path: '/admin/profile', icon: FiUser },
    { name: 'Projects', path: '/admin/projects', icon: FiFolder },
    { name: 'Skills', path: '/admin/skills', icon: FiCode },
    { name: 'Experience', path: '/admin/experience', icon: FiBriefcase },
    { name: 'Education', path: '/admin/education', icon: FiSettings },
  ];

  const Sidebar = () => (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className={`fixed lg:sticky top-0 left-0 h-screen bg-white dark:bg-dark-800 border-r border-gray-200 dark:border-dark-700 z-40 transition-all duration-300 ${
        isSidebarOpen ? 'w-64' : 'w-0 lg:w-20'
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-gray-200 dark:border-dark-700">
          {isSidebarOpen && (
            <h1 className="text-xl font-bold gradient-text">Admin Panel</h1>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg"
          >
            <FiX />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          <div className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700'
                  }`
                }
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {isSidebarOpen && <span className="font-medium">{item.name}</span>}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-gray-200 dark:border-dark-700">
          {isSidebarOpen && currentUser && (
            <div className="mb-4 p-3 bg-gray-50 dark:bg-dark-700 rounded-lg">
              <p className="text-xs text-gray-500 dark:text-gray-400">Logged in as</p>
              <p className="text-sm font-medium truncate">{currentUser.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <FiLogOut className="w-5 h-5" />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </div>
    </motion.aside>
  );

  const Overview = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Welcome to Admin Panel</h2>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your portfolio content from here
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {navItems.slice(1).map((item, index) => (
          <motion.div
            key={item.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <NavLink
              to={item.path}
              className="card hover:shadow-xl transition-all duration-300 block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Manage {item.name.toLowerCase()}
                  </p>
                </div>
              </div>
            </NavLink>
          </motion.div>
        ))}
      </div>

      <div className="card bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <h3 className="text-lg font-bold mb-2 text-blue-900 dark:text-blue-100">
          Quick Tips
        </h3>
        <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
          <li>• All changes are saved to Firebase in real-time</li>
          <li>• Upload videos via YouTube, Google Drive, or direct MP4 links</li>
          <li>• Use the Profile section to update your resume and contact info</li>
          <li>• Projects marked as "Featured" appear first on your portfolio</li>
        </ul>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-dark-900">
      <Sidebar />

      {/* Mobile Menu Button */}
      {!isSidebarOpen && (
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="fixed top-4 left-4 lg:hidden z-50 p-3 bg-primary-600 text-white rounded-lg shadow-lg"
        >
          <FiMenu />
        </button>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden">
        <div className="container-custom py-8">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/profile" element={<ProfilePanel />} />
            <Route path="/projects" element={<ProjectsPanel />} />
            <Route path="/skills" element={<SkillsPanel />} />
            <Route path="/experience" element={<ExperiencePanel />} />
            <Route path="/education" element={<EducationPanel />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;

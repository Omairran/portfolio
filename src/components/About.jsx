import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiCalendar } from 'react-icons/fi';
import dataService from '../services/dataService';
import { initialData } from '../data/initialData';

const About = () => {
  const [profile, setProfile] = useState(initialData.profile);
  const [education, setEducation] = useState(initialData.education);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [profileData, educationData] = await Promise.all([
        dataService.getProfile(),
        dataService.getEducation(),
      ]);
      
      if (profileData) setProfile(profileData);
      if (educationData && educationData.length > 0) setEducation(educationData);
    } catch (error) {
      console.error('Error loading about data:', error);
    }
  };

  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-dark-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="prose prose-lg dark:prose-invert max-w-none">
                {profile.about.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Quick Info */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.email && (
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700">
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600">
                      📧
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{profile.email}</p>
                    </div>
                  </div>
                )}

                {profile.location && (
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700">
                    <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600">
                      📍
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                      <p className="font-medium text-gray-900 dark:text-gray-100">{profile.location}</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Education Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <FiAward className="text-primary-600" />
                Education
              </h3>

              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 * index }}
                  className="card hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 text-2xl">
                      🎓
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                        {edu.degree}
                      </h4>
                      <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                        {edu.institution}
                      </p>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-3">
                        <FiCalendar className="w-4 h-4" />
                        <span className="text-sm">{edu.period}</span>
                      </div>
                      {edu.description && (
                        <p className="text-gray-600 dark:text-gray-400 mb-3">
                          {edu.description}
                        </p>
                      )}
                      {edu.achievements && edu.achievements.length > 0 && (
                        <ul className="space-y-1">
                          {edu.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <span className="text-primary-600 mt-1">•</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

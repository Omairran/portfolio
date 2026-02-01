import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPlay } from 'react-icons/fi';
import { getYouTubeId, getDriveEmbedUrl } from '../data/initialData';

const VideoPlayer = ({ videoUrl, videoType, thumbnailUrl, title }) => {
  const [showModal, setShowModal] = useState(false);

  if (!videoUrl || !videoType) return null;

  const getEmbedUrl = () => {
    switch (videoType) {
      case 'youtube':
        const videoId = getYouTubeId(videoUrl);
        return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
      case 'drive':
        return getDriveEmbedUrl(videoUrl);
      case 'mp4':
        return videoUrl;
      default:
        return null;
    }
  };

  const embedUrl = getEmbedUrl();
  if (!embedUrl) return null;

  const VideoThumbnail = () => (
    <motion.div
      className="relative group cursor-pointer overflow-hidden rounded-lg aspect-video bg-gray-200 dark:bg-dark-700"
      onClick={() => setShowModal(true)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {thumbnailUrl ? (
        <img
          src={thumbnailUrl}
          alt={`${title} preview`}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-500 to-primary-700">
          <FiPlay className="w-16 h-16 text-white" />
        </div>
      )}
      
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-sm border-2 border-white">
          <FiPlay className="w-8 h-8 text-white ml-1" />
        </div>
      </div>
    </motion.div>
  );

  return (
    <>
      <VideoThumbnail />

      {/* Video Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute -top-12 right-0 p-2 text-white hover:text-primary-400 transition-colors"
                aria-label="Close video"
              >
                <FiX className="w-8 h-8" />
              </button>

              {/* Video Embed */}
              <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
                {videoType === 'mp4' ? (
                  <video
                    controls
                    autoPlay
                    className="w-full h-full"
                    src={embedUrl}
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <iframe
                    src={embedUrl}
                    title={title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VideoPlayer;

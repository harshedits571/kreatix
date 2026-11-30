'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  ChevronUp, 
  ChevronDown, 
  ChevronsUpDown, 
  TrendingUp, 
  Sparkles,
  Play
} from 'lucide-react';

export default function CreatorCaseStudyWindow({ caseStudies = [] }) {
  const [activeCreatorIndex, setActiveCreatorIndex] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);

  const creators = caseStudies && caseStudies.length > 0 ? caseStudies : [];
  const currentCreator = creators[activeCreatorIndex] || creators[0];

  // Resolve videos array for current creator (fallback to single video if legacy format)
  const videos = currentCreator?.videos && currentCreator.videos.length > 0
    ? currentCreator.videos
    : [{
        id: 'default-v',
        title: currentCreator?.videoTitle || "Inside Video Packaging",
        views: currentCreator?.videoViews || "5M+ views",
        timeAgo: currentCreator?.videoTimeAgo || "3 months ago",
        thumbnail: currentCreator?.videoThumbnail || "https://images.unsplash.com/photo-1611288875785-5b89c3eb0d93?w=800&auto=format&fit=crop&q=80",
        duration: currentCreator?.videoDuration || "18:00",
        badgeGreen: currentCreator?.badgeGreen || "+24.5% CTR Surge",
        badgeBlue: currentCreator?.badgeBlue || "Rank #1 on Suggested"
      }];

  const safeVideoIndex = Math.min(activeVideoIndex, Math.max(0, videos.length - 1));
  const currentVideo = videos[safeVideoIndex] || videos[0];

  const handleNextVideo = () => {
    if (videos.length <= 1) return;
    setSlideDirection(1);
    setActiveVideoIndex(prev => (prev + 1) % videos.length);
  };

  const handlePrevVideo = () => {
    if (videos.length <= 1) return;
    setSlideDirection(-1);
    setActiveVideoIndex(prev => (prev - 1 + videos.length) % videos.length);
  };

  const handleSelectCreator = (index) => {
    setActiveCreatorIndex(index);
    setActiveVideoIndex(0);
    setSlideDirection(1);
  };

  if (!currentCreator) return null;

  return (
    <div className="case-study-single-box">
      <motion.div 
        className="case-study-window"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Top Bar with Mac Dots + Horizontal Creator Tabs */}
        <div className="case-window-topbar">
          <div className="case-window-dots">
            <span className="dot dot-red"></span>
            <span className="dot dot-yellow"></span>
            <span className="dot dot-green"></span>
          </div>

          {/* Creators Tab List */}
          <div className="case-creator-tabs" role="tablist">
            {creators.map((cs, idx) => {
              const isSelected = activeCreatorIndex === idx;
              return (
                <button
                  key={cs.id || idx}
                  role="tab"
                  aria-selected={isSelected}
                  className={`case-creator-tab-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => handleSelectCreator(idx)}
                >
                  <img 
                    src={cs.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'} 
                    alt={cs.creator} 
                    className="tab-creator-avatar" 
                  />
                  <span className="tab-creator-name">{cs.creator}</span>
                  {isSelected && (
                    <motion.div 
                      layoutId="activeCaseTabPill"
                      className="case-tab-active-indicator"
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Window Body: 2 Columns (Left: Chat feedback, Right: Vertical Swipe Video Showcase) */}
        <div className="case-window-body">
          
          {/* Left Column: Creator Chat Testimonials */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={`chat-${currentCreator.id || activeCreatorIndex}`}
              className="case-chat-column"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="chat-bubble-card">
                <div className="chat-header">
                  <img 
                    src={currentCreator.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'} 
                    alt={currentCreator.creator} 
                    className="chat-avatar" 
                  />
                  <div>
                    <div className="chat-sender-name">
                      {currentCreator.creator}
                      <CheckCircle2 size={13} color="#50B1FF" />
                    </div>
                    <div className="chat-sender-role">
                      {currentCreator.niche || 'Creator'} • {currentCreator.subscribers || 'Partner'}
                    </div>
                  </div>
                </div>
                <p className="chat-text">
                  "{currentCreator.chatMessage1}"
                </p>
                <div className="chat-time">{currentCreator.chatTime || '11:42 AM • WhatsApp'}</div>
              </div>

              {currentCreator.chatMessage2 && (
                <div className="chat-bubble-card" style={{ marginTop: 14 }}>
                  <p className="chat-text">
                    "{currentCreator.chatMessage2}"
                  </p>
                  <div className="chat-time">{currentCreator.chatTime || '11:42 AM • WhatsApp'}</div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Right Column: Packaged Video Window with Vertical Swipe Animation */}
          <div className="case-video-column">
            <div className="video-swipe-wrapper">
              
              {/* Swipe Header: Video counter & vertical swipe arrows */}
              <div className="video-swipe-controls">
                <div className="video-swipe-counter">
                  <span className="video-counter-badge">
                    Video {safeVideoIndex + 1} of {videos.length}
                  </span>
                  <span className="video-swipe-hint-inline">
                    <ChevronsUpDown size={13} style={{ display: 'inline', marginRight: 4 }} />
                    Swipe up/down
                  </span>
                </div>

                <div className="video-swipe-btns">
                  <button 
                    type="button"
                    onClick={handlePrevVideo}
                    disabled={videos.length <= 1}
                    className="video-swipe-btn"
                    aria-label="Previous packaged video"
                  >
                    <ChevronUp size={15} strokeWidth={2.5} />
                  </button>
                  <button 
                    type="button"
                    onClick={handleNextVideo}
                    disabled={videos.length <= 1}
                    className="video-swipe-btn"
                    aria-label="Next packaged video"
                  >
                    <ChevronDown size={15} strokeWidth={2.5} />
                  </button>
                </div>
              </div>

              {/* Animated Vertical Video Card */}
              <div className="video-swipe-viewport">
                <AnimatePresence mode="wait" custom={slideDirection}>
                  <motion.div
                    key={`video-${currentCreator.id}-${safeVideoIndex}`}
                    custom={slideDirection}
                    variants={{
                      enter: (direction) => ({
                        y: direction > 0 ? 60 : -60,
                        opacity: 0,
                        scale: 0.98
                      }),
                      center: {
                        y: 0,
                        opacity: 1,
                        scale: 1,
                        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
                      },
                      exit: (direction) => ({
                        y: direction > 0 ? -60 : 60,
                        opacity: 0,
                        scale: 0.98,
                        transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
                      })
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    drag="y"
                    dragConstraints={{ top: 0, bottom: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(e, { offset, velocity }) => {
                      if (offset.y < -50 || velocity.y < -300) {
                        handleNextVideo();
                      } else if (offset.y > 50 || velocity.y > 300) {
                        handlePrevVideo();
                      }
                    }}
                    className="case-yt-card interactive-swipe-card"
                  >
                    <div className="case-yt-thumbnail">
                      <img 
                        src={currentVideo.thumbnail} 
                        alt={currentVideo.title} 
                      />
                      {currentVideo.duration && (
                        <span className="yt-timestamp">{currentVideo.duration}</span>
                      )}
                      
                      {/* Video index dot indicator floating inside thumbnail */}
                      {videos.length > 1 && (
                        <div className="video-dots-indicator">
                          {videos.map((_, dotIdx) => (
                            <span 
                              key={dotIdx}
                              className={`video-dot ${dotIdx === activeVideoIndex ? 'active' : ''}`}
                              onClick={() => {
                                setSlideDirection(dotIdx > activeVideoIndex ? 1 : -1);
                                setActiveVideoIndex(dotIdx);
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="case-yt-info">
                      <h4>{currentVideo.title}</h4>
                      <p className="case-yt-meta">
                        {currentVideo.views} • {currentVideo.timeAgo} • {currentCreator.creator}
                      </p>
                      
                      <div className="case-yt-metric-strip">
                        {currentVideo.badgeGreen && (
                          <span className="metric-badge-green">{currentVideo.badgeGreen}</span>
                        )}
                        {currentVideo.badgeBlue && (
                          <span className="metric-badge-blue">{currentVideo.badgeBlue}</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}

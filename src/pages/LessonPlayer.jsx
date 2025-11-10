import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  SkipBack, 
  SkipForward, 
  Maximize2,
  Minimize2,
  Bookmark,
  Download,
  Share2,
  Heart,
  Clock,
  CheckCircle,
  X,
  ChevronRight,
  ChevronLeft,
  HelpCircle,
  Award,
  Star,
  RotateCcw
} from 'lucide-react';

// Mock lesson data structure
const LESSON_DATA = {
  id: 1,
  title: "Virtual Safari Tour: Lion Kingdom Adventure",
  category: "Kenya Discovery",
  duration: 900, // 15 minutes in seconds
  type: "interactive", // video, audio, interactive, quiz
  difficulty: "Beginner",
  rating: 4.8,
  teacher: {
    name: "Dr. Sarah Mwangi",
    avatar: "👩🏾‍🏫",
    bio: "Wildlife Biologist with 10+ years experience"
  },
  content: {
    videoUrl: "https://example.com/safari-video.mp4",
    thumbnail: "🦁",
    chapters: [
      { time: 0, title: "Introduction to Lions", duration: 120 },
      { time: 120, title: "Pride Structure", duration: 180 },
      { time: 300, title: "Hunting Techniques", duration: 240 },
      { time: 540, title: "Conservation", duration: 180 },
      { time: 720, title: "Quiz Time!", duration: 180 }
    ]
  },
  interactiveElements: [
    { time: 150, type: "quiz", question: "How many lions are typically in a pride?", options: ["5-10", "10-15", "15-20", "20-30"], correct: 1 },
    { time: 400, type: "fact", text: "Lions can run up to 50 mph in short bursts!" },
    { time: 600, type: "interactive", title: "Identify the Lion's Roar", activity: "audio_match" }
  ],
  resources: [
    { type: "pdf", title: "Lion Fact Sheet", url: "#", size: "2.3 MB" },
    { type: "image", title: "Lion Anatomy Chart", url: "#", size: "1.1 MB" },
    { type: "quiz", title: "Post-Lesson Assessment", url: "#", size: "Quick" }
  ]
};

const LessonPlayer = ({ lessonId, onComplete, onExit }) => {
  const [currentLesson, setCurrentLesson] = useState(LESSON_DATA);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [activeInteractive, setActiveInteractive] = useState(null);
  const [userProgress, setUserProgress] = useState({
    completed: false,
    score: 0,
    notes: [],
    bookmarks: [],
    quizAnswers: {}
  });
  const [showNotes, setShowNotes] = useState(false);
  const [currentNote, setCurrentNote] = useState('');
  const [showResources, setShowResources] = useState(false);

  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  // Format time helper
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Video controls
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
    if (newVolume === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      playerRef.current.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  const skipForward = () => {
    handleSeek(Math.min(currentTime + 10, duration));
  };

  const skipBackward = () => {
    handleSeek(Math.max(currentTime - 10, 0));
  };

  // Interactive elements
  const checkInteractiveElements = () => {
    const interactive = currentLesson.interactiveElements.find(
      element => Math.abs(currentTime - element.time) < 2
    );
    
    if (interactive && interactive !== activeInteractive) {
      setActiveInteractive(interactive);
      setIsPlaying(false);
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
  };

  const handleInteractiveComplete = (result = null) => {
    if (result) {
      setUserProgress(prev => ({
        ...prev,
        score: prev.score + (result.correct ? 10 : 0),
        quizAnswers: {
          ...prev.quizAnswers,
          [activeInteractive.time]: result
        }
      }));
    }
    setActiveInteractive(null);
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  // Progress tracking
  const updateProgress = () => {
    const progress = (currentTime / duration) * 100;
    
    // Mark lesson as completed when 95% watched
    if (progress >= 95 && !userProgress.completed) {
      setUserProgress(prev => ({ ...prev, completed: true }));
      onComplete?.({
        lessonId: currentLesson.id,
        score: userProgress.score,
        timeSpent: currentTime
      });
    }
  };

  // Notes and bookmarks
  const addBookmark = () => {
    setUserProgress(prev => ({
      ...prev,
      bookmarks: [...prev.bookmarks, { time: currentTime, note: currentNote || `Bookmark at ${formatTime(currentTime)}` }]
    }));
    setCurrentNote('');
  };

  const addNote = () => {
    if (currentNote.trim()) {
      setUserProgress(prev => ({
        ...prev,
        notes: [...prev.notes, { time: currentTime, text: currentNote, timestamp: new Date() }]
      }));
      setCurrentNote('');
    }
  };

  // Event handlers
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      checkInteractiveElements();
      updateProgress();
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setUserProgress(prev => ({ ...prev, completed: true }));
      onComplete?.({
        lessonId: currentLesson.id,
        score: userProgress.score,
        timeSpent: currentTime
      });
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
    };
  }, [currentTime, duration, activeInteractive]);

  // Auto-hide controls
  useEffect(() => {
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }

    if (isPlaying && showControls) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }

    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying, showControls, currentTime]);

  const showControlsTemporarily = () => {
    setShowControls(true);
  };

  // Interactive Components
  const QuizPopup = ({ quiz }) => (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#6E2C05]">Quick Quiz!</h3>
          <div className="flex items-center gap-2 text-sm text-[#FFD36E] bg-[#FFF8E6] px-2 py-1 rounded-full">
            <Award className="w-4 h-4" />
            +10 points
          </div>
        </div>
        
        <p className="text-gray-700 mb-4">{quiz.question}</p>
        
        <div className="space-y-2 mb-6">
          {quiz.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleInteractiveComplete({ 
                selected: index, 
                correct: index === quiz.correct 
              })}
              className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-[#FFF8E6] hover:border-[#FFD36E] transition-colors"
            >
              {option}
            </button>
          ))}
        </div>
        
        <button
          onClick={() => handleInteractiveComplete()}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Skip for now
        </button>
      </div>
    </div>
  );

  const FactPopup = ({ fact }) => (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6">
        <div className="text-center">
          <div className="w-12 h-12 bg-[#FFE6D0] rounded-full flex items-center justify-center mx-auto mb-4">
            <Star className="w-6 h-6 text-[#FFB27F]" />
          </div>
          <h3 className="text-lg font-bold text-[#6E2C05] mb-2">Did You Know?</h3>
          <p className="text-gray-700 mb-4">{fact.text}</p>
          <button
            onClick={() => handleInteractiveComplete()}
            className="bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-6 py-2 rounded-lg transition-colors"
          >
            Continue Learning
          </button>
        </div>
      </div>
    </div>
  );

  const ProgressBar = () => (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div 
        className="h-2 rounded-full bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] transition-all duration-200"
        style={{ width: `${(currentTime / duration) * 100}%` }}
      ></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Main Player Container */}
      <div 
        ref={playerRef}
        className={`relative bg-black ${isFullscreen ? 'fixed inset-0 z-50' : 'min-h-screen'}`}
        onMouseMove={showControlsTemporarily}
        onTouchStart={showControlsTemporarily}
      >
        {/* Video Player */}
        <div className="relative w-full h-0 pb-[56.25%]"> {/* 16:9 aspect ratio */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full"
            poster={`https://placehold.co/800x450/333/fff?text=${currentLesson.content.thumbnail}+${currentLesson.title}`}
            onClick={togglePlay}
          >
            <source src={currentLesson.content.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Loading Spinner */}
          {isPlaying && currentTime === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFD36E]"></div>
            </div>
          )}

          {/* Play/Pause Overlay */}
          {!isPlaying && currentTime > 0 && (
            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/20"
            >
              <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
            </button>
          )}

          {/* Controls Overlay */}
          {showControls && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              {/* Progress Bar */}
              <div className="mb-4">
                <ProgressBar />
                <div className="flex justify-between text-sm text-gray-300 mt-1">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button onClick={skipBackward} className="p-2 hover:bg-white/10 rounded-full">
                    <SkipBack className="w-5 h-5" />
                  </button>
                  
                  <button onClick={togglePlay} className="p-3 bg-white/20 hover:bg-white/30 rounded-full">
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                  </button>
                  
                  <button onClick={skipForward} className="p-2 hover:bg-white/10 rounded-full">
                    <SkipForward className="w-5 h-5" />
                  </button>

                  {/* Volume Control */}
                  <div className="flex items-center gap-2">
                    <button onClick={toggleMute} className="p-2 hover:bg-white/10 rounded-full">
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                      className="w-20 accent-[#FFD36E]"
                    />
                  </div>

                  <span className="text-sm bg-white/20 px-2 py-1 rounded">
                    {playbackRate}x
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <button onClick={addBookmark} className="p-2 hover:bg-white/10 rounded-full">
                    <Bookmark className="w-5 h-5" />
                  </button>
                  <button onClick={() => setShowNotes(true)} className="p-2 hover:bg-white/10 rounded-full">
                    📝
                  </button>
                  <button onClick={() => setShowResources(true)} className="p-2 hover:bg-white/10 rounded-full">
                    📚
                  </button>
                  <button onClick={toggleFullscreen} className="p-2 hover:bg-white/10 rounded-full">
                    {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Lesson Info Sidebar */}
        {!isFullscreen && (
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
            <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 max-w-md">
              <button 
                onClick={onExit}
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white mb-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Back to Lessons
              </button>
              <h1 className="text-xl font-bold text-white">{currentLesson.title}</h1>
              <p className="text-gray-300 text-sm">{currentLesson.category} • {currentLesson.difficulty}</p>
              
              <div className="flex items-center gap-4 mt-3 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span>{currentLesson.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>{formatTime(duration)}</span>
                </div>
                {userProgress.completed && (
                  <div className="flex items-center gap-1 text-green-400">
                    <CheckCircle className="w-4 h-4" />
                    <span>Completed</span>
                  </div>
                )}
              </div>

              {/* Teacher Info */}
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-700">
                <div className="w-10 h-10 bg-[#FFE6D0] rounded-full flex items-center justify-center text-lg">
                  {currentLesson.teacher.avatar}
                </div>
                <div>
                  <div className="font-semibold text-white">{currentLesson.teacher.name}</div>
                  <div className="text-xs text-gray-400">{currentLesson.teacher.bio}</div>
                </div>
              </div>
            </div>

            {/* Progress Stats */}
            <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-[#FFD36E]">{userProgress.score}</div>
              <div className="text-xs text-gray-300">Points Earned</div>
              <ProgressBar />
              <div className="text-xs text-gray-400 mt-1">
                {Math.round((currentTime / duration) * 100)}% Complete
              </div>
            </div>
          </div>
        )}

        {/* Chapters Timeline */}
        {!isFullscreen && (
          <div className="absolute bottom-20 left-4 right-4">
            <div className="flex gap-1">
              {currentLesson.content.chapters.map((chapter, index) => (
                <button
                  key={index}
                  onClick={() => handleSeek(chapter.time)}
                  className={`flex-1 h-1 rounded-full transition-all ${
                    currentTime >= chapter.time ? 'bg-[#FFD36E]' : 'bg-gray-600'
                  } ${currentTime >= chapter.time && currentTime < chapter.time + chapter.duration ? 'h-2' : ''}`}
                  title={chapter.title}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Notes Panel */}
      {showNotes && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-bold text-[#6E2C05]">My Notes & Bookmarks</h3>
              <button onClick={() => setShowNotes(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            
            <div className="p-6">
              {/* Add New Note */}
              <div className="mb-6">
                <textarea
                  value={currentNote}
                  onChange={(e) => setCurrentNote(e.target.value)}
                  placeholder="Add a note at the current time..."
                  className="w-full p-3 border border-gray-200 rounded-lg resize-none"
                  rows="3"
                />
                <div className="flex gap-2 mt-2">
                  <button 
                    onClick={addNote}
                    disabled={!currentNote.trim()}
                    className="flex-1 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold py-2 rounded-lg disabled:opacity-50"
                  >
                    Add Note
                  </button>
                  <button 
                    onClick={addBookmark}
                    className="flex-1 border border-[#FFD36E] text-[#8C4D26] font-semibold py-2 rounded-lg hover:bg-[#FFF8E6]"
                  >
                    Add Bookmark
                  </button>
                </div>
              </div>

              {/* Existing Notes & Bookmarks */}
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {userProgress.notes.map((note, index) => (
                  <div key={index} className="p-3 bg-[#FFF8E6] rounded-lg">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{formatTime(note.time)}</span>
                      <span>{new Date(note.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-gray-800">{note.text}</p>
                  </div>
                ))}
                
                {userProgress.bookmarks.map((bookmark, index) => (
                  <div key={index} className="p-3 bg-[#F0F9FF] rounded-lg flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600">{formatTime(bookmark.time)}</div>
                      <p className="text-gray-800">{bookmark.note}</p>
                    </div>
                    <button 
                      onClick={() => handleSeek(bookmark.time)}
                      className="text-[#FFD36E] hover:text-[#FFC94D]"
                    >
                      <Play className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resources Panel */}
      {showResources && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-lg font-bold text-[#6E2C05]">Lesson Resources</h3>
              <button onClick={() => setShowResources(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="space-y-3">
                {currentLesson.resources.map((resource, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#FFE6D0] rounded-lg flex items-center justify-center">
                        {resource.type === 'pdf' ? '📄' : resource.type === 'image' ? '🖼️' : '❓'}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800">{resource.title}</div>
                        <div className="text-sm text-gray-600">{resource.size}</div>
                      </div>
                    </div>
                    <button className="text-[#FFD36E] hover:text-[#FFC94D]">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Popups */}
      {activeInteractive && (
        <>
          {activeInteractive.type === 'quiz' && <QuizPopup quiz={activeInteractive} />}
          {activeInteractive.type === 'fact' && <FactPopup fact={activeInteractive} />}
          {/* Add more interactive types as needed */}
        </>
      )}
    </div>
  );
};

export default LessonPlayer;
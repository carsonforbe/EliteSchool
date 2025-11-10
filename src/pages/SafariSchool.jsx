import React, { useState, useEffect } from "react";
import { Link, useNavigate } from 'react-router-dom';
import { 
  Play, 
  BookOpen, 
  Award, 
  Users, 
  Clock, 
  Crown,
  Star, 
  ChevronRight, 
  Volume2,
  Download,
  Share2,
  Heart,
  Calendar,
  MapPin,
  Trophy,
  Lock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Target,
  Gem,
  Pocket,
  Scroll,
  Feather,
  Wine,
  Globe,
  Briefcase
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const EliteAcademy = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [featuredLessons, setFeaturedLessons] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [userProgress, setUserProgress] = useState(null);
  const [learningStats, setLearningStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [playingAudio, setPlayingAudio] = useState(false);

  const { user, api, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Fetch all data from API
  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!isAuthenticated) {
        navigate("/login");
        return;
      }

      setLoading(true);
      setError("");
      
      try {
        // Fetch categories with enrollment status
        const categoriesResponse = await api.get("/api/categories/");
        const categoriesData = categoriesResponse.data;
        
        // Fetch user progress
        const progressResponse = await api.get("/api/progress/courses/");
        const progressData = progressResponse.data;
        
        // Merge data
        const categoriesWithProgress = categoriesData.map(category => {
          const categoryProgress = progressData.find(p => p.category === category.id);
          return {
            ...category,
            progress: categoryProgress ? categoryProgress.progress_percentage : 0,
            enrolled: categoryProgress ? true : false,
            total_lessons: categoryProgress ? categoryProgress.total_lessons : category.lessons_count,
            completed_lessons: categoryProgress ? categoryProgress.completed_lessons : 0
          };
        });
        
        setCategories(categoriesWithProgress);

        // Fetch featured lessons
        const lessonsResponse = await api.get("/api/lessons/?ordering=-students&limit=6");
        setFeaturedLessons(lessonsResponse.data.results || lessonsResponse.data);

        // Fetch learning stats
        const statsResponse = await api.get("/api/progress/overview/");
        setLearningStats(statsResponse.data);

        // Fetch recent activity
        const activityResponse = await api.get("/api/progress/activity/7/");
        setRecentActivity(activityResponse.data);

      } catch (err) {
        console.error("Error fetching academy data:", err);
        setError("The concierge is temporarily unavailable. Please try again.");
        
        // Fallback data
        setFallbackData();
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [api, isAuthenticated, navigate]);

  // Fallback data
  const setFallbackData = () => {
    const fallbackCategories = [
      {
        id: 1,
        name: "The Art of Diplomacy",
        description: "Master the subtle craft of influence, negotiation, and global affairs.",
        icon: "🌹",
        color: "from-[#0f172a] to-[#1e293b]",
        text_color: "text-[#e2e8f0]",
        lessons_count: 18,
        progress: 88,
        enrolled: true,
        unlocked: true
      },
      {
        id: 2,
        name: "Private Wealth Mastery",
        description: "Strategies of legacy families, asset protection, and discreet finance.",
        icon: "💎",
        color: "from-[#1e293b] to-[#334155]",
        text_color: "text-[#cbd5e1]",
        lessons_count: 12,
        progress: 62,
        enrolled: true,
        unlocked: true
      }
    ];

    const fallbackStats = {
      total_courses_enrolled: 3,
      total_courses_completed: 1,
      total_lessons_completed: 24,
      total_time_spent: 1080,
      current_streak: 14,
      longest_streak: 42,
      average_quiz_score: 96.8
    };

    setCategories(fallbackCategories);
    setLearningStats(fallbackStats);
    setFeaturedLessons([]);
    setRecentActivity([]);
  };

  const enrollInCategory = async (categoryId) => {
    try {
      await api.post(`/api/enroll/${categoryId}/`);
      
      setCategories(prev => prev.map(cat => 
        cat.id === categoryId ? { ...cat, enrolled: true, progress: 0 } : cat
      ));
      
    } catch (err) {
      console.error("Error enrolling:", err);
      setError("Access temporarily restricted. Please try again.");
    }
  };

  const beginLesson = async (lessonSlug) => {
    try {
      await api.post(`/api/progress/lessons/${lessonSlug}/start/`);
      
      navigate("/lesson-player", { 
        state: { lessonSlug } 
      });
    } catch (err) {
      console.error("Error beginning lesson:", err);
      setError("Session could not be initiated. Please retry.");
    }
  };

  const toggleAudio = () => {
    setPlayingAudio(!playingAudio);
  };

  const shareAchievement = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Elite Academy Achievement',
        text: `Maintaining a ${learningStats?.current_streak || 0}-day mastery streak at Elite Academy. ${learningStats?.total_lessons_completed || 0} lessons completed with distinction.`,
        url: window.location.href,
      });
    } else {
      alert(`Elite Academy: ${learningStats?.current_streak || 0}-day streak. ${learningStats?.total_lessons_completed || 0} lessons mastered.`);
    }
  };

  const ProgressBar = ({ progress, color = "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b]" }) => (
    <div className="w-full bg-[#1e293b] rounded-full h-1.5 border border-[#334155]">
      <div 
        className={`h-1.5 rounded-full ${color} transition-all duration-700 shadow-sm`}
        style={{ width: `${progress}%` }}
      >
        <div className="h-full w-full bg-gradient-to-r from-transparent via-white to-transparent opacity-20"></div>
      </div>
    </div>
  );

  const CategoryCard = ({ category }) => (
    <div
      className={`bg-gradient-to-b from-[#0f172a] to-[#1e293b] rounded-xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border ${
        category.unlocked ? 'border-[#fbbf24]' : 'border-[#334155] opacity-75'
      } relative overflow-hidden`}
      onClick={() => category.unlocked && setSelectedCategory(category)}
    >
      {/* Subtle gold accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-50"></div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-5">
          <div className={`flex items-center justify-center w-20 h-20 rounded-lg bg-gradient-to-b ${category.color} mx-auto border-2 border-[#fbbf24] shadow-lg`}>
            <span className="text-3xl">{category.icon}</span>
          </div>
          {!category.unlocked && (
            <Lock className="w-5 h-5 text-[#64748b]" />
          )}
        </div>

        <div className="text-center">
          <div className={`font-serif text-xl ${category.text_color} mb-2 tracking-wide`}>{category.name}</div>
          <div className="text-xs text-[#94a3b8] mb-4 font-light italic line-clamp-2">{category.description}</div>

          <div className="flex justify-between items-center text-xs mb-3">
            <span className="text-[#94a3b8] font-light">{category.lessons_count || category.total_lessons} Sessions</span>
            {category.enrolled && (
              <span className="font-medium text-[#fbbf24]">{category.progress}% Complete</span>
            )}
          </div>

          {category.enrolled ? (
            <>
              <ProgressBar progress={category.progress} />
              <button className="mt-4 w-full text-sm bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-4 py-2 rounded-lg transition-all font-medium tracking-wide border border-[#fbbf24]">
                <Gem className="inline w-4 h-4 mr-1" />
                Continue Studies
              </button>
            </>
          ) : category.unlocked ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                enrollInCategory(category.id);
              }}
              className="mt-4 w-full text-sm bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-4 py-2 rounded-lg transition-all font-medium tracking-wide border border-[#fbbf24]"
            >
              <Scroll className="inline w-4 h-4 mr-1" />
              Request Access
            </button>
          ) : (
            <div className="mt-4 text-xs text-[#64748b] italic">Prior credentials required</div>
          )}
        </div>
      </div>
    </div>
  );

  const LessonCard = ({ lesson }) => (
    <div className="flex items-center gap-6 p-6 rounded-xl bg-gradient-to-b from-[#0f172a] to-[#1e293b] shadow-xl hover:shadow-2xl transition-all duration-300 border border-[#334155] relative overflow-hidden">
      {/* Gold trim */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-30"></div>

      <div className={`w-28 h-28 rounded-xl ${lesson.color || 'bg-gradient-to-b from-[#1e293b] to-[#334155]'} flex items-center justify-center relative border-2 border-[#fbbf24] shadow-lg`}>
        <span className="text-5xl">{lesson.thumbnail || '📜'}</span>
        {lesson.completed && (
          <div className="absolute -top-2 -right-2 bg-[#fbbf24] rounded-full p-1.5 border-2 border-[#f59e0b]">
            <CheckCircle className="w-5 h-5 text-[#0f172a]" />
          </div>
        )}
      </div>

      <div className="flex-1 relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-serif text-[#e2e8f0] text-lg tracking-wide">{lesson.title}</h4>
            <p className="text-sm text-[#94a3b8] italic">{lesson.subtitle}</p>
          </div>
          {lesson.has_audio && (
            <button
              onClick={toggleAudio}
              className={`p-2 rounded-full border transition-all ${
                playingAudio ? 'bg-[#fbbf24] border-[#fbbf24]' : 'bg-[#1e293b] border-[#64748b]'
              }`}
            >
              <Volume2 className="w-5 h-5 text-[#e2e8f0]" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-6 text-sm text-[#94a3b8] mb-4 font-light">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#fbbf24]" />
            {lesson.duration} min
          </div>
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-[#fbbf24]" />
            {lesson.rating || 5.0}
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#94a3b8]" />
            {(lesson.students || 0).toLocaleString()}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className={`text-xs px-3 py-1 rounded-full border font-medium tracking-wide ${
            lesson.difficulty === 'beginner' ? 'bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]' :
            lesson.difficulty === 'intermediate' ? 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]' :
            'bg-[#d97706]/10 text-[#d97706] border-[#d97706]'
          }`}>
            {lesson.difficulty ? lesson.difficulty.charAt(0).toUpperCase() + lesson.difficulty.slice(1) : 'Advanced'}
          </span>

          <button
            onClick={() => beginLesson(lesson.slug)}
            className="flex items-center gap-2 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] text-sm font-medium px-5 py-2.5 rounded-lg transition-all tracking-wide border border-[#fbbf24]"
          >
            {lesson.completed ? 'Review' : 'Begin'}
            <Play className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  const MemberStatsCard = () => (
    <div className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] rounded-xl p-8 shadow-2xl border border-[#fbbf24] relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-[#fbbf24] via-transparent to-[#f59e0b] blur-3xl"></div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-serif text-[#e2e8f0] tracking-wide">
              Welcome, {user?.first_name || user?.username || 'Member'}
            </h3>
            <p className="text-sm text-[#94a3b8] italic">Your legacy in progress</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-serif text-[#fbbf24] flex items-center gap-2">
              <Gem className="w-7 h-7" />
              {learningStats?.current_streak || 0}
            </div>
            <div className="text-xs text-[#94a3b8] italic">Day Streak</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="text-center bg-[#1e293b] rounded-lg p-4 border border-[#334155]">
            <div className="text-2xl font-serif text-[#e2e8f0]">{learningStats?.total_courses_enrolled || 0}</div>
            <div className="text-xs text-[#94a3b8] italic">Programs</div>
          </div>
          <div className="text-center bg-[#1e293b] rounded-lg p-4 border border-[#334155]">
            <div className="text-2xl font-serif text-[#e2e8f0]">{learningStats?.total_lessons_completed || 0}</div>
            <div className="text-xs text-[#94a3b8] italic">Lessons</div>
          </div>
          <div className="text-center bg-[#1e293b] rounded-lg p-4 border border-[#334155]">
            <div className="text-2xl font-serif text-[#e2e8f0]">{Math.round(learningStats?.total_time_spent / 60) || 0}h</div>
            <div className="text-xs text-[#94a3b8] italic">Study Time</div>
          </div>
          <div className="text-center bg-[#1e293b] rounded-lg p-4 border border-[#334155]">
            <div className="text-2xl font-serif text-[#fbbf24]">{learningStats?.average_quiz_score || 0}%</div>
            <div className="text-xs text-[#94a3b8] italic">Avg. Score</div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={shareAchievement}
            className="flex-1 flex items-center justify-center gap-2 bg-[#1e293b] border border-[#fbbf24] text-[#fbbf24] py-3 rounded-lg text-sm font-medium tracking-wide hover:bg-[#fbbf24]/10 transition-all"
          >
            <Share2 className="w-4 h-4" />
            Share Achievement
          </button>
          <button
            onClick={() => navigate("/progress")}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] py-3 rounded-lg text-sm font-medium tracking-wide hover:from-[#f59e0b] hover:to-[#d97706] transition-all border border-[#fbbf24]"
          >
            <BarChart3 className="w-4 h-4" />
            View Portfolio
          </button>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#fbbf24] border-t-transparent mx-auto"></div>
          <p className="mt-6 text-[#94a3b8] font-serif text-xl italic">Preparing your private study...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155] text-[#e2e8f0] font-light p-4">
      {/* Private Club Header */}
      <header className="max-w-7xl mx-auto flex items-center justify-between gap-8 mb-10">
        <div className="flex items-center gap-5">
          <div className="text-3xl font-serif bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] bg-clip-text text-transparent tracking-widest">
            ELITE ACADEMY
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] px-3 py-1 rounded-full font-medium tracking-wider">
            <Trophy className="w-4 h-4" />
            <span>By Invitation Only</span>
          </div>
        </div>

        <nav className="hidden md:flex gap-1 text-[#94a3b8] bg-[#1e293b]/80 backdrop-blur-sm rounded-xl p-1 border border-[#334155]">
          {[
            { name: "lounge", path: "/" },
            { name: "library", path: "/videos"},
            { name: "curriculum", path: "/courses" },
            { name: "concierge", path: "/subscription" },
            { name: "vault", path: "/profile" },
          ].map(({ name, path }) => (
            <Link
              key={name}
              to={path}
              onClick={() => setActiveTab(name)}
              className={`px-5 py-2 rounded-lg capitalize transition-all duration-300 font-medium tracking-wide ${
                activeTab === name
                  ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] shadow-sm"
                  : "hover:bg-[#334155] hover:text-[#e2e8f0]"
              }`}
            >
              {name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/subscription')}
            className="p-3 text-[#94a3b8] hover:text-[#fbbf24] hover:bg-[#1e293b] rounded-lg transition-all border border-[#334155]"
            title="Concierge"
          >
            <Crown className="w-6 h-6" />
          </button>
          <button className="p-3 text-[#94a3b8] hover:text-[#fbbf24] hover:bg-[#1e293b] rounded-lg transition-all border border-[#334155]">
            <Heart className="w-6 h-6" />
          </button>
          <button className="p-3 text-[#94a3b8] hover:text-[#fbbf24] hover:bg-[#1e293b] rounded-lg transition-all border border-[#334155]">
            <Download className="w-6 h-6" />
          </button>
          <div className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] font-medium px-5 py-3 rounded-lg flex items-center gap-3 border border-[#fbbf24]">
            <Pocket className="w-5 h-5" />
            <span className="font-serif">{user?.first_name || user?.username || 'Member'}</span>
            <div className="w-2 h-2 bg-[#fbbf24] rounded-full animate-pulse"></div>
          </div>
        </div>
      </header>

      {error && (
        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex items-center gap-3 bg-[#1e293b] border border-[#fbbf24] text-[#fbbf24] px-5 py-4 rounded-xl font-medium italic">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
            <button
              onClick={() => setError("")}
              className="ml-auto text-[#fbbf24] hover:text-[#f59e0b] text-xl"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto space-y-12">
        {/* Private Study Banner */}
        <section className="flex flex-col lg:flex-row items-center gap-10 bg-gradient-to-r from-[#1e293b] to-[#0f172a] rounded-2xl p-10 shadow-2xl border border-[#fbbf24] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-50"></div>

          <div className="flex-1">
            <div className="flex items-center gap-3 text-sm text-[#fbbf24] font-medium tracking-widest mb-3">
              <Feather className="w-5 h-5" />
              CURATED KNOWLEDGE VAULT
            </div>
            <h1 className="text-[#e2e8f0] text-5xl lg:text-6xl font-serif leading-tight tracking-widest">
              ELITE ACADEMY<br />PRIVATE CURRICULUM
            </h1>
            <p className="text-[#94a3b8] text-lg mt-5 mb-8 italic font-light">
              A sanctuary for the discerning mind. Master the arts of influence, wealth, culture, and legacy
              through exclusive, invitation-only instruction.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-3 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] font-medium px-8 py-4 rounded-lg transition-all tracking-widest border border-[#fbbf24]">
                <Play className="w-6 h-6" />
                <Link to="/courses">Begin Studies</Link>
              </button>
              <button
                onClick={() => navigate("/courses")}
                className="flex items-center gap-3 bg-[#1e293b] border border-[#fbbf24] text-[#fbbf24] font-medium px-8 py-4 rounded-lg hover:bg-[#fbbf24]/10 transition-all tracking-widest"
              >
                Explore Curriculum
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-96">
            <div className="relative">
              <svg viewBox="0 0 400 260" className="w-full h-auto rounded-xl overflow-hidden shadow-2xl border border-[#fbbf24]">
                <defs>
                  <linearGradient id="marble" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#1e293b" />
                    <stop offset="1" stopColor="#0f172a" />
                  </linearGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#marble)" rx="16" />
                <g transform="translate(0,12)">
                  <ellipse cx="200" cy="220" rx="260" ry="40" fill="#334155" />
                  <g transform="translate(24,8)">
                    {/* Leather-bound book */}
                    <rect x="60" y="120" width="120" height="80" rx="8" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
                    <rect x="70" y="130" width="100" height="60" rx="4" fill="#334155" />
                    <text x="120" y="165" textAnchor="middle" fill="#fbbf24" fontSize="12" fontFamily="serif" fontWeight="bold">ELITE</text>
                    <circle cx="280" cy="60" r="28" fill="#fbbf24" />
                  </g>
                </g>
              </svg>

              {/* Member counter */}
              <div className="absolute bottom-5 left-5 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] rounded-lg p-4 shadow-2xl border border-[#fbbf24]">
                <div className="text-sm text-[#0f172a] font-medium tracking-widest">Active Members</div>
                <div className="font-serif text-2xl text-[#0f172a]">847+</div>
              </div>
            </div>
          </div>
        </section>

        {/* Member Stats */}
        <MemberStatsCard />

        {/* Study Programs */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-serif text-[#e2e8f0] tracking-widest">Study Programs</h2>
            <button
              onClick={() => navigate("/courses")}
              className="flex items-center gap-2 text-[#fbbf24] text-sm font-medium tracking-widest hover:text-[#f59e0b] transition-all"
            >
              Full Catalog
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {categories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-[#64748b] italic">
              No programs currently available. Please check back.
            </div>
          )}
        </section>

        {/* Featured Sessions */}
        <section className="bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-2xl p-8 shadow-2xl border border-[#334155]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-serif text-[#fbbf24] mb-2 tracking-widest">Featured Sessions</h3>
              <p className="text-[#94a3b8] italic">Most requested private instruction</p>
            </div>
            <div className="flex items-center gap-5">
              <span className="text-sm text-[#94a3b8] italic">
                {featuredLessons.length} Available
              </span>
              <select className="bg-[#1e293b] border border-[#64748b] rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0] font-light">
                <option>Most Exclusive</option>
                <option>Recently Added</option>
                <option>Level of Prestige</option>
              </select>
            </div>
          </div>

          {featuredLessons.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-[#64748b] italic">
              No sessions available. Explore programs above.
            </div>
          )}
        </section>

        {/* Recent Activity & Goals */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Activity Log */}
          <div className="lg:col-span-2 bg-[#1e293b] rounded-xl p-7 shadow-2xl border border-[#334155]">
            <h3 className="text-xl font-serif text-[#fbbf24] mb-6 tracking-widest">Recent Activity</h3>
            {recentActivity.length > 0 ? (
              <div className="space-y-5">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center gap-5 p-4 hover:bg-[#334155] rounded-lg transition-all border border-[#334155]">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border ${
                      activity.activity_type === 'completed' ? 'bg-[#fbbf24] text-[#0f172a] border-[#fbbf24]' : 'bg-[#1e293b] text-[#94a3b8] border-[#64748b]'
                    }`}>
                      {activity.activity_type === 'completed' ? <CheckCircle className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-serif text-[#e2e8f0] tracking-wide">{activity.lesson_title || 'Private Session'}</div>
                      <div className="text-sm text-[#94a3b8] italic">{activity.time_spent || 0} minutes</div>
                    </div>
                    <div className="text-sm text-[#94a3b8] italic">
                      {new Date(activity.date).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-[#64748b] italic">
                No recent activity. Begin your studies.
              </div>
            )}
          </div>

          {/* Legacy Goals */}
          <div className="bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-xl p-7 shadow-2xl border border-[#fbbf24]">
            <h3 className="text-xl font-serif text-[#fbbf24] mb-6 tracking-widest">Legacy Objectives</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-3 font-light italic">
                  <span className="text-[#94a3b8]">Daily Study</span>
                  <span className="text-[#e2e8f0]">
                    {Math.round((learningStats?.total_time_spent || 0) / 7)}/60 min
                  </span>
                </div>
                <ProgressBar progress={((learningStats?.total_time_spent || 0) / 7 / 60) * 100} />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-3 font-light italic">
                  <span className="text-[#94a3b8]">Weekly Sessions</span>
                  <span className="text-[#e2e8f0]">
                    {Math.round((learningStats?.total_lessons_completed || 0) / 4)}/5
                  </span>
                </div>
                <ProgressBar progress={((learningStats?.total_lessons_completed || 0) / 4 / 5) * 100} />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-3 font-light italic">
                  <span className="text-[#94a3b8]">Program Completion</span>
                  <span className="text-[#e2e8f0]">
                    {learningStats?.total_courses_completed || 0}/{learningStats?.total_courses_enrolled || 0}
                  </span>
                </div>
                <ProgressBar progress={((learningStats?.total_courses_completed || 0) / (learningStats?.total_courses_enrolled || 1)) * 100} />
              </div>

              <button
                onClick={() => navigate("/progress")}
                className="w-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] font-medium py-4 rounded-lg transition-all tracking-widest mt-6 flex items-center justify-center gap-3 border border-[#fbbf24]"
              >
                <Target className="w-5 h-5" />
                Set Objectives
              </button>
            </div>
          </div>
        </section>

        {/* Accredited Standard */}
        <footer className="flex flex-col lg:flex-row items-center justify-between gap-8 bg-gradient-to-r from-[#1e293b] to-[#0f172a] rounded-2xl p-8 shadow-2xl border border-[#334155]">
          <div>
            <div className="font-serif text-[#fbbf24] text-xl mb-3 tracking-widest">ACCREDITED CURRICULUM</div>
            <p className="text-[#94a3b8] text-sm italic">
              Recognized by leading institutions and legacy families worldwide
            </p>
          </div>

          <div className="flex items-center gap-5">
            {["Harvard", "Oxford", "Yale", "Sorbonne", "ETH", "Imperial"].map((inst) => (
              <div key={inst} className="text-center">
                <div className="w-14 h-10 bg-gradient-to-b from-[#334155] to-[#1e293b] rounded shadow-lg mb-2 flex items-center justify-center text-xs font-serif text-[#fbbf24] border border-[#fbbf24]">
                  {inst.slice(0, 3)}
                </div>
                <div className="text-xs text-[#94a3b8] italic">{inst}</div>
              </div>
            ))}
          </div>
        </footer>
      </main>

      {/* Mobile Navigation */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 md:hidden">
        <nav className="flex gap-1 bg-[#1e293b]/90 backdrop-blur-sm rounded-2xl p-2 shadow-2xl border border-[#334155]">
          {["lounge", "curriculum", "concierge", "vault"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 rounded-xl capitalize text-sm transition-all font-medium tracking-widest border ${
                activeTab === tab
                  ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] border-[#fbbf24]"
                  : "text-[#94a3b8] hover:text-[#fbbf24] border-transparent"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default EliteAcademy;

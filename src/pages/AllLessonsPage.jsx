import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Grid,
  List,
  Lock,
  Play,
  BookOpen,
  Volume2,
  Star,
  Users,
  Clock,
  Heart,
  ChevronRight,
  CheckCircle,
  Filter,
  X,
  Share2,
  Download,
  Award,
  Target,
  Sparkles,
  Crown
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                             ELITE THEME CONSTANTS                          */
/* -------------------------------------------------------------------------- */
const ELITE = {
  bg: "bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155]",
  card: "bg-gradient-to-b from-[#0f172a] to-[#1e293b] backdrop-blur-sm border border-[#334155]",
  primary: "from-[#fbbf24] to-[#f59e0b]",
  primaryHover: "from-[#f59e0b] to-[#d97706]",
  accent: "text-[#fbbf24]",
  text: "text-[#e2e8f0]",
  textMuted: "text-[#94a3b8]",
  textLight: "text-[#64748b]",
  success: "text-[#fbbf24]",
  warning: "text-[#f59e0b]",
  danger: "text-[#ef4444]",
};

/* -------------------------------------------------------------------------- */
/*                               REUSABLE COMPONENTS                          */
/* -------------------------------------------------------------------------- */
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

const StatCard = ({ value, label, icon: Icon, color = "text-[#fbbf24]" }) => {
  return (
    <div className={`${ELITE.card} text-center p-4 rounded-xl shadow-xl border border-[#fbbf24]`}>
      <div className={`text-2xl font-serif ${color} mb-1 tracking-wide`}>{value}</div>
      <div className={`text-xs ${ELITE.textMuted} flex items-center justify-center gap-1 font-medium uppercase tracking-wider`}>
        {Icon && <Icon className="w-3 h-3" />}
        {label}
      </div>
    </div>
  );
};

const FilterSection = ({ title, value, onChange, options, className = "" }) => (
  <div className={className}>
    <label className={`block text-sm font-medium ${ELITE.textMuted} mb-2 uppercase tracking-wider`}>{title}</label>
    <select
      value={value}
      onChange={onChange}
      className={`w-full px-4 py-2.5 ${ELITE.card} border border-[#fbbf24] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] transition-all font-medium ${ELITE.text}`}
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
  </div>
);

/* -------------------------------------------------------------------------- */
/*                               MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */
const AllLessonsPage = () => {
  const navigate = useNavigate();

  // State
  const [categories, setCategories] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [cbcCourses, setCbcCourses] = useState([]);
  const [favoriteLessons, setFavoriteLessons] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("popular");
  const [playingAudio, setPlayingAudio] = useState(false);
  const [activeTab, setActiveTab] = useState("lessons");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCbcGrade, setSelectedCbcGrade] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [progressFilter, setProgressFilter] = useState("all");

  // Computed
  const enrolledCount = useMemo(() => lessons.filter(l => l.enrolled).length, [lessons]);
  const completedCount = useMemo(() => lessons.filter(l => l.completed).length, [lessons]);
  const lockedCount = useMemo(() => lessons.filter(l => l.locked).length, [lessons]);
  const favoriteCount = favoriteLessons.size;

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const searchLower = searchTerm.trim().toLowerCase();
      const matchesSearch = !searchLower ||
        lesson.title.toLowerCase().includes(searchLower) ||
        (lesson.subtitle && lesson.subtitle.toLowerCase().includes(searchLower)) ||
        (lesson.tags && lesson.tags.some(tag => tag.toLowerCase().includes(searchLower)));
      const matchesCategory = selectedCategory === "all" || String(lesson.categoryId) === String(selectedCategory);
      const matchesDifficulty = difficultyFilter === "all" || lesson.difficulty?.toLowerCase() === difficultyFilter.toLowerCase();
      const matchesStatus = statusFilter === "all" || (
        statusFilter === "enrolled" ? lesson.enrolled :
        statusFilter === "completed" ? lesson.completed :
        statusFilter === "locked" ? lesson.locked : true
      );
      const matchesProgress = progressFilter === "all" || (
        progressFilter === "in-progress" ? lesson.enrolled && !lesson.completed :
        progressFilter === "not-started" ? !lesson.enrolled : true
      );
      return matchesSearch && matchesCategory && matchesDifficulty && matchesStatus && matchesProgress;
    });
  }, [lessons, searchTerm, selectedCategory, difficultyFilter, statusFilter, progressFilter]);

  const sortedLessons = useMemo(() => {
    return [...filteredLessons].sort((a, b) => {
      switch (sortBy) {
        case "popular": return (b.students || 0) - (a.students || 0);
        case "rating": return (b.rating || 0) - (a.rating || 0);
        case "duration": return (parseInt(a.duration) || 0) - (parseInt(b.duration) || 0);
        case "newest": return (b.new ? 1 : 0) - (a.new ? 1 : 0);
        case "alphabetical": return a.title.localeCompare(b.title);
        case "favorites": return (favoriteLessons.has(b.id) ? 1 : 0) - (favoriteLessons.has(a.id) ? 1 : 0);
        default: return 0;
      }
    });
  }, [filteredLessons, sortBy, favoriteLessons]);

  const filteredCbcCourses = useMemo(() => {
    return selectedCbcGrade === "all" ? cbcCourses : cbcCourses.filter(course => course.grade === selectedCbcGrade);
  }, [cbcCourses, selectedCbcGrade]);

  // Navigation
  const openCourse = (category) => navigate(`/courses/${category.id}`);
  const openCbcCourse = (course) => navigate(`/cbc/courses/${course.id}`);
  const toggleFavorite = (lessonId, e) => {
    e?.stopPropagation();
    setFavoriteLessons(prev => {
      const newFavorites = new Set(prev);
      newFavorites.has(lessonId) ? newFavorites.delete(lessonId) : newFavorites.add(lessonId);
      localStorage.setItem("FAVORITE_LESSONS", JSON.stringify([...newFavorites]));
      return newFavorites;
    });
  };
  const shareLesson = (lesson, e) => {
    e?.stopPropagation();
    const url = `${window.location.origin}/courses/${lesson.categoryId}/lessons/${lesson.slug}`;
    if (navigator.share) {
      navigator.share({ title: lesson.title, text: lesson.subtitle, url });
    } else {
      navigator.clipboard.writeText(url);
      alert("Link copied!");
    }
  };

  const startLesson = (lessonId) => {
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson?.locked) return;
    navigate(`/lesson-player`, { state: { lessonSlug: lesson.slug } });
  };

  // Category Card
  const API_BASE_URL = "http://127.0.0.1/api";
  const CategoryCard = ({ category }) => {
    const [enrolling, setEnrolling] = useState(false);
    const handleEnroll = async () => {
      setEnrolling(true);
      try {
        const token = localStorage.getItem("access");
        const res = await fetch(`${API_BASE_URL}/courses/${category.id}/enroll/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (res.ok) {
          category.enrolled = true;
          alert("Enrolled successfully!");
          navigate(`/courses/${category.id}`);
        } else {
          alert(`Failed: ${data?.error || 'Unknown error'}`);
        }
      } catch (err) {
        console.error(err);
        alert("Enrollment failed.");
      } finally {
        setEnrolling(false);
      }
    };

    return (
      <div className={`${ELITE.card} rounded-xl shadow-xl border border-[#fbbf24] p-6 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative overflow-hidden`}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-50"></div>
        <div className="flex items-center gap-4 mb-4 relative z-10">
          <span className="text-3xl">{category.icon}</span>
          <div>
            <h3 className="text-lg font-serif ${ELITE.accent} tracking-wide">{category.title}</h3>
            <div className={`text-xs ${ELITE.textMuted} font-medium`}>{category.lessons_count} Sessions • {category.total_students || 0} Members</div>
          </div>
        </div>
        <div className="flex items-center justify-between mt-4 relative z-10">
          {category.enrolled ? (
            <button
              onClick={() => navigate(`/courses/${category.id}`)}
              className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] ${ELITE.textLight} font-serif px-6 py-2 rounded-lg shadow-sm transition-all tracking-wide border border-[#fbbf24]"
            >
              Continue Studies
            </button>
          ) : (
            <button
              onClick={handleEnroll}
              disabled={enrolling}
              className={`w-full bg-gradient-to-r ${ELITE.primary} hover:${ELITE.primaryHover} ${ELITE.textLight} font-serif px-6 py-2 rounded-lg shadow-sm transition-all tracking-wide border border-[#fbbf24] disabled:opacity-60`}
            >
              {enrolling ? "Requesting..." : "Request Access"}
            </button>
          )}
        </div>
      </div>
    );
  };

  // Lesson Cards
  const LessonCardGrid = ({ lesson }) => {
    const isFavorite = favoriteLessons.has(lesson.id);
    return (
      <div className={`group ${ELITE.card} rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden ${lesson.locked ? "opacity-75 border-[#334155]" : "hover:-translate-y-1 border-[#fbbf24]"} relative`}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-30"></div>
        <div className={`h-32 relative overflow-hidden ${lesson.color || 'bg-gradient-to-b from-[#1e293b] to-[#334155]'}`}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="absolute inset-0 flex items-center justify-center text-5xl select-none">{lesson.thumbnail}</span>
          <div className="absolute top-3 left-3 flex gap-2">
            {lesson.new && !lesson.locked && (
              <div className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] ${ELITE.textLight} px-2 py-1 rounded-full text-xs flex items-center gap-1 font-medium">
                <Sparkles className="w-3 h-3" /> New
              </div>
            )}
            {lesson.completed && (
              <div className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] ${ELITE.textLight} px-2 py-1 rounded-full text-xs flex items-center gap-1 font-medium">
                <CheckCircle className="w-3 h-3" /> Complete
              </div>
            )}
          </div>
          <div className="absolute top-3 right-3 flex gap-1">
            {lesson.hasAudio && !lesson.locked && (
              <button
                onClick={(e) => { e.stopPropagation(); setPlayingAudio(v => !v); }}
                className={`p-2 rounded-full ${ELITE.card} transition-all ${playingAudio ? 'border-[#fbbf24] ${ELITE.accent}' : 'border-[#64748b] ${ELITE.textLight}'}`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={(e) => toggleFavorite(lesson.id, e)}
              className={`p-2 rounded-full ${ELITE.card} transition-all ${isFavorite ? 'bg-gradient-to-r ${ELITE.primary} ${ELITE.textLight}' : 'border-[#64748b] ${ELITE.textLight}'}`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-[#fbbf24]' : ''}`} />
            </button>
          </div>
        </div>
        <div className="p-4 relative z-10">
          <div className="mb-3">
            <h4 className="font-serif ${ELITE.text} text-sm leading-tight mb-1 tracking-wide">{lesson.title}</h4>
            <p className={`text-xs ${ELITE.textMuted} line-clamp-2 mb-2 italic`}>{lesson.subtitle}</p>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs px-3 py-1 rounded-full border font-medium tracking-wide ${
                lesson.difficulty === "Beginner" ? 'bg-[#fbbf24]/10 ${ELITE.accent} border-[#fbbf24]' :
                lesson.difficulty === "Intermediate" ? 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]' :
                'bg-[#d97706]/10 text-[#d97706] border-[#d97706]'
              }`}>
                {lesson.difficulty}
              </span>
              <div className={`flex items-center gap-3 text-xs ${ELITE.textMuted} font-medium`}>
                <div className="flex items-center gap-1"><Clock className="w-3 h-3 ${ELITE.accent}" />{lesson.duration}</div>
                <div className="flex items-center gap-1"><Users className="w-3 h-3" />{(lesson.students || 0).toLocaleString()}</div>
              </div>
            </div>
            {lesson.enrolled && lesson.progress !== undefined && (
              <div className="mb-3">
                <div className={`flex justify-between text-xs ${ELITE.textMuted} mb-1 font-medium`}>
                  <span>Your Progress</span>
                  <span>{lesson.progress}%</span>
                </div>
                <ProgressBar progress={lesson.progress} />
              </div>
            )}
          </div>
          <button
            onClick={() => startLesson(lesson.id)}
            disabled={lesson.locked}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all tracking-wide ${
              lesson.locked
                ? "bg-[#1e293b] ${ELITE.textLight} cursor-not-allowed border border-[#64748b]"
                : lesson.enrolled
                ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] ${ELITE.textLight} border border-[#fbbf24]"
                : "bg-gradient-to-r from-[#1e293b] to-[#334155] hover:from-[#334155] hover:to-[#475569] ${ELITE.accent} border border-[#fbbf24]"
            }`}
          >
            {lesson.locked ? (
              <>Locked<Lock className="w-4 h-4" /></>
            ) : lesson.enrolled ? (
              <>{lesson.completed ? "Review" : "Continue"}<Play className="w-4 h-4" /></>
            ) : (
              <>Request Access<BookOpen className="w-4 h-4" /></>
            )}
          </button>
        </div>
      </div>
    );
  };

  const LessonCardList = ({ lesson }) => {
    const isFavorite = favoriteLessons.has(lesson.id);
    return (
      <div className={`group flex items-center gap-4 p-4 ${ELITE.card} rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 ${lesson.locked ? "opacity-75 border-[#334155]" : "hover:-translate-y-1 border-[#fbbf24]"} relative overflow-hidden`}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-30"></div>
        <div className="relative">
          <div className={`w-16 h-16 rounded-xl ${lesson.color || 'bg-gradient-to-b from-[#1e293b] to-[#334155]'} flex items-center justify-center border-2 border-[#fbbf24]`}>
            <span className="text-2xl">{lesson.thumbnail}</span>
          </div>
          {isFavorite && (
            <Heart className="absolute -top-1 -right-1 w-4 h-4 ${ELITE.accent} bg-[#1e293b] rounded-full p-1 shadow fill-current border border-[#fbbf24]" />
          )}
        </div>
        <div className="flex-1 min-w-0 relative z-10">
          <div className="flex items-start justify-between mb-2">
            <div className="min-w-0 flex-1">
              <h4 className="font-serif ${ELITE.text} text-sm truncate tracking-wide">{lesson.title}</h4>
              <p className={`text-xs ${ELITE.textMuted} line-clamp-1 italic`}>{lesson.subtitle}</p>
            </div>
            <div className={`flex items-center gap-4 text-xs ${ELITE.textMuted} font-medium ml-4`}>
              <div className="flex items-center gap-1"><Star className="w-3 h-3 ${ELITE.accent}" />{lesson.rating > 0 ? `${lesson.rating}/5` : "No ratings"}</div>
              <div className="flex items-center gap-1"><Users className="w-3 h-3" />{(lesson.students || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="flex items-center gap-4 mb-3">
            <span className={`text-xs px-3 py-1 rounded-full border font-medium tracking-wide ${
              lesson.difficulty === "Beginner" ? 'bg-[#fbbf24]/10 ${ELITE.accent} border-[#fbbf24]' :
              lesson.difficulty === "Intermediate" ? 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]' :
              'bg-[#d97706]/10 text-[#d97706] border-[#d97706]'
            }`}>
              {lesson.difficulty}
            </span>
            <span className={`text-xs ${ELITE.textMuted} flex items-center gap-1 font-medium`}>
              <Clock className="w-3 h-3" />{lesson.duration}
            </span>
          </div>
          {lesson.enrolled && lesson.progress !== undefined && (
            <div className="mb-3">
              <div className={`flex justify-between text-xs ${ELITE.textMuted} mb-1 font-medium`}>
                <span>Progress</span>
                <span>{lesson.progress}%</span>
              </div>
              <ProgressBar progress={lesson.progress} />
            </div>
          )}
          <div className="flex items-center gap-3">
            <button
              onClick={() => startLesson(lesson.id)}
              disabled={lesson.locked}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all tracking-wide ${
                lesson.locked
                  ? "bg-[#1e293b] ${ELITE.textLight} cursor-not-allowed border border-[#64748b]"
                  : lesson.enrolled
                  ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] ${ELITE.textLight} border border-[#fbbf24]"
                  : "bg-gradient-to-r from-[#1e293b] to-[#334155] hover:from-[#334155] hover:to-[#475569] ${ELITE.accent} border border-[#fbbf24]"
              }`}
            >
              {lesson.locked ? "Locked" : lesson.enrolled ? (lesson.completed ? "Review" : "Continue") : "Request Access"}
            </button>
            <div className="flex gap-1">
              {lesson.hasAudio && !lesson.locked && (
                <button
                  onClick={() => setPlayingAudio(v => !v)}
                  className={`p-2 rounded-lg transition-all ${playingAudio ? 'bg-gradient-to-r ${ELITE.primary} ${ELITE.textLight}' : 'bg-[#1e293b] border border-[#64748b] ${ELITE.textLight}'}`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={(e) => shareLesson(lesson, e)}
                className="p-2 rounded-lg bg-[#1e293b] hover:bg-[#334155] transition-all border border-[#64748b]"
              >
                <Share2 className="w-4 h-4 ${ELITE.textLight}" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // CBC Course Card
  const CbcCourseCard = ({ course }) => (
    <div className={`group ${ELITE.card} rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 cursor-pointer hover:-translate-y-1 border border-[#fbbf24] relative overflow-hidden`}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-50"></div>
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-b from-[#1e293b] to-[#334155] rounded-xl flex items-center justify-center border-2 border-[#fbbf24]">
            <Target className="w-6 h-6 ${ELITE.accent}" />
          </div>
          <div>
            <h3 className="font-serif ${ELITE.accent} text-lg tracking-wide">{course.subject}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-1 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] ${ELITE.textLight} text-xs rounded-full font-medium">Grade {course.grade}</span>
              <span className="px-2 py-1 bg-gradient-to-r from-[#1e293b] to-[#334155] ${ELITE.text} text-xs rounded-full font-medium">{course.term}</span>
            </div>
          </div>
        </div>
        <div className="text-right relative z-10">
          <div className="flex items-center gap-1 text-sm ${ELITE.accent} mb-1 font-medium">
            <Award className="w-4 h-4" />{course.averageGrade || "N/A"}
          </div>
          <div className={`text-xs ${ELITE.textMuted} font-medium`}>Average Grade</div>
        </div>
      </div>
      <div className="space-y-3 relative z-10">
        <div>
          <div className={`flex justify-between text-sm ${ELITE.textMuted} mb-1 font-medium`}>
            <span>Course Progress</span>
            <span>{course.progress || 0}%</span>
          </div>
          <ProgressBar progress={course.progress || 0} />
        </div>
        <div className="flex justify-between text-sm">
          <div className="text-center">
            <div className="font-serif ${ELITE.text}">{course.completedTopics || 0}</div>
            <div className={`text-xs ${ELITE.textMuted} font-medium`}>Topics Done</div>
          </div>
          <div className="text-center">
            <div className="font-serif ${ELITE.text}">{course.totalTopics || 0}</div>
            <div className={`text-xs ${ELITE.textMuted} font-medium`}>Total Topics</div>
          </div>
          <div className="text-center">
            <div className="font-serif ${ELITE.text}">{course.quizzes || 0}</div>
            <div className={`text-xs ${ELITE.textMuted} font-medium`}>Quizzes</div>
          </div>
        </div>
      </div>
    </div>
  );

  // Data Fetching
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access");
        const catRes = await fetch(`${API_BASE_URL}/categories/`, {
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        });
        const cats = await catRes.json();
        setCategories(cats.map(cat => ({
          id: cat.id,
          title: cat.name,
          icon: cat.icon || "📜",
          color: "from-[#1e293b] to-[#334155]",
          lessons_count: cat.lessons_count,
          total_students: cat.total_students,
          enrolled: cat.enrolled || false,
        })));

        const lesRes = await fetch("http://127.0.0.1/api/lessons/");
        const less = await lesRes.json();
        const fetchedLessons = less.map(les => ({
          id: les.id,
          categoryId: les.category.id,
          title: les.title,
          subtitle: les.description,
          difficulty: les.difficulty.charAt(0).toUpperCase() + les.difficulty.slice(1),
          duration: `${les.duration} min`,
          rating: parseFloat(les.rating),
          students: les.students,
          thumbnail: les.thumbnail || "📜",
          color: "bg-gradient-to-b from-[#1e293b] to-[#334155]",
          locked: les.locked,
          enrolled: false,
          completed: les.completed,
          hasAudio: les.has_audio,
          new: les.new,
          slug: les.slug,
        }));

        const saved = localStorage.getItem("LESSONS_STATE");
        setLessons(saved ?
          fetchedLessons.map(fl => {
            const localL = JSON.parse(saved).find(pl => pl.id === fl.id);
            return localL ? { ...fl, enrolled: localL.enrolled, completed: localL.completed } : fl;
          }) :
          fetchedLessons
        );

        const savedFavorites = localStorage.getItem("FAVORITE_LESSONS");
        if (savedFavorites) setFavoriteLessons(new Set(JSON.parse(savedFavorites)));
      } catch (err) {
        console.error("Failed to fetch data:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className={`min-h-screen ${ELITE.bg} font-light`}>
      {/* Header */}
      <header className="sticky top-0 z-50 ${ELITE.card} backdrop-blur-sm border-b border-[#fbbf24] shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#1e293b] rounded-lg transition-all border border-[#64748b]">
              <ChevronRight className="w-5 h-5 rotate-180 ${ELITE.accent}" />
            </button>
            <div className="text-2xl font-serif bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] bg-clip-text text-transparent uppercase tracking-widest">
              ELITE ACADEMY
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="p-2 ${ELITE.textLight} hover:${ELITE.accent} hover:bg-[#1e293b] rounded-lg transition-all border border-[#64748b] relative">
              <Heart className="w-5 h-5" />
              {favoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] ${ELITE.textLight} text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {favoriteCount}
                </span>
              )}
            </button>
            <StatCard value={enrolledCount} label="Enrolled" icon={BookOpen} />
            <StatCard value={completedCount} label="Completed" color="text-[#fbbf24]" />
            <StatCard value={lockedCount} label="Locked" color="text-[#f59e0b]" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Tabs */}
        <section className={`${ELITE.card} rounded-2xl p-1 shadow-xl border border-[#fbbf24] w-fit mx-auto mb-8`}>
          <div className="flex gap-1">
            {[
              { tab: "home", icon: Sparkles, label: "Home" },
              { tab: "courses", icon: BookOpen, label: "Courses" },
              { tab: "lessons", icon: List, label: "Sessions" },
            ].map(({ tab, icon: Icon, label }) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-lg font-serif text-base transition-all flex items-center gap-2 uppercase tracking-widest ${
                  activeTab === tab
                    ? `bg-gradient-to-r ${ELITE.primary} ${ELITE.textLight} shadow-sm`
                    : `${ELITE.textLight} hover:${ELITE.accent}`
                }`}
              >
                <Icon className="w-5 h-5" /> {label}
              </button>
            ))}
          </div>
        </section>

        {/* Tab Content */}
        {activeTab === "home" && (
          <section className={`${ELITE.card} rounded-2xl shadow-2xl border border-[#fbbf24] p-8 mb-8 relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-[#fbbf24] via-transparent to-[#f59e0b] blur-3xl"></div>
            </div>
            <div className="flex flex-col lg:flex-row gap-8 items-center justify-between mb-8 relative z-10">
              <div>
                <h1 className="text-3xl font-serif ${ELITE.accent} mb-2 uppercase tracking-widest">Welcome to Elite Academy</h1>
                <p className={`text-lg ${ELITE.textMuted} mb-4 max-w-lg font-medium italic`}>Master the arts of influence and legacy.</p>
                <div className="flex gap-6">
                  <StatCard value={categories.length} label="Programs" icon={BookOpen} color="text-[#fbbf24]" />
                  <StatCard value={lessons.length} label="Sessions" icon={List} color="text-[#f59e0b]" />
                  <StatCard value={favoriteCount} label="Favorites" icon={Heart} color="text-[#ef4444]" />
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="w-64 h-48 bg-gradient-to-b from-[#1e293b] to-[#334155] rounded-xl shadow-2xl flex items-center justify-center border-2 border-[#fbbf24] text-6xl font-serif">
                  ELITE
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
              <div>
                <h2 className="text-xl font-serif ${ELITE.accent} mb-4 uppercase tracking-widest">Study Programs</h2>
                <div className="space-y-6">
                  {categories.length === 0 ? (
                    <div className={`${ELITE.textMuted} italic`}>No programs available.</div>
                  ) : (
                    categories.slice(0, 2).map(cat => <CategoryCard key={cat.id} category={cat} />)
                  )}
                </div>
              </div>
              <div>
                <h2 className="text-xl font-serif ${ELITE.accent} mb-4 uppercase tracking-widest">Featured Sessions</h2>
                <div className="space-y-6">
                  {sortedLessons.length === 0 ? (
                    <div className={`${ELITE.textMuted} italic`}>No sessions available.</div>
                  ) : (
                    sortedLessons.slice(0, 2).map(lesson => <LessonCardList key={lesson.id} lesson={lesson} />)
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "courses" && (
          <section className="mb-8">
            <h2 className="text-2xl font-serif ${ELITE.accent} mb-4 border-b border-[#fbbf24] pb-2 uppercase tracking-widest">Study Programs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map(cat => <CategoryCard key={cat.id} category={cat} />)}
            </div>
          </section>
        )}

        {activeTab === "lessons" && (
          <section className={`${ELITE.card} rounded-2xl p-6 shadow-2xl border border-[#fbbf24] mb-8 relative overflow-hidden`}>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-50"></div>
            <h2 className="text-2xl font-serif ${ELITE.accent} mb-4 border-b border-[#fbbf24] pb-2 uppercase tracking-widest relative z-10">Sessions</h2>
            <div className="flex flex-col lg:flex-row gap-6 mb-6 relative z-10">
              <div className="flex-1 relative">
                <Search className="w-5 h-5 ${ELITE.textLight} absolute left-4 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search sessions, topics, or arts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 ${ELITE.card} border border-[#fbbf24] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] transition-all font-medium ${ELITE.text}"
                />
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 ${ELITE.card} rounded-lg p-1 border border-[#fbbf24]">
                  <button onClick={() => setViewMode("grid")} className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? 'bg-gradient-to-r ${ELITE.primary} ${ELITE.textLight}' : '${ELITE.textLight}'}`}>
                    <Grid className="w-5 h-5" />
                  </button>
                  <button onClick={() => setViewMode("list")} className={`p-2 rounded-lg transition-all ${viewMode === "list" ? 'bg-gradient-to-r ${ELITE.primary} ${ELITE.textLight}' : '${ELITE.textLight}'}`}>
                    <List className="w-5 h-5" />
                  </button>
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all font-medium uppercase tracking-wide ${
                    showFilters
                      ? 'bg-gradient-to-r ${ELITE.primary} ${ELITE.textLight} border-[#fbbf24]'
                      : '${ELITE.card} border-[#fbbf24] ${ELITE.accent} hover:border-[#f59e0b]'
                  }`}
                >
                  <Filter className="w-4 h-4" /> Filters {showFilters && <X className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {showFilters && (
              <div className="border-t border-[#fbbf24] pt-6 mb-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <FilterSection title="Sort By" value={sortBy} onChange={(e) => setSortBy(e.target.value)} options={[
                    { value: "popular", label: "Most Popular" },
                    { value: "rating", label: "Highest Rated" },
                    { value: "duration", label: "Shortest Duration" },
                    { value: "newest", label: "Newest First" },
                    { value: "alphabetical", label: "Alphabetical" },
                    { value: "favorites", label: "Favorites First" }
                  ]} />
                  <FilterSection title="Difficulty" value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)} options={[
                    { value: "all", label: "All Levels" },
                    { value: "Beginner", label: "Beginner" },
                    { value: "Intermediate", label: "Intermediate" },
                    { value: "Advanced", label: "Advanced" }
                  ]} />
                  <FilterSection title="Status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} options={[
                    { value: "all", label: "All Status" },
                    { value: "enrolled", label: "Enrolled" },
                    { value: "completed", label: "Completed" },
                    { value: "locked", label: "Locked" }
                  ]} />
                  <FilterSection title="Progress" value={progressFilter} onChange={(e) => setProgressFilter(e.target.value)} options={[
                    { value: "all", label: "All Progress" },
                    { value: "in-progress", label: "In Progress" },
                    { value: "not-started", label: "Not Started" }
                  ]} />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mb-6 relative z-10">
              <h2 className="text-xl font-serif ${ELITE.accent} uppercase tracking-widest">
                {sortedLessons.length} {sortedLessons.length === 1 ? "Session" : "Sessions"} Found
              </h2>
              <div className={`text-sm ${ELITE.textMuted} font-medium`}>
                Showing {Math.min(sortedLessons.length, 12)} of {sortedLessons.length}
              </div>
            </div>

            {sortedLessons.length === 0 ? (
              <div className="text-center py-16 ${ELITE.card} rounded-2xl shadow-xl border border-[#fbbf24] relative z-10">
                <div className="text-6xl mb-4 font-serif ${ELITE.accent}">SEARCH</div>
                <h3 className="text-xl font-serif ${ELITE.accent} mb-2 uppercase tracking-widest">No sessions found</h3>
                <p className={`${ELITE.textMuted} max-w-md mx-auto mb-6 font-medium italic`}>
                  Try adjusting your search terms or filters to find more exclusive instruction.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                    setDifficultyFilter("all");
                    setStatusFilter("all");
                    setProgressFilter("all");
                  }}
                  className={`bg-gradient-to-r ${ELITE.primary} hover:${ELITE.primaryHover} ${ELITE.textLight} font-serif px-6 py-3 rounded-lg transition-all shadow-sm uppercase tracking-widest border border-[#fbbf24]`}
                >
                  Clear All Filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 relative z-10">
                {sortedLessons.map(lesson => <LessonCardGrid key={lesson.id} lesson={lesson} />)}
              </div>
            ) : (
              <div className="space-y-6 relative z-10">
                {sortedLessons.map(lesson => <LessonCardList key={lesson.id} lesson={lesson} />)}
              </div>
            )}

            {sortedLessons.length > 12 && (
              <div className="text-center mt-8 relative z-10">
                <button className={`bg-gradient-to-r ${ELITE.primary} hover:${ELITE.primaryHover} ${ELITE.textLight} font-serif px-8 py-3 rounded-lg transition-all shadow-sm uppercase tracking-widest border border-[#fbbf24]`}>
                  Load More Sessions
                </button>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

export default AllLessonsPage;
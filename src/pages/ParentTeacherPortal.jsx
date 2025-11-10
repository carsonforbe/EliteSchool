// ParentTeacherPortal.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from "../context/AuthContext";
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Award, 
  Target,
  MessageCircle,
  Settings,
  Filter,
  Download,
  Mail,
  Phone,
  Calendar,
  Star,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  Eye,
  Edit,
  MoreVertical,
  UserPlus,
  FileText,
  PieChart,
  Activity
} from 'lucide-react';

const ParentTeacherPortal = () => {
  const { user, api, logout } = useAuth();
  const navigate = useNavigate();

  const [portalData, setPortalData] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [timeFilter, setTimeFilter] = useState('week');
  const [loading, setLoading] = useState(true);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [error, setError] = useState(null);
  const [retryKey, setRetryKey] = useState(0); // bump to retry

  useEffect(() => {
    const fetchPortalData = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!api) throw new Error("API client not ready");

        // Use axios instance from AuthContext (it should include the Bearer token)
        let res;
        try {
          res = await api.get('/api/portal/');
        } catch (error) {
          console.warn("⚠️ Portal endpoint not available or failed to fetch:", error.message);
          // Return placeholder data so the UI still loads
          setPortalData({
            user: user || { name: "Guest", role: "teacher" },
            overview: { activeStudents: 0, completedLessons: 0 },
            students: [],
            alerts: [],
            reports: [],
            recentActivity: [],
          });
          setLoading(false);
          return; // Exit early so it doesn’t break the rest of the function
        }

        // Support both response.data being object or wrapped (e.g. { portal: {...} })
        const data = res?.data ?? null;
        if (!data) throw new Error("Empty response from server");

        // If backend wraps data under .portal or .data.portal adapt here
        // but prefer the top-level object if present
        const portal = data.portal ?? data;
        setPortalData(portal);
      } catch (err) {
        // Provide rich logging so you can see what happened (network / server / auth)
        console.error("Failed to fetch portal data:", err);

        // axios error details
        const axiosInfo = {};
        if (err.isAxiosError) {
          axiosInfo.message = err.message;
          axiosInfo.code = err.code;
          axiosInfo.config = err.config;
          axiosInfo.request = !!err.request;
          axiosInfo.responseStatus = err.response?.status;
          axiosInfo.responseData = err.response?.data;
          console.error("Axios details:", axiosInfo);
        }

        // If auth error, log out and redirect to login (safe fallback)
        const status = err.response?.status;
        if (status === 401 || status === 403) {
          console.warn("Auth error while fetching portal — logging out");
          logout();
          navigate('/login', { replace: true });
          return;
        }

        // Set user-visible error message
        setError(
          (err.response && err.response.data && JSON.stringify(err.response.data)) ||
            err.message ||
            "Failed to fetch portal data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPortalData();
    // retryKey allows manual retry by bumping state
  }, [api, logout, navigate, retryKey]);

  // Loading / error UI
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFB27F] mx-auto"></div>
          <p className="mt-4 text-[#7A6A63]">Loading portal...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white p-6 rounded-2xl shadow-lg border border-red-100">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-500" />
            <div>
              <h3 className="text-lg font-semibold text-red-700">Unable to load portal</h3>
              <p className="text-sm text-red-600 mt-1 break-words">{String(error)}</p>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => setRetryKey(k => k + 1)}
                  className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
                >
                  Retry
                </button>
                <button
                  onClick={() => {
                    logout();
                    navigate('/login', { replace: true });
                  }}
                  className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                >
                  Logout
                </button>
              </div>

              <div className="mt-3 text-xs text-gray-500">
                Tip: open browser DevTools → Network to inspect the failing request and the server response.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If portalData is empty after successful fetch
  if (!portalData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-700">
          No portal data available.
        </div>
      </div>
    );
  }

  // Derived statistics (use real data)
  const stats = {
    totalHours: portalData.overview ? Math.round((portalData.overview.totalLearningTime ?? 0) / 60) : 0,
    averageScore: portalData.overview?.averageProgress ?? 0,
    engagementRate: portalData.overview?.weeklyEngagement ?? 0,
    goalsCompletion: portalData.overview ? Math.round(((portalData.overview.goalsAchieved ?? 0) / 15) * 100) : 0,
  };

  const StatCard = ({ title, value, subtitle, icon: Icon, color = "text-[#6E2C05]", trend }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className={`text-2xl font-bold ${color} mb-1`}>{value}</p>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
          {trend && (
            <p className={`text-xs flex items-center mt-1 ${
              trend.direction === 'up' ? 'text-green-600' : 'text-red-600'
            }`}>
              {trend.direction === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : '↓'}
              {trend.value}
            </p>
          )}
        </div>
        <div className="p-3 bg-gray-50 rounded-lg">
          <Icon className="w-6 h-6 text-gray-600" />
        </div>
      </div>
    </div>
  );

  const ProgressBar = ({ progress, color = "bg-[#FFB27F]", height = "h-2" }) => (
    <div className={`w-full bg-gray-200 rounded-full ${height}`}>
      <div 
        className={`${height} rounded-full ${color} transition-all duration-500`}
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );

  const StudentCard = ({ student }) => {
    const getPerformanceColor = () => {
      switch (student.performance) {
        case 'excellent': return 'text-green-600 bg-green-100';
        case 'good': return 'text-blue-600 bg-blue-100';
        case 'needs_attention': return 'text-yellow-600 bg-yellow-100';
        default: return 'text-gray-600 bg-gray-100';
      }
    };

    const getPerformanceIcon = () => {
      switch (student.performance) {
        case 'excellent': return <Star className="w-4 h-4" />;
        case 'good': return <CheckCircle className="w-4 h-4" />;
        case 'needs_attention': return <AlertCircle className="w-4 h-4" />;
        default: return <Activity className="w-4 h-4" />;
      }
    };

    return (
      <div 
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer"
        onClick={() => {
          // open modal and set student so modal shows
          setSelectedStudent(student);
          setShowStudentModal(true);
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-full flex items-center justify-center text-lg">
              {student.avatar}
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{student.name}</h3>
              <p className="text-sm text-gray-600">{student.grade} • {student.age} years</p>
            </div>
          </div>
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getPerformanceColor()}`}>
            {getPerformanceIcon()}
            {String(student.performance).replace('_', ' ')}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-bold text-[#6E2C05]">{student.progress}%</div>
            <div className="text-xs text-gray-500">Progress</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-[#6E2C05]">{student.points}</div>
            <div className="text-xs text-gray-500">Points</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-[#6E2C05]">Lvl {student.level}</div>
            <div className="text-xs text-gray-500">Level</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-[#6E2C05]">{student.streak}</div>
            <div className="text-xs text-gray-500">Day Streak</div>
          </div>
        </div>

        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Overall Progress</span>
            <span className="font-semibold">{student.progress}%</span>
          </div>
          <ProgressBar progress={student.progress} />
        </div>

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Last active: {student.lastActive}</span>
          <button className="text-[#FFB27F] hover:text-[#FF9A5C] transition-colors">
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  const AlertItem = ({ alert }) => {
    const getAlertIcon = () => {
      switch (alert.type) {
        case 'warning': return <AlertCircle className="w-5 h-5 text-yellow-600" />;
        case 'info': return <Activity className="w-5 h-5 text-blue-600" />;
        case 'success': return <CheckCircle className="w-5 h-5 text-green-600" />;
        default: return <Activity className="w-5 h-5 text-gray-600" />;
      }
    };

    const getAlertColor = () => {
      switch (alert.type) {
        case 'warning': return 'bg-yellow-50 border-yellow-200';
        case 'info': return 'bg-blue-50 border-blue-200';
        case 'success': return 'bg-green-50 border-green-200';
        default: return 'bg-gray-50 border-gray-200';
      }
    };

    return (
      <div className={`p-4 border rounded-lg ${getAlertColor()} hover:shadow-sm transition-shadow`}>
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-1">
            {getAlertIcon()}
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between mb-1">
              <div>
                <span className="font-semibold text-gray-900">{alert.student}</span>
                <span className="text-gray-600"> • {alert.time}</span>
              </div>
              {alert.actionRequired && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  Action Required
                </span>
              )}
            </div>
            <p className="text-gray-700">{alert.message}</p>
            {alert.actionRequired && (
              <div className="flex gap-2 mt-3">
                <button className="text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg transition-colors">
                  Send Reminder
                </button>
                <button className="text-sm border border-gray-300 hover:bg-gray-50 text-gray-700 px-3 py-1 rounded-lg transition-colors">
                  Dismiss
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const ActivityItem = ({ activity }) => {
    const getActivityIcon = () => {
      switch (activity.action) {
        case 'completed_lesson': return <BookOpen className="w-5 h-5 text-green-600" />;
        case 'earned_badge': return <Award className="w-5 h-5 text-yellow-600" />;
        case 'completed_quiz': return <Star className="w-5 h-5 text-blue-600" />;
        case 'streak_milestone': return <TrendingUp className="w-5 h-5 text-orange-600" />;
        default: return <Activity className="w-5 h-5 text-gray-600" />;
      }
    };

    return (
      <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
          {getActivityIcon()}
        </div>
        
        <div className="flex-1">
          <div className="font-medium text-gray-900">{activity.student}</div>
          <div className="text-sm text-gray-600">{activity.lesson} • {activity.course}</div>
        </div>
        
        <div className="text-right">
          <div className="flex items-center gap-1 text-sm font-semibold text-[#FFB27F]">
            <TrendingUp className="w-4 h-4" />
            +{activity.points}
          </div>
          <div className="text-xs text-gray-500">{activity.time}</div>
        </div>
      </div>
    );
  };

  const StudentDetailModal = ({ student, onClose }) => {
    if (!student) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-full flex items-center justify-center text-2xl">
                  {student.avatar}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{student.name}</h2>
                  <p className="text-gray-600">{student.grade} • {student.age} years old</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <span className="text-2xl">×</span>
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-[#6E2C05]">{student.progress}%</div>
                <div className="text-gray-600">Overall Progress</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-[#6E2C05]">{student.points}</div>
                <div className="text-gray-600">Total Points</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-[#6E2C05]">{student.streak} days</div>
                <div className="text-gray-600">Learning Streak</div>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Progress</h3>
            <div className="space-y-4 mb-8">
              {student.courses.map((course, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900">{course.name}</span>
                    <span className="text-sm font-semibold text-[#6E2C05]">{course.progress}%</span>
                  </div>
                  <ProgressBar progress={course.progress} />
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>Time spent: {Math.round(course.timeSpent / 60)} hours</span>
                    <span>{course.progress === 100 ? 'Completed' : 'In Progress'}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold py-3 rounded-lg transition-colors">
                Send Message
              </button>
              <button className="flex-1 border border-[#FFD36E] text-[#8C4D26] font-semibold py-3 rounded-lg hover:bg-[#FFF8E6] transition-colors">
                Set Goals
              </button>
              <button className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition-colors">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Create options for teacher
  const CreateOptions = () => (
    (user?.role === 'teacher' || user?.user_type === 'teacher') && (
      <div className="flex gap-4 mb-8 flex-wrap">
        <button 
          onClick={() => navigate('/LessonCreator')}
          className="flex items-center gap-2 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-6 py-3 rounded-lg transition-colors shadow-sm"
        >
          <BookOpen className="w-5 h-5" />
          Create Lesson
        </button>
        <button 
          onClick={() => navigate('/ciriculum')}
          className="flex items-center gap-2 bg-[#FFE6D0] hover:bg-[#FFD9B3] text-[#8C4D26] font-semibold px-6 py-3 rounded-lg transition-colors shadow-sm"
        >
          <FileText className="w-5 h-5" />
          Create Course
        </button>
      </div>
    )
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] text-[#3B2F2F] font-sans">
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="text-xl font-bold bg-gradient-to-r from-[#A64F1F] to-[#6E2C05] bg-clip-text text-transparent">
                YAHVENTECH School Portal
              </div>
              <div className="hidden md:flex items-center gap-1 text-xs bg-[#FFE6D0] text-[#8C4D26] px-2 py-1 rounded-full">
                <Users className="w-3 h-3" />
                <span>{(user?.role ?? user?.user_type) === 'parent' ? 'Parent' : 'Teacher'} Portal</span>
              </div>
            </div>
            
            <nav className="hidden md:flex gap-1">
              {['overview', 'students', 'reports', 'messages', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg capitalize text-sm font-medium transition-colors ${
                    activeTab === tab
                      ? "bg-[#FFD36E] text-[#5b3b1e]"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                <Download className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                <MessageCircle className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3 bg-[#FFE6D0] rounded-lg px-3 py-2">
                <div className="w-8 h-8 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-full flex items-center justify-center text-sm font-bold">
                  {portalData.user.avatar}
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-semibold text-[#8C4D26]">{portalData.user.name}</div>
                  <div className="text-xs text-[#A64F1F] capitalize">{portalData.user.role}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {CreateOptions()}

        {/* Welcome Section */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-[#FFF1D9] to-[#FFF4E6] rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-[#6E2C05] mb-2">
                  Welcome back, {portalData.user.name}! 👋
                </h1>
                <p className="text-[#7A6A63] text-lg">
                  {portalData.user.role === 'parent' 
                    ? "Monitor your child's learning progress and support their educational journey."
                    : "Track your students' progress and guide their learning experience."
                  }
                </p>
              </div>
              
              <div className="flex items-center gap-4 mt-4 lg:mt-0">
                <div className="text-center bg-white/80 rounded-lg p-3 min-w-24">
                  <div className="text-xl font-bold text-[#6E2C05]">{portalData.overview.activeStudents}</div>
                  <div className="text-xs text-[#7A6A63]">
                    {portalData.user.role === 'parent' ? 'Children' : 'Students'}
                  </div>
                </div>
                <div className="text-center bg-white/80 rounded-lg p-3 min-w-24">
                  <div className="text-xl font-bold text-[#6E2C05]">{portalData.overview.completedLessons}</div>
                  <div className="text-xs text-[#7A6A63]">Lessons Completed</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Learning Time"
              value={`${stats.totalHours}h`}
              subtitle="Across all students"
              icon={Clock}
              trend={{ direction: 'up', value: '12% this week' }}
            />
            
            <StatCard
              title="Average Progress"
              value={`${stats.averageScore}%`}
              subtitle="Overall completion rate"
              icon={TrendingUp}
              color="text-[#2E8B57]"
            />
            
            <StatCard
              title="Engagement Rate"
              value={`${stats.engagementRate}%`}
              subtitle="Weekly active participation"
              icon={BarChart3}
              color="text-[#FF6B6B]"
            />
            
            <StatCard
              title="Goals Achieved"
              value={`${stats.goalsCompletion}%`}
              subtitle="Learning objectives met"
              icon={Target}
              color="text-[#D4AF37]"
            />
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column - Students & Activity */}
          <div className="xl:col-span-2 space-y-8">
            {/* Students Overview */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#6E2C05]">
                  {portalData.user.role === 'parent' ? 'Your Children' : 'Students'}
                </h2>
                <div className="flex items-center gap-3">
                  <select 
                    value={timeFilter}
                    onChange={(e) => setTimeFilter(e.target.value)}
                    className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFD36E]"
                  >
                    <option value="week">This Week</option>
                    <option value="month">This Month</option>
                    <option value="quarter">This Quarter</option>
                    <option value="year">This Year</option>
                  </select>
                  {(portalData.user.role === 'teacher' || portalData.user.user_type === 'teacher') && (
                    <button className="flex items-center gap-2 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-4 py-2 rounded-lg transition-colors">
                      <UserPlus className="w-4 h-4" />
                      Add Student
                    </button>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {portalData.students.map((student) => (
                  <StudentCard key={student.id} student={student} />
                ))}
              </div>
            </section>

            {/* Recent Activity */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#FFD36E]" />
                  Recent Activity
                </h3>
              </div>
              
              <div className="p-4">
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {portalData.recentActivity.map((activity) => (
                    <ActivityItem key={activity.id} activity={activity} />
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column - Alerts & Reports */}
          <div className="space-y-8">
            {/* Alerts & Notifications */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-[#FF6B6B]" />
                  Alerts & Notifications
                </h3>
              </div>
              
              <div className="p-4">
                <div className="space-y-4">
                  {portalData.alerts.map((alert) => (
                    <AlertItem key={alert.id} alert={alert} />
                  ))}
                  
                  {portalData.alerts.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                      <p>No alerts at this time</p>
                      <p className="text-sm">Everything is going well!</p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Quick Reports */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#FFD36E]" />
                  Quick Reports
                </h3>
              </div>
              
              <div className="p-4">
                <div className="space-y-3">
                  {portalData.reports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div>
                        <div className="font-medium text-gray-900">{report.title}</div>
                        <div className="text-sm text-gray-600">
                          {new Date(report.date).toLocaleDateString()} • {report.students.join(', ')}
                        </div>
                      </div>
                      <button className="text-[#FFB27F] hover:text-[#FF9A5C] transition-colors">
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                  
                  <button className="w-full text-center text-[#8C4D26] text-sm font-semibold py-3 border border-dashed border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Generate New Report
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Actions */}
            <section className="bg-gradient-to-br from-[#FFF1D9] to-[#FFF4E6] rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#6E2C05] mb-4">Quick Actions</h3>
              
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-white/80 rounded-lg p-3 text-center hover:shadow-md transition-shadow">
                  <MessageCircle className="w-6 h-6 text-[#FFB27F] mx-auto mb-2" />
                  <div className="text-sm font-medium text-gray-900">Send Message</div>
                </button>
                
                <button className="bg-white/80 rounded-lg p-3 text-center hover:shadow-md transition-shadow">
                  <Target className="w-6 h-6 text-[#FFB27F] mx-auto mb-2" />
                  <div className="text-sm font-medium text-gray-900">Set Goals</div>
                </button>
                
                <button className="bg-white/80 rounded-lg p-3 text-center hover:shadow-md transition-shadow">
                  <FileText className="w-6 h-6 text-[#FFB27F] mx-auto mb-2" />
                  <div className="text-sm font-medium text-gray-900">Create Report</div>
                </button>
                
                <button className="bg-white/80 rounded-lg p-3 text-center hover:shadow-md transition-shadow">
                  <Calendar className="w-6 h-6 text-[#FFB27F] mx-auto mb-2" />
                  <div className="text-sm font-medium text-gray-900">Schedule Meeting</div>
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Student Detail Modal */}
      {showStudentModal && selectedStudent && (
        <StudentDetailModal 
          student={selectedStudent} 
          onClose={() => {
            setShowStudentModal(false);
            setSelectedStudent(null);
          }} 
        />
      )}

      {/* Mobile Navigation */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 xl:hidden">
        <nav className="flex bg-white/90 backdrop-blur-sm rounded-2xl p-1 shadow-lg border border-gray-200">
          {['overview', 'students', 'reports'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl capitalize text-sm transition-all ${
                activeTab === tab
                  ? "bg-[#FFD36E] text-[#5b3b1e] font-semibold"
                  : "text-gray-600 hover:text-gray-900"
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

export default ParentTeacherPortal;

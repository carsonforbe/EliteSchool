import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Trophy, 
  Award, 
  BookOpen, 
  Clock, 
  Star, 
  TrendingUp, 
  Calendar, 
  Target,
  Play,
  Download,
  Share2,
  Heart,
  ChevronRight,
  CheckCircle,
  BarChart3,
  Users,
  Bookmark,
  Sparkles,
  Crown,
  Zap,
  AlertCircle
} from 'lucide-react';
import { useAuth } from "../context/AuthContext";

const StudentDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    user: null,
    progress: null,
    currentCourses: [],
    recentActivity: [],
    achievements: [],
    recommendations: [],
    weeklySchedule: []
  });
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { user, api, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Fetch dashboard data from API
  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!isAuthenticated) {
        navigate("/login");
        return;
      }

      setLoading(true);
      setError('');
      
      try {
        // Fetch progress overview
        const progressResponse = await api.get("/api/progress/overview/");
        const progressData = progressResponse.data;

        // Fetch enrolled courses with progress
        const coursesResponse = await api.get("/api/progress/courses/");
        const coursesData = coursesResponse.data;

        // Fetch recent activity
        const activityResponse = await api.get("/api/progress/activity/30/");
        const activityData = activityResponse.data;

        // Fetch lesson recommendations
        const recommendationsResponse = await api.get("/api/lessons/?ordering=-rating&limit=3");
        const recommendationsData = recommendationsResponse.data.results || recommendationsResponse.data;

        // Calculate weekly schedule from activity
        const weeklySchedule = calculateWeeklySchedule(activityData);

        setDashboardData({
          user: {
            name: user?.first_name || user?.username || 'Explorer',
            level: Math.floor((progressData.total_lessons_completed || 0) / 10) + 1,
            points: progressData.total_lessons_completed * 100 || 0,
            streak: progressData.current_streak || 0,
            rank: getRank(progressData.total_lessons_completed),
            avatar: "🦁",
            nextLevelPoints: (Math.floor((progressData.total_lessons_completed || 0) / 10) + 1) * 1000
          },
          progress: {
            completed_lessons: progressData.total_lessons_completed || 0,
            total_lessons: progressData.total_lessons_completed + 20, // Estimate total
            total_learning_time: progressData.total_time_spent || 0,
            average_score: progressData.average_quiz_score || 0,
            weekly_goal: 5,
            weekly_progress: Math.min(progressData.total_lessons_completed || 0, 5)
          },
          currentCourses: coursesData.map(course => ({
            id: course.category,
            title: course.category_name,
            category: "Learning Course",
            progress: course.progress_percentage,
            next_lesson: "Continue Learning",
            thumbnail: course.category_icon || "📚",
            color: "from-[#FFF2D6] to-[#FFE0C6]",
            time_estimate: `${Math.round((100 - course.progress_percentage) * 2)} min left`
          })),
          recentActivity: activityData.slice(0, 10).map(activity => ({
            id: activity.date,
            type: 'lesson_completed',
            title: 'Learning Activity',
            course: 'YAHVENTECH school',
            points: 100,
            time: new Date(activity.date).toLocaleDateString()
          })),
          achievements: generateAchievements(progressData),
          recommendations: recommendationsData.map(lesson => ({
            id: lesson.id,
            title: lesson.title,
            category: lesson.category?.name || "General",
            duration: `${lesson.duration}m`,
            difficulty: lesson.difficulty,
            rating: lesson.rating,
            students_count: lesson.students,
            thumbnail: lesson.thumbnail,
            reason: "Highly Rated"
          })),
          weeklySchedule: weeklySchedule
        });

      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please try again.");
        
        setFallbackData();
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [api, isAuthenticated, navigate, user]);

  // Helper functions
  const calculateWeeklySchedule = (activityData) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    
    return days.map((day, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - today.getDay() + index);
      
      const dayActivity = activityData.find(activity => 
        new Date(activity.date).toDateString() === date.toDateString()
      );
      
      return {
        day,
        completed: !!dayActivity,
        points: dayActivity ? 100 : 0
      };
    });
  };

  const getRank = (lessonsCompleted) => {
    if (lessonsCompleted >= 50) return "Expert";
    if (lessonsCompleted >= 25) return "Advanced";
    if (lessonsCompleted >= 10) return "Intermediate";
    return "Beginner";
  };

  const generateAchievements = (progressData) => {
    return [
      {
        id: 1,
        title: "First Steps",
        description: "Complete your first lesson",
        icon: "👣",
        earned: progressData.total_lessons_completed > 0,
        progress: Math.min(progressData.total_lessons_completed, 1),
        target: 1,
        rarity: "common",
        date_earned: progressData.total_lessons_completed > 0 ? new Date().toISOString() : null
      },
      {
        id: 2,
        title: "Week Warrior",
        description: "Maintain a 7-day learning streak",
        icon: "🔥",
        earned: progressData.current_streak >= 7,
        progress: Math.min(progressData.current_streak, 7),
        target: 7,
        rarity: "rare",
        date_earned: progressData.current_streak >= 7 ? new Date().toISOString() : null
      },
      {
        id: 3,
        title: "Course Master",
        description: "Complete 5 courses",
        icon: "🎓",
        earned: progressData.total_courses_completed >= 5,
        progress: progressData.total_courses_completed,
        target: 5,
        rarity: "epic",
        date_earned: progressData.total_courses_completed >= 5 ? new Date().toISOString() : null
      }
    ];
  };

  // Fallback data
  const setFallbackData = () => {
    const fallbackData = {
      user: {
        name: user?.first_name || user?.username || 'Explorer',
        level: 1,
        points: 0,
        streak: 0,
        rank: "Beginner",
        avatar: "🦁",
        nextLevelPoints: 1000
      },
      progress: {
        completed_lessons: 0,
        total_lessons: 48,
        total_learning_time: 0,
        average_score: 0,
        weekly_goal: 5,
        weekly_progress: 0
      },
      currentCourses: [],
      recentActivity: [],
      achievements: [],
      recommendations: [],
      weeklySchedule: [
        { day: "Mon", completed: false, points: 0 },
        { day: "Tue", completed: false, points: 0 },
        { day: "Wed", completed: false, points: 0 },
        { day: "Thu", completed: false, points: 0 },
        { day: "Fri", completed: false, points: 0 },
        { day: "Sat", completed: false, points: 0 },
        { day: "Sun", completed: false, points: 0 }
      ]
    };

    setDashboardData(fallbackData);
  };

  // Calculate derived statistics
  const stats = {
    completionRate: Math.round(
      (dashboardData.progress?.completed_lessons / (dashboardData.progress?.total_lessons || 1)) * 100
    ) || 0,
    weeklyGoalProgress: Math.round(
      (dashboardData.progress?.weekly_progress / (dashboardData.progress?.weekly_goal || 1)) * 100
    ) || 0,
    levelProgress: Math.round(
      (dashboardData.user?.points / (dashboardData.user?.nextLevelPoints || 1)) * 100
    ) || 0,
    totalBadges: dashboardData.achievements?.filter(a => a.earned).length || 0
  };

  const startCourse = async (courseId) => {
    try {
      navigate("/courses", { 
        state: { 
          categoryId: courseId
        } 
      });
    } catch (err) {
      console.error("Error starting course:", err);
      setError("Failed to start course. Please try again.");
    }
  };

  const shareProgress = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My YAHVENTECH Progress',
        text: `I'm ${dashboardData.user?.rank} on YAHVENTECH school and completed ${dashboardData.progress?.completed_lessons} lessons!`,
        url: window.location.href,
      });
    } else {
      alert(`Share your progress: ${dashboardData.user?.rank} level, ${dashboardData.progress?.completed_lessons} lessons completed!`);
    }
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

  const CourseCard = ({ course }) => (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${course.color} flex items-center justify-center text-xl`}>
            {course.thumbnail}
          </div>
          <div>
            <h3 className="font-bold text-gray-900">{course.title}</h3>
            <p className="text-sm text-gray-600">{course.category}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-[#6E2C05]">{course.progress}%</div>
          <div className="text-xs text-gray-500">Complete</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">Next: {course.next_lesson}</span>
          <span className="text-gray-500">{course.time_estimate}</span>
        </div>
        <ProgressBar progress={course.progress} />
      </div>

      <button 
        onClick={() => startCourse(course.id)}
        className="w-full bg-[#FFE6D0] hover:bg-[#FFD9B3] text-[#8C4D26] font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        <Play className="w-4 h-4" />
        {course.progress > 0 ? 'Continue Learning' : 'Start Learning'}
      </button>
    </div>
  );

  const AchievementCard = ({ achievement }) => (
    <div className={`bg-white rounded-xl p-4 shadow-sm border-2 ${
      achievement.earned 
        ? 'border-[#FFD36E] bg-[#FFFDF6]' 
        : 'border-gray-100 opacity-75'
    }`}>
      <div className="flex items-start gap-3">
        <div className={`text-2xl p-3 rounded-lg ${
          achievement.earned 
            ? 'bg-[#FFF8E6]' 
            : 'bg-gray-100'
        }`}>
          {achievement.icon}
        </div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-bold text-gray-900">{achievement.title}</h4>
            {achievement.earned && (
              <div className="flex items-center gap-1 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                <CheckCircle className="w-3 h-3" />
                Earned
              </div>
            )}
          </div>
          
          <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
          
          <div className="flex items-center justify-between">
            {achievement.earned ? (
              <div className="text-xs text-gray-500">
                {achievement.date_earned && `Earned on ${new Date(achievement.date_earned).toLocaleDateString()}`}
              </div>
            ) : (
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-semibold">{achievement.progress}/{achievement.target}</span>
                </div>
                <ProgressBar progress={(achievement.progress / achievement.target) * 100} height="h-1.5" />
              </div>
            )}
            
            <div className={`text-xs px-2 py-1 rounded-full ${
              achievement.rarity === 'common' ? 'bg-blue-100 text-blue-800' :
              achievement.rarity === 'rare' ? 'bg-purple-100 text-purple-800' :
              'bg-orange-100 text-orange-800'
            }`}>
              {achievement.rarity}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ActivityItem = ({ activity }) => {
    const getActivityIcon = () => {
      switch (activity.type) {
        case 'lesson_completed': return <BookOpen className="w-5 h-5 text-green-600" />;
        case 'badge_earned': return <Award className="w-5 h-5 text-yellow-600" />;
        case 'quiz_completed': return <Star className="w-5 h-5 text-blue-600" />;
        case 'streak_milestone': return <Zap className="w-5 h-5 text-orange-600" />;
        default: return <BookOpen className="w-5 h-5 text-gray-600" />;
      }
    };

    const getActivityColor = () => {
      switch (activity.type) {
        case 'lesson_completed': return 'bg-green-100';
        case 'badge_earned': return 'bg-yellow-100';
        case 'quiz_completed': return 'bg-blue-100';
        case 'streak_milestone': return 'bg-orange-100';
        default: return 'bg-gray-100';
      }
    };

    return (
      <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getActivityColor()}`}>
          {getActivityIcon()}
        </div>
        
        <div className="flex-1">
          <div className="font-medium text-gray-900">{activity.title}</div>
          <div className="text-sm text-gray-600">{activity.course}</div>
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

  const WeeklyProgress = () => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Weekly Progress</h3>
        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1 text-green-600">
            <CheckCircle className="w-4 h-4" />
            <span>
              {dashboardData.weeklySchedule.filter(day => day.completed).length}/7 days
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {dashboardData.weeklySchedule.map((day, index) => (
          <div key={index} className="text-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1 ${
              day.completed 
                ? 'bg-[#FFD36E] text-[#5b3b1e]' 
                : 'bg-gray-100 text-gray-400'
            }`}>
              {day.completed ? <CheckCircle className="w-5 h-5" /> : day.day[0]}
            </div>
            <div className="text-xs text-gray-600">{day.day}</div>
            {day.points > 0 && (
              <div className="text-xs font-semibold text-[#FFB27F]">+{day.points}</div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Weekly Goal</span>
          <span className="text-sm text-gray-600">
            {dashboardData.progress?.weekly_progress || 0}/{dashboardData.progress?.weekly_goal || 5} lessons
          </span>
        </div>
        <ProgressBar progress={stats.weeklyGoalProgress} />
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFB27F] mx-auto"></div>
          <p className="mt-4 text-[#7A6A63]">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] text-[#3B2F2F]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="text-xl font-bold bg-gradient-to-r from-[#A64F1F] to-[#6E2C05] bg-clip-text text-transparent">
                YAHVENTECH School Dashboard
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <nav className="hidden md:flex gap-1">
                {[
                  { name: "overview", path: "/dashboard" },
                  { name: "courses", path: "/courses" },
                  { name: "progress", path: "/progress" },
                  { name: "achievements", path: "/achievements" },
                ].map(({ name, path }) => (
                  <Link
                    key={name}
                    to={path}
                    onClick={() => setActiveTab(name)}
                    className={`px-4 py-2 rounded-lg capitalize text-sm font-medium transition-colors ${
                      activeTab === name
                        ? "bg-[#FFD36E] text-[#5b3b1e]"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    {name}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-3 bg-[#FFE6D0] rounded-lg px-3 py-2">
                <div className="w-8 h-8 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-full flex items-center justify-center text-sm font-bold">
                  {dashboardData.user?.avatar || "👤"}
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-semibold text-[#8C4D26]">
                    {dashboardData.user?.name}
                  </div>
                  <div className="text-xs text-[#A64F1F]">
                    Level {dashboardData.user?.level} {dashboardData.user?.rank}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
            <button 
              onClick={() => setError("")}
              className="ml-auto text-red-500 hover:text-red-700"
            >
              ×
            </button>
          </div>
        )}

        {/* Welcome Section */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-[#FFF1D9] to-[#FFF4E6] rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-[#6E2C05] mb-2">
                  Welcome back, {dashboardData.user?.name}! 👋
                </h1>
                <p className="text-[#7A6A63] text-lg">
                  {dashboardData.progress?.completed_lessons > 0 
                    ? `You've completed ${dashboardData.progress.completed_lessons} lessons. Keep going!`
                    : "Ready to start your learning adventure?"
                  }
                </p>
              </div>
              
              <div className="flex items-center gap-4 mt-4 lg:mt-0">
                <div className="text-center bg-white/80 rounded-lg p-3 min-w-24">
                  <div className="text-xl font-bold text-[#6E2C05]">{dashboardData.user?.streak}</div>
                  <div className="text-xs text-[#7A6A63]">Day Streak</div>
                </div>
                <div className="text-center bg-white/80 rounded-lg p-3 min-w-24">
                  <div className="text-xl font-bold text-[#6E2C05]">{dashboardData.user?.points}</div>
                  <div className="text-xs text-[#7A6A63]">Total Points</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Learning Progress"
              value={`${stats.completionRate}%`}
              subtitle={`${dashboardData.progress?.completed_lessons}/${dashboardData.progress?.total_lessons} lessons`}
              icon={BookOpen}
              trend={{ direction: 'up', value: '5% this week' }}
            />
            
            <StatCard
              title="Level Progress"
              value={`Level ${dashboardData.user?.level}`}
              subtitle={`${dashboardData.user?.points}/${dashboardData.user?.nextLevelPoints} points`}
              icon={Trophy}
              color="text-[#D4AF37]"
            />
            
            <StatCard
              title="Learning Time"
              value={`${Math.round(dashboardData.progress?.total_learning_time / 60)}h`}
              subtitle="Total time learning"
              icon={Clock}
              color="text-[#2E8B57]"
            />
            
            <StatCard
              title="Achievements"
              value={stats.totalBadges}
              subtitle="Badges earned"
              icon={Award}
              color="text-[#FF6B6B]"
            />
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Courses & Weekly Progress */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[#6E2C05]">My Courses</h2>
                <button 
                  onClick={() => navigate("/courses")}
                  className="flex items-center gap-1 text-[#8C4D26] text-sm font-semibold hover:text-[#A64F1F]"
                >
                  Browse All Courses
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              
              {dashboardData.currentCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {dashboardData.currentCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-[#7A6A63] bg-white rounded-xl">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg mb-2">No active courses yet</p>
                  <p className="text-sm mb-4">Start your learning journey by exploring our courses</p>
                  <button 
                    onClick={() => navigate("/courses")}
                    className="bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-6 py-2 rounded-lg transition-colors"
                  >
                    Browse Courses
                  </button>
                </div>
              )}
            </section>

            {/* Weekly Progress */}
            <WeeklyProgress />
          </div>

          {/* Right Column - Activity & Achievements */}
          <div className="space-y-8">
            {/* Recent Activity */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#FFD36E]" />
                  Recent Activity
                </h3>
              </div>
              
              <div className="p-4">
                {dashboardData.recentActivity.length > 0 ? (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {dashboardData.recentActivity.map((activity) => (
                      <ActivityItem key={activity.id} activity={activity} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-[#7A6A63]">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p>No recent activity</p>
                    <p className="text-sm">Complete lessons to see your activity here</p>
                  </div>
                )}
              </div>
            </section>

            {/* Achievements */}
            <section className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Crown className="w-5 h-5 text-[#FFD36E]" />
                  Achievements
                </h3>
              </div>
              
              <div className="p-4">
                {dashboardData.achievements.length > 0 ? (
                  <div className="space-y-4">
                    {dashboardData.achievements.slice(0, 3).map((achievement) => (
                      <AchievementCard key={achievement.id} achievement={achievement} />
                    ))}
                    
                    <button 
                      onClick={() => navigate("/achievements")}
                      className="w-full text-center text-[#8C4D26] text-sm font-semibold py-3 hover:text-[#A64F1F] transition-colors"
                    >
                      View All Achievements
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-8 text-[#7A6A63]">
                    <Trophy className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p>No achievements yet</p>
                    <p className="text-sm">Complete lessons to earn achievements</p>
                  </div>
                )}
              </div>
            </section>

            {/* Recommendations */}
            <section className="bg-gradient-to-br from-[#FFF1D9] to-[#FFF4E6] rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#6E2C05] mb-4">Recommended for You</h3>
              
              {dashboardData.recommendations.length > 0 ? (
                <div className="space-y-3">
                  {dashboardData.recommendations.map((rec) => (
                    <div key={rec.id} className="bg-white/80 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer"
                         onClick={() => navigate(`/lesson/${rec.id}`)}>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-xl shadow-sm">
                          {rec.thumbnail}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-900 text-sm">{rec.title}</div>
                          <div className="text-xs text-gray-600">{rec.category} • {rec.duration}</div>
                          <div className="text-xs text-[#FFB27F]">{rec.reason}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-[#7A6A63] text-sm">
                  Complete some lessons to get personalized recommendations
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Motivation Section */}
        <section className="mt-12 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-2xl p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-[#5b3b1e] mb-3">
              Keep Up the Great Work! 🎉
            </h2>
            <p className="text-[#8C4D26] mb-6">
              {dashboardData.progress?.completed_lessons > 0 
                ? "You're making amazing progress in your learning journey. Every lesson brings you closer to becoming a YAHVENTECH School expert!"
                : "Start your learning adventure today and discover the roadmaps of YAHVENTECH School!"
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button 
                onClick={() => navigate("/courses")}
                className="bg-white text-[#5b3b1e] font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
              >
                {dashboardData.progress?.completed_lessons > 0 ? 'Continue Learning' : 'Start Learning'}
              </button>
              <button 
                onClick={shareProgress}
                className="bg-[#5b3b1e] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#4a2f17] transition-colors shadow-sm"
              >
                Share Progress
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Navigation */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 lg:hidden">
        <nav className="flex bg-white/90 backdrop-blur-sm rounded-2xl p-1 shadow-lg border border-gray-200">
          {['overview', 'courses', 'progress', 'achievements'].map((tab) => (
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

export default StudentDashboard;
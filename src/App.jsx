import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

import SafariSchool from "./pages/SafariSchool";
import LessonPlayer from "./pages/LessonPlayer";
import StudentDashboard from "./pages/StudentDashboard";
import ParentTeacherPortal from "./pages/ParentTeacherPortal";
import LessonCreator from "./pages/LessonCreator";
import SocialHub from "./pages/SosialHub";
import AssessmentCreator from "./pages/AssessmentCreator";
import EliteCurriculumVault from "./pages/CirriculumManager";
import AllLessonsPage from "./pages/AllLessonsPage";
import KidsVideoHub from "./pages/KidsVideoHub";
import GamesPage from "./pages/GamesPage";
import AuthPage from "./pages/AuthPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import EducationalYouTube from "./pages/KidsVideoHub";
import MindGamesPage from "./pages/GamesPage";
import ScienceGames from "./pages/ScienceGames";
import FoundationalMathLesson from "./pages/lessons/mathGrade1";
import EnglishActivitiesLesson from "./pages/lessons/englishGrade1";
import KiswahiliActivitiesLesson from "./pages/lessons/swahiliGrade1";
import EnvironmentalActivitiesLesson from "./pages/lessons/ecoGrade1"
import HygieneAndNutritionLesson from "./pages/lessons/hyGrade1";
import MathematicalActivities from "./pages/lessons/mathGrade2";
import EnglishActivities from "./pages/lessons/englishGrade2";
import AddCoursePage from "./pages/AddCoursePage";
import SubscriptionPage from "./pages/SubscriptionPage";
import PaymentFlow from "./pages/PaymentFlow";
import PaymentHistory from "./pages/PaymentHistory";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public route */}
          <Route path="/login" element={<AuthPage />} />

          {/* Protected routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <SafariSchool />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/teacher"
            element={
              <ProtectedRoute>
                <ParentTeacherPortal />
              </ProtectedRoute>
            }
          />
          <Route
            path="/LessonPlayer"
            element={
              <ProtectedRoute>
                <LessonPlayer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/LessonCreator"
            element={
              <ProtectedRoute>
                <LessonCreator />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hub"
            element={
              <ProtectedRoute>
                <SocialHub />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ciriculum"
            element={
              <ProtectedRoute>
                <EliteCurriculumVault />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-assassment"
            element={
              <ProtectedRoute>
                <AssessmentCreator />
              </ProtectedRoute>
            }
          />
          <Route
            path="/courses"
            element={
              <ProtectedRoute>
                <AllLessonsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-course"
            element={
              <ProtectedRoute>
                <AddCoursePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/subscription"
            element={
              <ProtectedRoute>
                <SubscriptionPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment"
            element={
              <ProtectedRoute>
                <PaymentFlow />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment-history"
            element={
              <ProtectedRoute>
                <PaymentHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/videos"
            element={
              <ProtectedRoute>
                <KidsVideoHub />
              </ProtectedRoute>
            }
          />
          <Route
            path="/games"
            element={
              <ProtectedRoute>
                <MindGamesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/challenges"
            element={
              <ProtectedRoute>
                <ScienceGames />
              </ProtectedRoute>
            }
          />

          {/* Course routes */}
          <Route
            path="/courses/:courseId"
            element={
              <ProtectedRoute>
                <CourseDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/courses/:courseId/lessons/:lessonSlug"
            element={
              <ProtectedRoute>
                <CourseDetailPage />
              </ProtectedRoute>
            }
          />

          {/* Grade 1 Lessons */}
          <Route path="/mathGrade1" element={
            <ProtectedRoute>
              < FoundationalMathLesson />
            </ProtectedRoute>
          }
          />
          <Route path="/englishGrade1" element={
            <ProtectedRoute>
              < EnglishActivitiesLesson />
            </ProtectedRoute>
          }
          />

          <Route path="/swahiliGrade1" element={
            <ProtectedRoute>
              < KiswahiliActivitiesLesson />
            </ProtectedRoute>
          }
          />

          <Route path="/ecoGrade1" element={
            <ProtectedRoute>
              < EnvironmentalActivitiesLesson />
            </ProtectedRoute>
          }
          />

          <Route path='/hygineGrade1' element={
            <ProtectedRoute>
              < HygieneAndNutritionLesson />
            </ProtectedRoute>
          }
          />

          {/* Grade 2 Lessons */}
          <Route path="/mathGrade2" element={
            <ProtectedRoute>
              < MathematicalActivities />
            </ProtectedRoute>
          }
          />

          <Route path="/englishGrade2" element={
            <ProtectedRoute>
              < EnglishActivities />
            </ProtectedRoute>
          }
          />

          {/* Catch-all route for 404 pages */}
          <Route
            path="*"
            element={
              <ProtectedRoute>
                <div className="flex items-center justify-center min-h-screen bg-gray-50">
                  <div className="text-center max-w-md mx-auto p-8 bg-white rounded-lg shadow-md">
                    <h1 className="text-3xl font-bold text-gray-800 mb-4">404</h1>
                    <p className="text-gray-600 mb-6">The page you're looking for doesn't exist.</p>
                    <div className="space-y-3">
                      <a
                        href="/courses"
                        className="block w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded transition-colors"
                      >
                        Go to Courses
                      </a>
                      <button
                        onClick={() => window.history.back()}
                        className="block w-full bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded transition-colors"
                      >
                        Go Back
                      </button>
                    </div>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

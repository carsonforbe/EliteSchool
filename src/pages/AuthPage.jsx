// AuthPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  AlertCircle,
  User as UserIcon,
  BookOpen,
  Users,
  Shield,
  Calendar,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1/";

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    password_confirm: "",
    first_name: "",
    last_name: "",
    user_type: "student",
    date_of_birth: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /**
   * Determine redirect path based on user object returned by backend.
   * Tries several possible field names so it's tolerant to backend shape.
   */
  const getRedirectPathForUser = (user) => {
    if (!user) return "/";

    const possibleRole =
      (user.role ?? user.user_type ?? user.type ?? user.userType ?? "")
        .toString()
        .toLowerCase();

    //if (possibleRole.includes("teacher")) return "/teacher";
    if (possibleRole.includes("student")) return "/learn";
    if (possibleRole.includes("parent")) return "/";
    if (possibleRole.includes("admin")) return "/";
    return "/";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (activeTab === "login") {
        // login returns the user profile (from AuthContext.login)
        const user = await login({
          email: formData.email,
          password: formData.password,
        });

        const redirectPath = getRedirectPathForUser(user);
        navigate(redirectPath, { replace: true });
      } else {
        // client-side validation
        if (!formData.username) throw new Error("Username is required");
        if (!formData.first_name || !formData.last_name)
          throw new Error("First name and last name are required");
        if (formData.password.length < 6)
          throw new Error("Password must be at least 6 characters");
        if (formData.password !== formData.password_confirm)
          throw new Error("Passwords do not match");

        // Signup request
        const signupUrl = `${API_BASE}api/auth/signup/`;
        const response = await fetch(signupUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: formData.username,
            email: formData.email,
            password: formData.password,
            password_confirm: formData.password_confirm,
            first_name: formData.first_name,
            last_name: formData.last_name,
            user_type: formData.user_type,
            date_of_birth: formData.date_of_birth || undefined,
          }),
        });

        // Try parse JSON, but be tolerant if server returns non-JSON
        let data = null;
        try {
          data = await response.json();
        } catch (parseErr) {
          const text = await response.text().catch(() => "");
          throw new Error(
            `Signup failed: server responded with non-JSON: ${text || response.statusText}`
          );
        }

        if (!response.ok) {
          // Try collect best error message from server response shape
          const errMsg =
            data?.password?.[0] ||
            data?.email?.[0] ||
            data?.username?.[0] ||
            data?.detail ||
            data?.error ||
            (typeof data === "string" ? data : null) ||
            "Signup failed";
          throw new Error(errMsg);
        }

        // After successful signup, auto-login
        const user = await login({
          email: formData.email,
          password: formData.password,
        });
        const redirectPath = getRedirectPathForUser(user);
        navigate(redirectPath, { replace: true });
      }
    } catch (err) {
      // Handle errors from fetch or axios (login might throw axios error)
      // Normalize error message
      const message =
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        err?.message ||
        String(err) ||
        "Something went wrong";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
      {/* YAHVENTECH School Branding */}
      <div className="absolute top-6 left-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-amber-900">YAHVENTECH School</h1>
          <p className="text-xs text-amber-700">Adventure in Learning</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-amber-200">
        {/* Header with Safari Theme */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-400 p-6 text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
            <UserIcon className="w-8 h-8 text-amber-600" />
          </div>
          <h2 className="text-2xl font-bold text-amber-900">
            {activeTab === "login" ? "Welcome Back!" : "Join the Adventure!"}
          </h2>
          <p className="text-amber-800 text-sm mt-1">
            {activeTab === "login"
              ? "Continue your learning journey"
              : "Start your educational safari today"}
          </p>
        </div>

        <div className="p-8">
          {/* Tabs */}
          <div className="flex mb-8 bg-amber-50 rounded-xl p-1">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 py-3 font-semibold transition-all rounded-lg ${
                activeTab === "login"
                  ? "bg-white text-amber-900 shadow-sm border border-amber-200"
                  : "text-amber-700 hover:text-amber-900"
              }`}
            >
              <LogIn className="w-4 h-4 inline mr-2" />
              Login
            </button>
            <button
              onClick={() => setActiveTab("signup")}
              className={`flex-1 py-3 font-semibold transition-all rounded-lg ${
                activeTab === "signup"
                  ? "bg-white text-amber-900 shadow-sm border border-amber-200"
                  : "text-amber-700 hover:text-amber-900"
              }`}
            >
              <UserPlus className="w-4 h-4 inline mr-2" />
              Signup
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {activeTab === "signup" && (
              <>
                {/* Name Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600" />
                    <input
                      type="text"
                      name="first_name"
                      value={formData.first_name}
                      onChange={handleInputChange}
                      placeholder="First Name"
                      className="w-full pl-10 pr-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 text-amber-900 placeholder-amber-500"
                      required
                    />
                  </div>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600" />
                    <input
                      type="text"
                      name="last_name"
                      value={formData.last_name}
                      onChange={handleInputChange}
                      placeholder="Last Name"
                      className="w-full pl-10 pr-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 text-amber-900 placeholder-amber-500"
                      required
                    />
                  </div>
                </div>

                {/* Username */}
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="Username"
                    className="w-full pl-10 pr-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 text-amber-900 placeholder-amber-500"
                    required
                  />
                </div>

                {/* Date of Birth */}
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600" />
                  <input
                    type="date"
                    name="date_of_birth"
                    value={formData.date_of_birth}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 text-amber-900 placeholder-amber-500"
                    required
                  />
                </div>

                {/* User Type */}
                <div className="relative">
                  <Users className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600" />
                  <select
                    name="user_type"
                    value={formData.user_type}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 text-amber-900 appearance-none"
                  >
                    <option value="student">🎓 Student</option>
                    <option value="teacher">👩‍🏫 Teacher</option>
                    <option value="parent">👨‍👩‍👧‍👦 Parent</option>
                    <option value="admin">🛡️ Administrator</option>
                  </select>
                </div>
              </>
            )}

            {/* Email - Always shown */}
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email address"
                className="w-full pl-10 pr-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 text-amber-900 placeholder-amber-500"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password"
                className="w-full pl-10 pr-12 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 text-amber-900 placeholder-amber-500"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-600 hover:text-amber-800 transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Password Confirm - Only for signup */}
            {activeTab === "signup" && (
              <div className="relative">
                <Shield className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password_confirm"
                  value={formData.password_confirm}
                  onChange={handleInputChange}
                  placeholder="Confirm Password"
                  className="w-full pl-10 pr-4 py-3 bg-amber-50 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400 text-amber-900 placeholder-amber-500"
                  required
                />
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-xl border border-red-200">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm break-words">{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-amber-900 font-bold py-4 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-amber-900 border-t-transparent rounded-full animate-spin mr-2"></div>
                  Processing...
                </div>
              ) : activeTab === "login" ? (
                "Start Learning Adventure"
              ) : (
                "Create Safari Account"
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-amber-700">
            {activeTab === "login" ? (
              <>
                New to YAHVENTECH School?{" "}
                <button
                  type="button"
                  onClick={() => setActiveTab("signup")}
                  className="text-amber-800 hover:text-amber-900 font-semibold underline transition-colors"
                >
                  Join the Adventure
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className="text-amber-800 hover:text-amber-900 font-semibold underline transition-colors"
                >
                  Continue Journey
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Safari-themed decorative elements */}
      <div className="absolute bottom-4 right-4 text-amber-300">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="currentColor">
          <path d="M40 20C50 20 55 30 55 40C55 50 50 55 40 55C30 55 25 50 25 40C25 30 30 20 40 20Z" />
          <path d="M35 35C35 37 36 38 38 38C40 38 41 37 41 35C41 33 40 32 38 32C36 32 35 33 35 35Z" />
        </svg>
      </div>
    </div>
  );
};

export default AuthPage;

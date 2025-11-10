import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from 'react-router-dom';
import {
  Play,
  Search,
  Filter,
  Grid,
  List,
  Clock,
  Users,
  Star,
  BookOpen,
  ChevronRight,
  Heart,
  Volume2,
  Download,
  Share2,
  CheckCircle,
  Lock,
  TrendingUp,
  History,
  ThumbsUp,
  Eye,
  Gem,
  Pocket,
  Scroll,
  Feather,
  Wine,
  Globe,
  Briefcase
} from "lucide-react";

const EliteVideoArchive = () => {
  const [videos, setVideos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("relevance");
  const [loading, setLoading] = useState(false);
  const [nextPageToken, setNextPageToken] = useState("");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const observerRef = useRef();

  // YouTube API configuration
  const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || "YOUR_YOUTUBE_API_KEY";
  const BASE_URL = "https://www.googleapis.com/youtube/v3/search";
  const VIDEO_URL = "https://www.googleapis.com/youtube/v3/videos";

  // Exclusive Educational Categories
  const CATEGORIES = [
    {
      id: "mathematics",
      title: "Mathematics",
      description: "Pure & Applied Mathematics, Quantitative Finance, Advanced Logic",
      icon: "Mathematical Symbol",
      color: "from-[#0f172a] to-[#1e293b]",
      searchQueries: [
        "advanced mathematics tutorial", "quantitative finance lecture", "number theory explained",
        "mathematical proofs", "elite math education", "oxford mathematics"
      ]
    },
    {
      id: "science",
      title: "Natural Sciences",
      description: "Theoretical Physics, Quantum Mechanics, Molecular Biology",
      icon: "Microscope",
      color: "from-[#1e293b] to-[#334155]",
      searchQueries: [
        "quantum mechanics lecture", "theoretical physics", "molecular biology advanced",
        "cambridge science", "nobel prize lectures", "elite science education"
      ]
    },
    {
      id: "programming",
      title: "Computer Science",
      description: "Algorithmic Theory, Systems Architecture, Cryptography",
      icon: "Laptop",
      color: "from-[#334155] to-[#475569]",
      searchQueries: [
        "advanced algorithms", "systems programming", "cryptography lecture",
        "stanford cs", "mit computer science", "elite coding"
      ]
    },
    {
      id: "economics",
      title: "Economics & Finance",
      description: "Macroeconomics, Financial Derivatives, Behavioral Economics",
      icon: "Chart",
      color: "from-[#475569] to-[#64748b]",
      searchQueries: [
        "advanced macroeconomics", "derivatives trading", "behavioral finance",
        "harvard economics", "lse lectures", "elite finance"
      ]
    },
    {
      id: "history",
      title: "World History",
      description: "Ancient Civilizations, Diplomatic History, Geopolitics",
      icon: "Scroll",
      color: "from-[#64748b] to-[#94a3b8]",
      searchQueries: [
        "diplomatic history", "ancient civilizations advanced", "geopolitics lecture",
        "yale history", "oxford historical studies", "elite history"
      ]
    },
    {
      id: "languages",
      title: "Classical Languages",
      description: "Latin, Ancient Greek, Classical Chinese, Sanskrit",
      icon: "Feather",
      color: "from-[#94a3b8] to-[#cbd5e1]",
      searchQueries: [
        "classical latin tutorial", "ancient greek grammar", "sanskrit studies",
        "harvard classics", "oxford classical languages", "elite philology"
      ]
    }
  ];

  // Prestige Levels
  const PRESTIGE_LEVELS = [
    { id: "all", label: "All Levels" },
    { id: "introductory", label: "Introductory" },
    { id: "advanced", label: "Advanced" },
    { id: "doctoral", label: "Doctoral" }
  ];

  // Fetch videos from YouTube API
  const fetchVideos = async (query, pageToken = "", reset = false) => {
    if (!API_KEY || API_KEY === "YOUR_YOUTUBE_API_KEY") {
      console.warn("Please add your YouTube API key");
      return;
    }
    setLoading(true);
    try {
      const searchParams = new URLSearchParams({
        part: "snippet",
        maxResults: "20",
        q: query,
        type: "video",
        videoDuration: "any",
        videoEmbeddable: "true",
        key: API_KEY,
        pageToken: pageToken
      });
      const response = await fetch(`${BASE_URL}?${searchParams}`);
      const data = await response.json();
      if (data.items) {
        const videoIds = data.items.map(item => item.id.videoId).join(",");
        const videoDetailsResponse = await fetch(
          `${VIDEO_URL}?part=snippet,statistics,contentDetails&id=${videoIds}&key=${API_KEY}`
        );
        const videoDetailsData = await videoDetailsResponse.json();
        const formattedVideos = data.items.map((item, index) => {
          const details = videoDetailsData.items[index];
          return {
            id: item.id.videoId,
            title: item.snippet.title,
            description: item.snippet.description,
            thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium.url,
            channelTitle: item.snippet.channelTitle,
            publishedAt: item.snippet.publishedAt,
            duration: details?.contentDetails?.duration || "PT0M0S",
            viewCount: parseInt(details?.statistics?.viewCount) || 0,
            likeCount: parseInt(details?.statistics?.likeCount) || 0,
            category: determineCategory(item.snippet.title + item.snippet.description),
            difficulty: determineDifficulty(item.snippet.title),
            rating: Math.min(5.0, Math.random() * 0.3 + 4.7),
            students: Math.floor(Math.random() * 5000) + 500,
            interactive: Math.random() > 0.8,
            hasAudio: true,
            enrolled: Math.random() > 0.7,
            completed: Math.random() > 0.85,
            new: Math.random() > 0.95,
            institution: generateInstitution(item.snippet.channelTitle)
          };
        });
        if (reset) {
          setVideos(formattedVideos);
        } else {
          setVideos(prev => [...prev, ...formattedVideos]);
        }
        setNextPageToken(data.nextPageToken || "");
      }
    } catch (error) {
      console.error("Error fetching videos:", error);
      if (reset) {
        setVideos(generateMockVideos());
      }
    } finally {
      setLoading(false);
    }
  };

  // Generate mock videos for fallback
  const generateMockVideos = () => {
    const institutions = ["Oxford University", "Harvard University", "Stanford University", "MIT", "Cambridge University", "Yale University", "Princeton University", "ETH Zürich"];
    const topics = {
      mathematics: ["Advanced Number Theory", "Algebraic Geometry", "Stochastic Processes", "Partial Differential Equations"],
      science: ["Quantum Field Theory", "Molecular Dynamics", "String Theory", "Advanced Biochemistry"],
      programming: ["Advanced Algorithms", "Operating Systems", "Compiler Design", "Cryptographic Protocols"],
      economics: ["Advanced Macroeconomics", "Financial Derivatives", "Game Theory", "Behavioral Economics"],
      history: ["Byzantine Empire", "Renaissance Diplomacy", "Cold War Geopolitics", "Ancient Trade Routes"],
      languages: ["Classical Latin Prose", "Homeric Greek", "Sanskrit Grammar", "Classical Chinese Poetry"]
    };
    return Array.from({ length: 30 }, (_, index) => {
      const category = Object.keys(topics)[Math.floor(Math.random() * Object.keys(topics).length)];
      const topic = topics[category][Math.floor(Math.random() * topics[category].length)];
      const institution = institutions[Math.floor(Math.random() * institutions.length)];
      return {
        id: `elite-${index}`,
        title: `${topic} — ${institution} Lecture Series`,
        description: `An exclusive lecture from ${institution} on ${topic.toLowerCase()}. Part of the Elite Video Archive's curated collection of world-class educational content.`,
        thumbnail: `https://picsum.photos/480/270?random=${index}`,
        channelTitle: `${institution} Official`,
        publishedAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        duration: "PT45M",
        viewCount: Math.floor(Math.random() * 500000) + 10000,
        likeCount: Math.floor(Math.random() * 25000) + 1000,
        category,
        difficulty: ["Introductory", "Advanced", "Doctoral"][Math.floor(Math.random() * 3)],
        rating: Math.random() * 0.2 + 4.8,
        students: Math.floor(Math.random() * 3000) + 200,
        interactive: true,
        hasAudio: true,
        enrolled: true,
        completed: Math.random() > 0.7,
        new: Math.random() > 0.9,
        institution
      };
    });
  };

  // Generate prestigious institution
  const generateInstitution = (channel) => {
    const elite = ["Oxford", "Harvard", "Stanford", "MIT", "Cambridge", "Yale", "Princeton", "ETH"];
    if (channel.toLowerCase().includes("university") || elite.some(e => channel.includes(e))) {
      return channel;
    }
    return elite[Math.floor(Math.random() * elite.length)] + " University";
  };

  // Determine category
  const determineCategory = (text) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes("math")) return "mathematics";
    if (lowerText.includes("science") || lowerText.includes("physics") || lowerText.includes("quantum")) return "science";
    if (lowerText.includes("programming") || lowerText.includes("algorithm")) return "programming";
    if (lowerText.includes("economics") || lowerText.includes("finance")) return "economics";
    if (lowerText.includes("history")) return "history";
    if (lowerText.includes("latin") || lowerText.includes("greek") || lowerText.includes("sanskrit")) return "languages";
    return "mathematics";
  };

  // Determine difficulty
  const determineDifficulty = (title) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes("doctoral") || lowerTitle.includes("phd") || lowerTitle.includes("research")) return "Doctoral";
    if (lowerTitle.includes("advanced") || lowerTitle.includes("graduate")) return "Advanced";
    return "Introductory";
  };

  // Format duration
  const formatDuration = (duration) => {
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    const hours = (match[1] || "").replace("H", "");
    const minutes = (match[2] || "").replace("M", "").padStart(2, '0');
    const seconds = (match[3] || "").replace("S", "").padStart(2, '0');
    return hours ? `${hours}:${minutes}:${seconds}` : `${minutes}:${seconds}`;
  };

  // Format view count
  const formatViewCount = (count) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  // Load more videos
  useEffect(() => {
    if (!nextPageToken || loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const query = searchTerm || getCategoryQuery(selectedCategory);
          fetchVideos(query, nextPageToken, false);
        }
      },
      { threshold: 1.0 }
    );
    if (observerRef.current) {
      observer.observe(observerRef.current);
    }
    return () => observer.disconnect();
  }, [nextPageToken, loading, searchTerm, selectedCategory]);

  // Initial load
  useEffect(() => {
    const query = searchTerm || getCategoryQuery(selectedCategory);
    if (query) {
      fetchVideos(query, "", true);
    }
  }, [searchTerm, selectedCategory]);

  // Get search query
  const getCategoryQuery = (categoryId) => {
    if (categoryId === "all") {
      return "elite university lectures";
    }
    const category = CATEGORIES.find(cat => cat.id === categoryId);
    return category ? category.searchQueries[0] : "elite education";
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchTerm || getCategoryQuery(selectedCategory);
    fetchVideos(query, "", true);
  };

  // Filter and sort
  const filteredVideos = videos.filter(video => {
    const matchesCategory = selectedCategory === "all" || video.category === selectedCategory;
    const matchesDifficulty = difficultyFilter === "all" || 
      video.difficulty.toLowerCase().includes(difficultyFilter);
    return matchesCategory && matchesDifficulty;
  });

  const sortedVideos = [...filteredVideos].sort((a, b) => {
    switch (sortBy) {
      case "popular": return b.viewCount - a.viewCount;
      case "rating": return b.rating - a.rating;
      case "newest": return new Date(b.publishedAt) - new Date(a.publishedAt);
      case "duration": return a.duration.localeCompare(b.duration);
      default: return 0;
    }
  });

  // Video Player Component
  const VideoPlayer = ({ video }) => (
    <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-2xl w-full max-w-7xl max-h-[92vh] overflow-hidden border border-[#fbbf24]">
        <div className="flex items-center justify-between p-6 border-b border-[#334155]">
          <h2 className="text-xl font-serif text-[#e2e8f0] tracking-wide">{video.title}</h2>
          <button
            onClick={() => setSelectedVideo(null)}
            className="p-2 hover:bg-[#334155] rounded-lg transition-colors"
          >
            ×
          </button>
        </div>
        <div className="p-6">
          <div className="aspect-w-16 aspect-h-9 bg-black rounded-lg mb-6 overflow-hidden border border-[#334155]">
            <iframe
              src={`https://www.youtube.com/embed/${video.id}`}
              title={video.title}
              className="w-full h-96"
              allowFullScreen
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h3 className="text-lg font-serif text-[#fbbf24] mb-3 tracking-widest">{video.institution}</h3>
              <p className="text-[#94a3b8] text-sm mb-6 italic leading-relaxed">{video.description}</p>
              <div className="flex items-center gap-6 text-sm text-[#94a3b8] mb-6">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  {formatViewCount(video.viewCount)} views
                </div>
                <div className="flex items-center gap-2">
                  <ThumbsUp className="w-4 h-4" />
                  {formatViewCount(video.likeCount)} likes
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {formatDuration(video.duration)}
                </div>
              </div>
            </div>
            <div className="space-y-5">
              <button className="w-full flex items-center justify-center gap-3 py-4 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] rounded-lg font-medium tracking-widest transition-all border border-[#fbbf24]">
                <Scroll className="w-5 h-5" />
                Request Private Access
              </button>
              <div className="bg-gradient-to-b from-[#1e293b] to-[#334155] rounded-lg p-5 border border-[#475569]">
                <h4 className="font-serif text-[#fbbf24] mb-3 tracking-widest">Lecture Details</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#94a3b8]">Prestige Level:</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      video.difficulty === 'Introductory' ? 'bg-[#fbbf24]/20 text-[#fbbf24] border border-[#fbbf24]' :
                      video.difficulty === 'Advanced' ? 'bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]' :
                      'bg-[#d97706]/20 text-[#d97706] border border-[#d97706]'
                    }`}>
                      {video.difficulty}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#94a3b8]">Discipline:</span>
                    <span className="font-medium capitalize text-[#e2e8f0]">{video.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#94a3b8]">Scholars:</span>
                    <span className="text-[#e2e8f0]">{video.students.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Video Card Components
  const VideoCardGrid = ({ video }) => (
    <div
      className="bg-gradient-to-b from-[#0f172a] to-[#1e293b] rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-[#334155] relative overflow-hidden"
      onClick={() => setSelectedVideo(video)}
    >
      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-50"></div>
      
      <div className="relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-90 text-white px-2 py-1 rounded text-xs font-light">
          {formatDuration(video.duration)}
        </div>
        <div className="absolute top-2 left-2 flex gap-1">
          {video.new && (
            <div className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] px-2 py-1 rounded-full text-xs font-medium">
              New
            </div>
          )}
          {video.completed && (
            <div className="bg-[#fbbf24] text-[#0f172a] px-2 py-1 rounded-full text-xs flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Mastered
            </div>
          )}
        </div>
      </div>
      <div className="p-5">
        <h4 className="font-serif text-[#e2e8f0] text-sm leading-tight mb-2 line-clamp-2 tracking-wide">
          {video.title}
        </h4>
        <p className="text-xs text-[#94a3b8] mb-3 italic line-clamp-1">
          {video.institution}
        </p>
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-xs px-3 py-1 rounded-full border font-medium tracking-wide ${
            video.difficulty === 'Introductory' ? 'bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]' :
            video.difficulty === 'Advanced' ? 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]' :
            'bg-[#d97706]/10 text-[#d97706] border-[#d97706]'
          }`}>
            {video.difficulty}
          </span>
          <span className="text-xs text-[#94a3b8] flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDuration(video.duration)}
          </span>
        </div>
        <div className="flex items-center justify-between text-xs text-[#94a3b8] mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-[#fbbf24]" />
            {video.rating.toFixed(1)}
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {video.students.toLocaleString()}
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSelectedVideo(video);
          }}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium tracking-widest transition-all bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] border border-[#fbbf24]"
        >
          <Play className="w-4 h-4" />
          Begin Lecture
        </button>
      </div>
    </div>
  );

  const VideoCardList = ({ video }) => (
    <div
      className="flex items-center gap-6 p-6 rounded-xl bg-gradient-to-r from-[#0f172a] to-[#1e293b] shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border border-[#334155]"
      onClick={() => setSelectedVideo(video)}
    >
      <div className="relative flex-shrink-0">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-40 h-24 object-cover rounded-lg border border-[#475569]"
        />
        <div className="absolute bottom-1 right-1 bg-black bg-opacity-90 text-white px-1.5 py-0.5 rounded text-xs">
          {formatDuration(video.duration)}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-serif text-[#e2e8f0] text-sm mb-1 line-clamp-2 tracking-wide">
          {video.title}
        </h4>
        <p className="text-xs text-[#94a3b8] mb-3 italic line-clamp-1">
          {video.institution}
        </p>
        <div className="flex items-center gap-5 text-xs text-[#94a3b8]">
          <div className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {formatViewCount(video.viewCount)} views
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDuration(video.duration)}
          </div>
          <span className={`px-3 py-1 rounded-full border text-xs font-medium ${
            video.difficulty === 'Introductory' ? 'bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]' :
            video.difficulty === 'Advanced' ? 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]' :
            'bg-[#d97706]/10 text-[#d97706] border-[#d97706]'
          }`}>
            {video.difficulty}
          </span>
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setSelectedVideo(video);
        }}
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] rounded-lg text-sm font-medium tracking-widest transition-all border border-[#fbbf24] min-w-[140px] justify-center"
      >
        <Play className="w-4 h-4" />
        View
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155] text-[#e2e8f0] font-light p-4">
      {/* Private Archive Header */}
      <header className="max-w-7xl mx-auto flex items-center justify-between gap-8 mb-10">
        <div className="flex items-center gap-5">
          <div className="text-3xl font-serif bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] bg-clip-text text-transparent tracking-widest">
            ELITE VIDEO ARCHIVE
          </div>
          <div className="hidden md:block text-sm text-[#94a3b8] italic">
            Curated Lectures from the World's Leading Institutions
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="px-4 py-2 text-[#94a3b8] hover:text-[#fbbf24] hover:bg-[#1e293b] rounded-lg transition-all font-medium tracking-wide border border-[#334155]"
          >
            Return to Lounge
          </Link>
          <div className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] font-medium px-5 py-3 rounded-lg flex items-center gap-3 border border-[#fbbf24]">
            <Pocket className="w-5 h-5" />
            <span className="font-serif">MEMBER</span>
            <div className="w-2 h-2 bg-[#fbbf24] rounded-full animate-pulse"></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto space-y-12">
        {/* Exclusive Banner */}
        <section className="bg-gradient-to-r from-[#1e293b] to-[#0f172a] rounded-2xl p-10 shadow-2xl border border-[#fbbf24] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-50"></div>
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h1 className="text-[#e2e8f0] text-5xl lg:text-6xl font-serif leading-tight mb-5 tracking-widest">
                THE ELITE VIDEO ARCHIVE
              </h1>
              <p className="text-[#94a3b8] text-lg max-w-3xl italic font-light leading-relaxed">
                Access the world's most prestigious lectures from Oxford, Harvard, MIT, and other leading institutions. 
                Curated exclusively for members of the Elite Academy.
              </p>
            </div>
            <div className="flex items-center gap-6 bg-gradient-to-b from-[#1e293b] to-[#334155] rounded-xl p-6 border border-[#475569]">
              <div className="text-center">
                <div className="text-3xl font-serif text-[#fbbf24]">500+</div>
                <div className="text-xs text-[#94a3b8] italic">Lectures</div>
              </div>
              <div className="w-px h-12 bg-[#475569]"></div>
              <div className="text-center">
                <div className="text-3xl font-serif text-[#fbbf24]">50+</div>
                <div className="text-xs text-[#94a3b8] italic">Institutions</div>
              </div>
              <div className="w-px h-12 bg-[#475569]"></div>
              <div className="text-center">
                <div className="text-3xl font-serif text-[#fbbf24]">Elite</div>
                <div className="text-xs text-[#94a3b8] italic">Only</div>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-xl p-6 shadow-2xl border border-[#334155]">
          <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-[#94a3b8] absolute left-4 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search the world's finest lectures..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-[#0f172a] border border-[#475569] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0] placeholder-[#64748b]"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] font-medium rounded-lg transition-all tracking-widest border border-[#fbbf24]"
            >
              Search Archive
            </button>
            <div className="flex items-center gap-2 bg-[#0f172a] rounded-lg p-1 border border-[#475569]">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-3 rounded-md transition-all ${viewMode === "grid" ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a]" : "text-[#94a3b8] hover:text-[#e2e8f0]"}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={`p-3 rounded-md transition-all ${viewMode === "list" ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a]" : "text-[#94a3b8] hover:text-[#e2e8f0]"}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#0f172a] border border-[#475569] rounded-lg px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0]"
            >
              <option value="relevance">Most Relevant</option>
              <option value="popular">Most Viewed</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Recently Added</option>
              <option value="duration">Duration</option>
            </select>
          </form>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-5 py-2 rounded-lg text-sm font-medium tracking-widest transition-all ${
                selectedCategory === "all"
                  ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a]"
                  : "bg-[#0f172a] border border-[#475569] text-[#94a3b8] hover:text-[#e2e8f0]"
              }`}
            >
              All Disciplines
            </button>
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2 rounded-lg text-sm font-medium tracking-widest transition-all flex items-center gap-2 ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a]"
                    : "bg-[#0f172a] border border-[#475569] text-[#94a3b8] hover:text-[#e2e8f0]"
                }`}
              >
                <span>{category.icon}</span>
                {category.title}
              </button>
            ))}
          </div>

          {/* Prestige Filters */}
          <div className="flex flex-wrap gap-3">
            <span className="text-sm text-[#94a3b8] font-medium flex items-center gap-2">
              <Filter className="w-4 h-4" />
              Prestige Level:
            </span>
            {PRESTIGE_LEVELS.map(level => (
              <button
                key={level.id}
                onClick={() => setDifficultyFilter(level.id)}
                className={`px-5 py-2 rounded-lg text-sm font-medium tracking-widest transition-all capitalize ${
                  difficultyFilter === level.id
                    ? level.id === 'introductory' ? 'bg-[#fbbf24]/20 text-[#fbbf24] border border-[#fbbf24]' :
                      level.id === 'advanced' ? 'bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]' :
                      'bg-[#d97706]/20 text-[#d97706] border border-[#d97706]'
                    : "bg-[#0f172a] border border-[#475569] text-[#94a3b8] hover:text-[#e2e8f0]"
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>
        </section>

        {/* Results */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-serif text-[#fbbf24] tracking-widest">
            {sortedVideos.length} {sortedVideos.length === 1 ? 'Lecture' : 'Lectures'} Available
          </h2>
          <div className="text-sm text-[#94a3b8] italic">
            {loading ? 'Retrieving from the archive...' : `Displaying ${sortedVideos.length} results`}
          </div>
        </div>

        {/* Video Grid/List */}
        <section>
          {sortedVideos.length === 0 && !loading ? (
            <div className="text-center py-16 bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-xl shadow-2xl border border-[#334155]">
              <div className="text-6xl mb-4">Search Icon</div>
              <h3 className="text-2xl font-serif text-[#fbbf24] mb-3 tracking-widest">No lectures found</h3>
              <p className="text-[#94a3b8] max-w-md mx-auto italic">
                Please refine your search parameters or adjust prestige filters to discover available content.
              </p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedVideos.map(video => (
                <VideoCardGrid key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {sortedVideos.map(video => (
                <VideoCardList key={video.id} video={video} />
              ))}
            </div>
          )}

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-4 border-[#fbbf24] border-t-transparent"></div>
              <p className="text-[#94a3b8] mt-3 italic">Accessing the archive...</p>
            </div>
          )}

          {!loading && nextPageToken && (
            <div ref={observerRef} className="h-10"></div>
          )}
        </section>
      </main>

      {/* Video Player Modal */}
      {selectedVideo && <VideoPlayer video={selectedVideo} />}
    </div>
  );
};

export default EliteVideoArchive;
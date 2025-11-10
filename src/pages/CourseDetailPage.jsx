import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from 'react-router-dom';
import {
  Scroll, Gem, Crown, Lock, ChevronLeft,
  Share2, Bookmark, Loader, AlertCircle, ArrowRight, Star,
  BarChart3, Target, Award, Heart, MessageCircle, Download,
  ChevronRight, Eye, Code, FileText, Link as LinkIcon,
  Volume2, Zap, HelpCircle, ThumbsUp, Flag, Menu, X, Video,
  Pocket, Globe, Briefcase, Feather, Wine
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

// Elite Content Sanctum Components
const ManuscriptBlock = ({ block }) => (
  <div className="prose prose-lg max-w-none">
    {block.format === 'markdown' ? (
      <div
        className="prose prose-lg max-w-none prose-headings:text-[#fbbf24] prose-headings:font-serif prose-p:text-[#94a3b8] prose-li:text-[#94a3b8] prose-strong:text-[#f59e0b] prose-a:text-[#fbbf24] hover:prose-a:text-[#f59e0b] prose-code:bg-[#1e293b] prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm prose-pre:bg-[#0f172a] prose-pre:text-[#e2e8f0] prose-pre:border prose-pre:border-[#334155] prose-pre:p-6"
        dangerouslySetInnerHTML={{ __html: block.content }}
      />
    ) : (
      <div className="whitespace-pre-wrap text-[#94a3b8] leading-relaxed font-serif italic">
        {block.content}
      </div>
    )}
  </div>
);

const PrivateViewingBlock = ({ block }) => {
  const [showControls, setShowControls] = useState(true);
  
  const getYouTubeId = (url) => {
    if (!url) return null;
    try {
      const urlObj = new URL(url);
      if (urlObj.hostname === 'youtu.be') {
        return urlObj.pathname.slice(1);
      }
      if (urlObj.hostname.includes('youtube.com')) {
        return urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop();
      }
      return null;
    } catch (error) {
      console.error('Invalid URL:', error);
      return null;
    }
  };

  const isYouTubeUrl = (url) => {
    return url && (url.includes('youtube.com') || url.includes('youtu.be'));
  };

  const youTubeId = getYouTubeId(block.url);
  const isYouTube = isYouTubeUrl(block.url);

  const getYouTubeEmbedUrl = () => {
    if (!youTubeId) return null;
    const params = new URLSearchParams({
      rel: '0',
      modestbranding: '1',
      showinfo: '0',
      iv_load_policy: '3',
      enablejsapi: '1',
      color: 'white',
      theme: 'dark'
    });
    if (!showControls) {
      params.set('controls', '0');
    }
    return `https://www.youtube.com/embed/${youTubeId}?${params.toString()}`;
  };

  const embedUrl = getYouTubeEmbedUrl();

  return (
    <div className="space-y-6">
      {block.title && (
        <h3 className="text-2xl font-serif text-[#fbbf24] border-l-4 border-[#fbbf24] pl-4 tracking-widest">
          {block.title}
        </h3>
      )}
      {block.description && (
        <p className="text-[#94a3b8] leading-relaxed italic font-serif">{block.description}</p>
      )}
      {block.url ? (
        <div className="relative aspect-video bg-[#0f172a] rounded-xl overflow-hidden shadow-2xl group border border-[#334155]">
          {isYouTube && embedUrl ? (
            <>
              <iframe
                src={embedUrl}
                title={block.title || "Private Viewing"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
                frameBorder="0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </>
          ) : isYouTube ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1e293b] to-[#0f172a] text-[#e2e8f0] p-8">
              <Globe className="w-20 h-20 mb-6 text-[#fbbf24]" />
              <p className="text-xl font-serif mb-3 text-center">Private Viewing</p>
              <p className="text-sm text-[#94a3b8] text-center mb-6 max-w-md italic">
                This content is restricted to program members only.
              </p>
              <a
                href={block.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-8 py-4 rounded-lg font-medium tracking-widest transition-all border border-[#fbbf24] flex items-center gap-3"
              >
                <Eye className="w-5 h-5" />
                Access Original
              </a>
            </div>
          ) : (
            <video
              src={block.url}
              controls
              className="w-full h-full"
              poster={block.thumbnail}
            >
              Your browser does not support the video tag.
              <source src={block.url} type="video/mp4" />
              <source src={block.url} type="video/webm" />
              <source src={block.url} type="video/ogg" />
            </video>
          )}
          {block.duration && !isYouTube && (
            <div className="absolute bottom-6 right-6 bg-[#0f172a]/80 text-[#e2e8f0] px-3 py-1.5 rounded-lg text-sm font-mono border border-[#334155]">
              {Math.floor(block.duration / 60)}:{(block.duration % 60).toString().padStart(2, '0')}
            </div>
          )}
        </div>
      ) : (
        <div className="aspect-video bg-gradient-to-br from-[#1e293b] to-[#0f172a] rounded-xl flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-[#334155]">
          <Video className="w-20 h-20 text-[#64748b] mb-6" />
          <p className="text-[#94a3b8] text-lg font-serif italic">Private Viewing</p>
          <p className="text-[#64748b] mt-3">No access granted</p>
        </div>
      )}
      {isYouTube && youTubeId && (
        <div className="flex flex-wrap items-center justify-between gap-4 p-6 bg-[#1e293b] rounded-xl border border-[#334155]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-3 text-sm text-[#94a3b8] font-serif">
              <Globe className="w-5 h-5 text-[#fbbf24]" />
              Private Viewing • By Invitation Only
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`https://youtube.com/watch?v=${youTubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#0f172a] hover:bg-[#1e293b] border border-[#334155] px-5 py-3 rounded-lg transition-all text-sm font-medium text-[#e2e8f0]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"/>
              </svg>
              Original Source
            </a>
            <button
              onClick={() => {
                const embedCode = `<iframe width="560" height="315" src="https://www.youtube.com/embed/${youTubeId}" frameborder="0" allowfullscreen></iframe>`;
                navigator.clipboard.writeText(embedCode);
                alert('Private embed code secured.');
              }}
              className="flex items-center gap-3 bg-[#0f172a] hover:bg-[#1e293b] border border-[#334155] px-5 py-3 rounded-lg transition-all text-sm font-medium text-[#e2e8f0]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Secure Embed
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const ArtifactBlock = ({ block }) => (
  <figure className="space-y-4">
    {block.url ? (
      <>
        <div className="rounded-xl overflow-hidden shadow-2xl border-2 border-[#334155] bg-gradient-to-br from-[#1e293b] to-[#0f172a]">
          <img
            src={block.url}
            alt={block.alt_text}
            className="w-full h-auto object-contain max-h-96"
          />
        </div>
        {(block.caption || block.alt_text) && (
          <figcaption className="text-sm text-[#94a3b8] text-center italic border-t border-[#334155] pt-4 font-serif">
            {block.caption || block.alt_text}
          </figcaption>
        )}
      </>
    ) : (
      <div className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] rounded-xl p-12 text-center border-2 border-dashed border-[#334155]">
        <FileText className="w-16 h-16 text-[#64748b] mx-auto mb-4" />
        <p className="text-[#94a3b8] font-serif italic">Artifact Unavailable</p>
      </div>
    )}
  </figure>
);

const ConclaveBlock = ({ block }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showRevelation, setShowRevelation] = useState(false);
  
  return (
    <div className="bg-gradient-to-br from-[#fbbf24]/10 to-[#f59e0b]/10 border-2 border-[#fbbf24] rounded-xl p-8 space-y-6 shadow-xl">
      <div className="flex items-center gap-3 text-[#fbbf24] mb-3">
        <Crown className="w-6 h-6" />
        <span className="font-serif text-lg tracking-widest">CONCLAVE</span>
      </div>
      <h4 className="font-serif text-2xl text-[#e2e8f0] leading-relaxed tracking-wide">
        {block.question}
      </h4>
      {block.options && block.options.length > 0 && (
        <div className="space-y-4">
          {block.options.map((option, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedAnswer(idx)}
              className={`flex items-center space-x-4 p-5 rounded-lg border-2 cursor-pointer transition-all backdrop-blur-sm ${
                selectedAnswer === idx
                  ? 'bg-[#fbbf24]/20 border-[#fbbf24] shadow-lg'
                  : 'bg-[#1e293b]/50 border-[#334155] hover:border-[#fbbf24]/50'
              }`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                selectedAnswer === idx ? 'border-[#fbbf24] bg-[#fbbf24]' : 'border-[#64748b]'
              }`}>
                {selectedAnswer === idx && (
                  <div className="w-3 h-3 rounded-full bg-[#0f172a]"></div>
                )}
              </div>
              <label className="flex-1 cursor-pointer text-[#e2e8f0] font-serif tracking-wide">
                {option}
              </label>
            </div>
          ))}
        </div>
      )}
      {selectedAnswer !== null && (
        <button
          onClick={() => setShowRevelation(!showRevelation)}
          className="text-[#fbbf24] hover:text-[#f59e0b] font-serif text-lg flex items-center gap-2 transition-colors tracking-widest"
        >
          {showRevelation ? 'Conceal' : 'Reveal'} Revelation
          <ChevronRight className={`w-5 h-5 transition-transform ${showRevelation ? 'rotate-90' : ''}`} />
        </button>
      )}
      {showRevelation && block.explanation && (
        <div className="bg-[#1e293b]/80 rounded-lg p-6 border border-[#fbbf24]">
          <p className="text-[#e2e8f0] leading-relaxed font-serif italic">{block.explanation}</p>
        </div>
      )}
      {selectedAnswer !== null && (
        <div className="flex items-center justify-between pt-6 border-t border-[#334155]">
          <button className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-8 py-3 rounded-lg font-serif tracking-widest transition-all border border-[#fbbf24]">
            Submit to Conclave
          </button>
          <div className="flex items-center gap-6 text-sm text-[#94a3b8]">
            <button className="flex items-center gap-2 hover:text-[#fbbf24] font-serif">
              <ThumbsUp className="w-5 h-5" />
              Insightful
            </button>
            <button className="flex items-center gap-2 hover:text-[#fbbf24] font-serif">
              <Flag className="w-5 h-5" />
              Discretion
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CipherBlock = ({ block }) => {
  const [copied, setCopied] = useState(false);
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy cipher:', err);
    }
  };
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Code className="w-5 h-5 text-[#fbbf24]" />
          <span className="text-sm font-mono bg-[#fbbf24] text-[#0f172a] px-4 py-1.5 rounded-lg tracking-widest">
            {block.language || 'cipher'}
          </span>
        </div>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-3 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-5 py-2 rounded-lg text-sm font-serif tracking-widest transition-all border border-[#fbbf24]"
        >
          {copied ? 'Secured' : 'Secure Cipher'}
        </button>
      </div>
      <pre className="bg-[#0f172a] text-[#e2e8f0] p-8 rounded-xl overflow-x-auto text-sm leading-relaxed shadow-2xl border-2 border-[#334155] font-mono">
        <code>{block.code}</code>
      </pre>
      {block.test_cases && block.test_cases.length > 0 && (
        <details className="bg-[#1e293b] border-2 border-[#334155] rounded-lg">
          <summary className="cursor-pointer p-5 font-serif text-[#fbbf24] tracking-widest">
            Decryption Keys
          </summary>
          <div className="p-5 border-t-2 border-[#334155] space-y-3">
            {block.test_cases.map((testCase, idx) => (
              <div key={idx} className="text-sm font-mono bg-[#0f172a] p-4 rounded border border-[#334155]">
                {JSON.stringify(testCase)}
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  );
};

const PrivateAudioBlock = ({ block }) => (
  <div className="space-y-6">
    {block.title && (
      <h3 className="text-2xl font-serif text-[#fbbf24] flex items-center gap-3 tracking-widest">
        <Volume2 className="w-6 h-6" />
        {block.title}
      </h3>
    )}
    {block.url ? (
      <div className="bg-gradient-to-r from-[#1e293b] to-[#0f172a] rounded-xl p-8 border-2 border-[#334155] shadow-xl">
        <audio src={block.url} controls className="w-full" />
        {block.duration && (
          <div className="text-sm text-[#94a3b8] mt-4 text-center font-serif italic">
            Duration: {Math.floor(block.duration / 60)}:{(block.duration % 60).toString().padStart(2, '0')}
          </div>
        )}
      </div>
    ) : (
      <div className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] rounded-xl p-12 text-center border-2 border-dashed border-[#334155]">
        <Volume2 className="w-16 h-16 text-[#64748b] mx-auto mb-4" />
        <p className="text-[#94a3b8] font-serif italic">Private Audio</p>
      </div>
    )}
    {block.transcript && (
      <details className="bg-[#1e293b] border-2 border-[#334155] rounded-lg">
        <summary className="cursor-pointer p-5 font-serif text-[#fbbf24] tracking-widest hover:text-[#f59e0b]">
          Reveal Transcript
        </summary>
        <div className="p-5 border-t-2 border-[#334155] bg-[#0f172a] rounded-b-lg">
          <p className="text-[#e2e8f0] whitespace-pre-wrap leading-relaxed font-serif italic">{block.transcript}</p>
        </div>
      </details>
    )}
  </div>
);

const PrivateAssemblyBlock = ({ block }) => (
  <div className="bg-gradient-to-br from-[#f59e0b]/10 to-[#d97706]/10 border-2 border-[#f59e0b] rounded-xl p-8 space-y-6 shadow-xl">
    <div className="flex items-center gap-3 text-[#f59e0b]">
      <Zap className="w-6 h-6" />
      <span className="font-serif text-lg tracking-widest">PRIVATE ASSEMBLY</span>
    </div>
    <h4 className="font-serif text-2xl text-[#e2e8f0]">
      {block.activity_type?.replace('_', ' ').toUpperCase() || 'PRIVATE EXERCISE'}
    </h4>
    {block.instructions && (
      <p className="text-[#94a3b8] leading-relaxed font-serif italic">{block.instructions}</p>
    )}
    <div className="bg-[#1e293b]/80 rounded-lg p-8 border-2 border-[#f59e0b] text-center">
      <p className="text-[#e2e8f0] mb-6 font-serif tracking-wide">Assembly will commence here</p>
      <button className="bg-gradient-to-r from-[#f59e0b] to-[#d97706] hover:from-[#d97706] hover:to-[#b45309] text-[#0f172a] px-8 py-4 rounded-lg font-serif tracking-widest transition-all border border-[#f59e0b] inline-flex items-center gap-3">
        <Play className="w-5 h-5" />
        Convene Assembly
      </button>
    </div>
    {block.data && Object.keys(block.data).length > 0 && (
      <details className="mt-6">
        <summary className="cursor-pointer text-[#f59e0b] font-serif tracking-widest">
          Assembly Protocols
        </summary>
        <pre className="mt-3 p-4 bg-[#0f172a] rounded border-2 border-[#334155] text-sm overflow-x-auto font-mono text-[#e2e8f0]">
          {JSON.stringify(block.data, null, 2)}
        </pre>
      </details>
    )}
  </div>
);

const ConfidentialLinkBlock = ({ block }) => (
  <a
    href={block.url}
    target="_blank"
    rel="noopener noreferrer"
    className="block group"
  >
    <div className="bg-gradient-to-r from-[#d97706]/10 to-[#b45309]/10 border-2 border-dashed border-[#d97706] rounded-xl p-8 hover:border-[#d97706] hover:shadow-xl transition-all duration-300">
      <div className="flex items-start gap-5">
        <div className="flex-shrink-0 w-14 h-14 bg-[#d97706]/20 rounded-lg flex items-center justify-center group-hover:bg-[#d97706]/30 transition-colors border border-[#d97706]">
          <LinkIcon className="w-7 h-7 text-[#d97706]" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-serif text-xl text-[#e2e8f0] group-hover:text-[#d97706] transition-colors truncate tracking-widest">
            {block.title || block.url}
          </h4>
          {block.description && (
            <p className="text-[#94a3b8] mt-3 leading-relaxed line-clamp-2 font-serif italic">
              {block.description}
            </p>
          )}
          <div className="text-[#d97706] text-sm mt-4 flex items-center gap-2 font-serif tracking-widest">
            <span>Access Confidential Resource</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  </a>
);

const EliteProgramSanctum = () => {
  const { courseId, lessonSlug } = useParams();
  const navigate = useNavigate();
  const { user, api, isAuthenticated, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [program, setProgram] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [progress, setProgress] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('sanctum');
  const [preserved, setPreserved] = useState(false);
  const [enlightened, setEnlightened] = useState(false);

  const getAuthHeaders = () => {
    const token = localStorage.getItem("access_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const handleApiError = (error) => {
    console.error("API Error:", error);
    if (error.response?.status === 401) {
      logout();
      navigate("/login");
      return "Access denied. Your invitation has expired.";
    }
    return error.response?.data?.error || "The sanctum is temporarily sealed.";
  };

  const fetchProgramData = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const headers = getAuthHeaders();
      const programResponse = await api.get(`/api/programs/${courseId}/`, { headers });
      const programData = programResponse.data;

      try {
        const progressResponse = await api.get(`/api/progress/program/${courseId}/`, { headers });
        setProgress(progressResponse.data);
      } catch (progressError) {
        console.warn("Progress endpoint sealed:", progressError);
        setProgress({});
      }

      const formattedProgram = {
        id: programData.id,
        title: programData.title,
        description: programData.description || "A sanctuary of elite knowledge.",
        icon: programData.icon || "Gem",
        color: programData.color || "from-[#0f172a] to-[#1e293b]",
        total_scholars: programData.total_scholars || 0,
        sessions_count: programData.sessions_count || 0,
        access_level: programData.access_level || "by-invitation",
      };
      setProgram(formattedProgram);

      const sessionsResponse = await api.get(`/api/sessions/`, {
        headers,
        params: { program: courseId }
      });
      const sessionsData = Array.isArray(sessionsResponse.data) ? sessionsResponse.data : sessionsResponse.data.results || [];
      
      const formattedSessions = await Promise.all(
        sessionsData.map(async (session, index) => {
          let contentBlocks = {};
          try {
            const contentResponse = await api.get(`/api/sessions/${session.slug}/content/`, { headers });
            contentBlocks = contentResponse.data;
          } catch (contentError) {
            console.warn("Content vault sealed for session:", session.slug);
          }
          return {
            id: session.id,
            slug: session.slug,
            order: index + 1,
            title: session.title,
            subtitle: session.subtitle,
            description: session.description,
            duration: session.duration || 45,
            prestige: session.prestige || "doctoral",
            rating: session.rating || 0,
            scholars: session.scholars || 0,
            thumbnail: session.thumbnail || 'Scroll',
            color: session.color || 'bg-[#1e293b]',
            completed: session.completed || false,
            restricted: session.restricted || false,
            has_audio: session.has_audio || false,
            sealed: session.sealed || false,
            content_blocks: contentBlocks,
          };
        })
      );
      setSessions(formattedSessions);

      let targetSession = null;
      if (sessionSlug) {
        targetSession = formattedSessions.find(s => s.slug === sessionSlug);
      }
      if (!targetSession && formattedSessions.length > 0) {
        targetSession = formattedSessions.find(session => !session.sealed) || formattedSessions[0];
      }
      setCurrentSession(targetSession);
    } catch (err) {
      const errorMessage = handleApiError(err);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgramData();
  }, [czz, isAuthenticated]);

  useEffect(() => {
    if (sessionSlug && sessions.length > 0) {
      const found = sessions.find(s => s.slug === sessionSlug);
      if (found) {
        setCurrentSession(found);
      }
    }
  }, [sessionSlug, sessions]);

  const commenceSession = async (session) => {
    if (session.sealed) {
      alert("This session is sealed. Complete prior assemblies to gain access.");
      return;
    }
    try {
      if (!session.enrolled) {
        await api.post(`/api/sessions/${session.slug}/enroll/`, {}, {
          headers: getAuthHeaders()
        });
      }
      navigate(`/programs/${programId}/sessions/${session.slug}`);
      setSidebarOpen(false);
    } catch (err) {
      const errorMessage = handleApiError(err);
      alert(errorMessage);
    }
  };

  const sealSessionComplete = async () => {
    if (!currentSession) return;
    try {
      await api.post(`/api/sessions/${currentSession.slug}/complete/`, {}, {
        headers: getAuthHeaders()
      });
      setSessions(prev => prev.map(session =>
        session.id === currentSession.id
          ? { ...session, completed: true, sealed: false }
          : session
      ));
      setCurrentSession(prev => ({ ...prev, completed: true, sealed: false }));
      try {
        const progressResponse = await api.get(`/api/progress/program/${programId}/`, {
          headers: getAuthHeaders()
        });
        setProgress(progressResponse.data);
      } catch (progressError) {
        console.warn("Progress vault sealed");
      }
    } catch (err) {
      const errorMessage = handleApiError(err);
      alert(errorMessage);
    }
  };

  const navigateToNextSession = () => {
    if (!currentSession) return;
    const currentIndex = sessions.findIndex(s => s.id === currentSession.id);
    if (currentIndex < sessions.length - 1) {
      const nextSession = sessions[currentIndex + 1];
      if (!nextSession.sealed) {
        navigate(`/programs/${programId}/sessions/${nextSession.slug}`);
      } else {
        alert("Complete the current session to unseal the next.");
      }
    } else {
      alert("You have mastered all sessions in this program. Your legacy is secured.");
    فرص
  };

  const shareProgram = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: program.title,
          text: program.description,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert('Program invitation link secured to clipboard.');
    }
  };

  const renderContentBlock = (block) => {
    if (!block) return null;
    const components = {
      manuscript: ManuscriptBlock,
      viewing: PrivateViewingBlock,
      artifact: ArtifactBlock,
      conclave: ConclaveBlock,
      audio: PrivateAudioBlock,
      assembly: PrivateAssemblyBlock,
      cipher: CipherBlock,
      confidential: ConfidentialLinkBlock,
    };
    const Component = components[block.type] || (() => (
      <div className="bg-[#1e293b] border-2 border-[#334155] rounded-lg p-8 text-center">
        <p className="text-[#94a3b8] font-serif italic">
          Content type sealed: {block.type}
        </p>
      </div>
    ));
    return <Component block={block} />;
  };

  const getPrestigeColor = (prestige) => {
    switch (prestige) {
      case 'advanced': return 'text-[#fbbf24] bg-[#fbbf24]/20 border-[#fbbf24]';
      case 'doctoral': return 'text-[#f59e0b] bg-[#f59e0b]/20 border-[#f59e0b]';
      case 'by-invitation': return 'text-[#d97706] bg-[#d97706]/20 border-[#d97706]';
      default: return 'text-[#64748b] bg-[#64748b]/20 border-[#64748b]';
    }
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-[#fbbf24]';
    if (percentage >= 60) return 'bg-[#f59e0b]';
    if (percentage >= 40) return 'bg-[#d97706]';
    if (percentage >= 20) return 'bg-[#b45309]';
    return 'bg-[#64748b]';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155]">
        <div className="text-center">
          <div className="relative">
            <Loader className="w-20 h-20 animate-spin text-[#fbbf24] mx-auto mb-6" />
            <Gem className="w-10 h-10 text-[#0f172a] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="text-[#94a3b8] text-xl font-serif italic">Unsealing the sanctum...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155]">
        <div className="text-center max-w-lg bg-[#1e293b] rounded-2xl shadow-2xl p-12 border-2 border-[#334155]">
          <AlertCircle className="w-24 h-24 text-[#d97706] mx-auto mb-8" />
          <h3 className="text-3xl font-serif text-[#fbbf24] mb-6 tracking-widest">Access Denied</h3>
          <p className="text-[#94a3b8] mb-10 leading-relaxed font-serif italic text-lg">{error}</p>
          <div className="space-x-6">
            <button
              onClick={fetchProgramData}
              className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-8 py-4 rounded-xl font-serif tracking-widest transition-all border border-[#fbbf24]"
            >
              Request Entry
            </button>
            <button
              onClick={() => navigate("/programs")}
              className="bg-[#334155] hover:bg-[#475569] text-[#e2e8f0] px-8 py-4 rounded-xl font-serif tracking-widest transition-all border border-[#64748b]"
            >
              Return to Vault
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!program) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155] text-[#e2e8f0]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <header className="sticky top-0 bg-[#0f172a]/95 backdrop-blur-sm border-b-2 border-[#334155] shadow-xl z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 sm:px-8 py-5">
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate("/programs")}
              className="flex items-center gap-3 text-[#94a3b8] hover:text-[#fbbf24] transition-colors p-3 rounded-lg hover:bg-[#1e293b]"
            >
              <ChevronLeft className="w-6 h-6" />
              <span className="hidden sm:inline font-serif tracking-widest">Return to Vault</span>
            </button>
            <div className="h-8 w-px bg-[#334155] hidden sm:block"></div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] rounded-lg flex items-center justify-center text-2xl border-2 border-[#fbbf24] shadow-xl">
                <span>{program.icon}</span>
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-serif text-[#e2e8f0] tracking-widest line-clamp-1">
                  {program.title}
                </h1>
                <p className="text-sm text-[#94a3b8] hidden sm:block font-serif italic">
                  {sessions.length} sessions • {program.total_scholars} scholars
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-3 text-[#94a3b8] hover:text-[#fbbf24] rounded-lg hover:bg-[#1e293b]"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            {progress.progress_percentage > 0 && (
              <div className="sm:hidden flex items-center gap-3 text-sm text-[#94a3b8] bg-[#1e293b] px-4 py-2 rounded-full font-serif">
                <BarChart3 className="w-5 h-5" />
                <span>{Math.round(progress.progress_percentage)}%</span>
              </div>
            )}
            <button
              onClick={() => setEnlightened(!enlightened)}
              className={`p-3 rounded-lg transition-all ${enlightened ? 'text-[#d97706] bg-[#d97706]/20' : 'text-[#94a3b8] hover:text-[#fbbf24] hover:bg-[#1e293b]'}`}
            >
              <Heart className={`w-6 h-6 ${enlightened ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={shareProgram}
              className="p-3 text-[#94a3b8] hover:text-[#fbbf24] rounded-lg hover:bg-[#1e293b] transition-all"
            >
              <Share2 className="w-6 h-6" />
            </button>
            <button
              onClick={() => setPreserved(!preserved)}
              className={`p-3 rounded-lg transition-all ${preserved ? 'text-[#f59e0b] bg-[#f59e0b]/20' : 'text-[#94a3b8] hover:text-[#fbbf24] hover:bg-[#1e293b]'}`}
            >
              <Bookmark className={`w-6 h-6 ${preserved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-8 p-6 sm:p-8">
        <aside className={`lg:col-span-1 space-y-8 lg:block fixed lg:static inset-y-0 left-0 z-50 w-96 lg:w-auto bg-[#0f172a] lg:bg-transparent transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="h-full lg:h-auto overflow-y-auto lg:overflow-visible pb-24 lg:pb-0">
            <div className="bg-[#1e293b] rounded-2xl shadow-2xl p-8 border-2 border-[#334155] mb-8">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-2xl border-2 border-[#fbbf24]">
                  <span>{program.icon}</span>
                </div>
                <h3 className="font-serif text-[#e2e8f0] text-2xl tracking-widest">{program.title}</h3>
                <p className="text-[#94a3b8] text-sm mt-2 font-serif italic">{program.description}</p>
              </div>
              <div className="grid grid-cols-3 gap-5 text-center mb-8">
                <div>
                  <div className="flex items-center justify-center gap-2 text-[#94a3b8] mb-2">
                    <Scroll className="w-5 h-5" />
                  </div>
                  <div className="font-serif text-[#e2e8f0] text-xl">{sessions.length}</div>
                  <div className="text-xs text-[#64748b] font-serif">Sessions</div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-2 text-[#94a3b8] mb-2">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="font-serif text-[#e2e8f0] text-xl">
                    {sessions.reduce((total, session) => total + (session.duration || 0), 0)}
                  </div>
                  <div className="text-xs text-[#64748b] font-serif">Minutes</div>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-2 text-[#94a3b8] mb-2">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="font-serif text-[#e2e8f0] text-xl">{program.total_scholars}</div>
                  <div className="text-xs text-[#64748b] font-serif">Scholars</div>
                </div>
              </div>
              {progress.progress_percentage > 0 && (
                <div className="space-y-4">
                  <div className="flex justify-between text-sm text-[#94a3b8] font-serif">
                    <span>Your Legacy</span>
                    <span className="text-[#fbbf24]">{Math.round(progress.progress_percentage)}% Preserved</span>
                  </div>
                  <div className="w-full bg-[#334155] rounded-full h-4 overflow-hidden">
                    <div
                      className={`h-4 rounded-full transition-all duration-700 ${getProgressColor(progress.progress_percentage)}`}
                      style={{ width: `${progress.progress_percentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-[#64748b] font-serif">
                    <span>{progress.completed_sessions || 0} sealed</span>
                    <span>{progress.total_sessions || sessions.length} total</span>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-[#1e293b] rounded-2xl shadow-2xl border-2 border-[#334155]">
              <div className="p-8 border-b-2 border-[#334155]">
                <h3 className="font-serif text-[#fbbf24] text-xl tracking-widest">Program Sanctum</h3>
                <p className="text-[#94a3b8] text-sm mt-2 font-serif italic">
                  {progress.completed_sessions || 0} of {sessions.length} sessions preserved
                </p>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {sessions.map((session) => (
                  <div
                    key={session.id}
                    onClick={() => commenceSession(session)}
                    className={`flex items-center justify-between p-5 border-b border-[#334155] last:border-b-0 transition-all cursor-pointer group relative overflow-hidden ${
                      currentSession?.id === session.id
                        ? "bg-gradient-to-r from-[#fbbf24]/10 to-[#f59e0b]/10 border-l-4 border-l-[#fbbf24]"
                        : "hover:bg-[#1e293b]/50"
                    } ${session.sealed ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#fbbf24]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-start gap-4 flex-1 min-w-0 relative z-10">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-sm font-serif transition-all border-2 ${
                        currentSession?.id === session.id
                          ? "bg-[#fbbf24] text-[#0f172a] shadow-xl transform scale-110 border-[#fbbf24]"
                          : session.completed
                            ? "bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]"
                            : "bg-[#334155] text-[#94a3b8] border-[#64748b]"
                      }`}>
                        {session.completed ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          session.order
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-serif text-[#e2e8f0] text-sm leading-tight truncate tracking-wide">
                          {session.title}
                        </div>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-[#64748b] bg-[#334155] px-3 py-1 rounded-full font-mono">
                            {session.duration} min
                          </span>
                          {session.prestige && (
                            <span className={`text-xs px-3 py-1 rounded-full border font-serif ${getPrestigeColor(session.prestige)}`}>
                              {session.prestige}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex-shrink-0 ml-3 relative z-10">
                      {session.completed ? (
                        <CheckCircle className="w-6 h-6 text-[#fbbf24]" />
                      ) : session.sealed ? (
                        <Lock className="w-5 h-5 text-[#64748b]" />
                      ) : (
                        <Play className="w-5 h-5 text-[#fbbf24] opacity-0 group-hover:opacity-100 transition-all transform group-hover:scale-125" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-5 border-t-2 border-[#334155] bg-[#0f172a] rounded-b-2xl">
                <button className="w-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] font-serif py-4 rounded-lg transition-all hover:shadow-xl flex items-center justify-center gap-3 tracking-widest border border-[#fbbf24]">
                  <Download className="w-5 h-5" />
                  Secure All Artifacts
                </button>
              </div>
            </div>
          </div>
        </aside>

        <main className="lg:col-span-3">
          {currentSession ? (
            <div className="bg-[#1e293b] rounded-2xl shadow-2xl border-2 border-[#334155] overflow-hidden">
              <div className="p-8 sm:p-10 border-b-2 border-[#334155] bg-gradient-to-r from-[#1e293b] to-[#0f172a]">
                <div className="flex items-start justify-between mb-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h2 className="text-3xl sm:text-4xl font-serif text-[#fbbf24] tracking-widest">{currentSession.title}</h2>
                      {currentSession.new && (
                        <span className="bg-[#d97706]/20 text-[#d97706] text-xs px-4 py-2 rounded-full font-serif tracking-widest border border-[#d97706]">
                          NEW
                        </span>
                      )}
                    </div>
                    {currentSession.subtitle && (
                      <p className="text-xl sm:text-2xl text-[#94a3b8] mb-6 leading-relaxed font-serif italic">{currentSession.subtitle}</p>
                    )}
                    <div className="flex flex-wrap gap-5 text-sm text-[#94a3b8]">
                      <div className="flex items-center gap-3 bg-[#334155] px-4 py-2 rounded-full font-serif">
                        <Clock className="w-5 h-5" />
                        <span>{currentSession.duration} minutes</span>
                      </div>
                      <div className="flex items-center gap-3 bg-[#334155] px-4 py-2 rounded-full font-serif">
                        <Target className="w-5 h-5" />
                        <span className="capitalize">{currentSession.prestige}</span>
                      </div>
                      {currentSession.rating > 0 && (
                        <div className="flex items-center gap-3 bg-[#334155] px-4 py-2 rounded-full font-serif">
                          <Star className="w-5 h-5 text-[#fbbf24] fill-current" />
                          <span>{currentSession.rating}</span>
                        </div>
                      )}
                      {currentSession.restricted && (
                        <div className="flex items-center gap-3 bg-[#d97706]/20 text-[#d97706] px-4 py-2 rounded-full font-serif border border-[#d97706]">
                          <Lock className="w-5 h-5" />
                          <span>Restricted</span>
                        </div>
                      )}
                      {currentSession.has_audio && (
                        <div className="flex items-center gap-3 bg-[#f59e0b]/20 text-[#f59e0b] px-4 py-2 rounded-full font-serif border border-[#f59e0b]">
                          <Volume2 className="w-5 h-5" />
                          <span>Audio</span>
                        </div>
                      )}
                    </div>
                  </div>
                  {currentSession.completed && (
                    <div className="flex items-center gap-3 text-[#fbbf24] bg-[#fbbf24]/20 px-6 py-3 rounded-xl border-2 border-[#fbbf24]">
                      <Award className="w-6 h-6" />
                      <span className="font-serif tracking-widest">PRESERVED</span>
                    </div>
                  )}
                </div>
                {currentSession.description && (
                  <p className="text-[#e2e8f0] leading-relaxed text-lg bg-[#0f172a]/50 p-6 rounded-xl border-2 border-[#334155] font-serif italic">
                    {currentSession.description}
                  </p>
                )}
              </div>

              <div className="border-b-2 border-[#334155] bg-[#0f172a]">
                <div className="px-8 sm:px-10">
                  <div className="flex space-x-10">
                    {['sanctum', 'artifacts', 'conclave'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-5 px-2 font-serif text-lg tracking-widest border-b-2 transition-all capitalize ${
                          activeTab === tab
                            ? 'border-[#fbbf24] text-[#fbbf24]'
                            : 'border-transparent text-[#64748b] hover:text-[#94a3b8]'
                        }`}
                      >
                        {tab === 'sanctum' && 'Program Sanctum'}
                        {tab === 'artifacts' && 'Private Artifacts'}
                        {tab === 'conclave' && 'Elite Conclave'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8 sm:p-10">
                {activeTab === 'sanctum' && (
                  <>
                    {currentSession.sections && currentSession.sections.length > 0 ? (
                      <div className="space-y-16">
                        {currentSession.sections.map((section, sectionIndex) => (
                          <section
                            key={sectionIndex}
                            className="scroll-mt-24 bg-[#0f172a] rounded-xl border-2 border-[#334155] p-8 sm:p-10 shadow-xl"
                          >
                            <div className="flex items-start gap-6 mb-10">
                              <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] rounded-xl flex items-center justify-center text-xl font-serif text-[#0f172a] shadow-xl border-2 border-[#fbbf24]">
                                {sectionIndex + 1}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="text-3xl font-serif text-[#fbbf24] mb-3 tracking-widest">
                                  {section.title || `Assembly ${sectionIndex + 1}`}
                                </h3>
                                {section.description && (
                                  <p className="text-[#94a3b8] text-lg leading-relaxed font-serif italic">{section.description}</p>
                                )}
                              </div>
                            </div>
                            <div className="space-y-10 ml-0 sm:ml-6">
                              {section.blocks && section.blocks.length > 0 ? (
                                section.blocks.map((block, blockIndex) => (
                                  <div
                                    key={blockIndex}
                                    className="border-l-4 border-[#fbbf24] pl-8 sm:pl-10 pb-10 last:pb-0 relative"
                                  >
                                    <div className="absolute -left-2 top-0 w-4 h-4 bg-[#fbbf24] rounded-full border-4 border-[#0f172a] shadow-lg"></div>
                                    <div className="space-y-8">
                                      {renderContentBlock(block)}
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <div className="text-center py-16 text-[#64748b] bg-[#1e293b] rounded-xl border-2 border-dashed border-[#334155]">
                                  <Scroll className="w-20 h-20 mx-auto mb-6 opacity-50" />
                                  <p className="text-xl font-serif italic">Sanctum content sealed</p>
                                </div>
                              )}
                            </div>
                          </section>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-20 bg-gradient-to-br from-[#1e293b] to-[#0f172a] rounded-2xl border-2 border-[#334155]">
                        <Scroll className="w-24 h-24 text-[#fbbf24] mx-auto mb-8 opacity-30" />
                        <h3 className="text-3xl font-serif text-[#fbbf24] mb-5 tracking-widest">Sanctum Sealed</h3>
                        <p className="text-[#94a3b8] max-w-lg mx-auto text-lg leading-relaxed font-serif italic">
                          This session's sanctum has not yet been revealed. Return when access is granted.
                        </p>
                      </div>
                    )}
                    <div className="mt-16 pt-10 border-t-2 border-[#334155] flex flex-col sm:flex-row justify-between items-center gap-8">
                      <button
                        onClick={() => {
                          const currentIndex = sessions.findIndex(s => s.id === currentSession.id);
                          if (currentIndex > 0) {
                            navigate(`/programs/${programId}/sessions/${sessions[currentIndex - 1].slug}`);
                          }
                        }}
                        disabled={sessions.findIndex(s => s.id === currentSession.id) === 0}
                        className="flex items-center gap-4 px-8 py-4 text-[#94a3b8] hover:text-[#e2e8f0] disabled:opacity-50 disabled:cursor-not-allowed bg-[#334155] hover:bg-[#475569] rounded-xl transition-all font-serif tracking-widest min-w-[180px] justify-center"
                      >
                        <ChevronLeft className="w-6 h-6" />
                        Previous Session
                      </button>
                      <div className="flex items-center gap-5 order-2 sm:order-none">
                        {!currentSession.completed && (
                          <button
                            onClick={sealSessionComplete}
                            className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-10 py-4 rounded-xl font-serif tracking-widest transition-all hover:shadow-xl flex items-center gap-3 border border-[#fbbf24]"
                          >
                            <CheckCircle className="w-6 h-6" />
                            Seal Complete
                          </button>
                        )}
                        <button
                          onClick={navigateToNextSession}
                          className="bg-gradient-to-r from-[#f59e0b] to-[#d97706] hover:from-[#d97706] hover:to-[#b45309] text-[#0f172a] px-10 py-4 rounded-xl font-serif tracking-widest transition-all hover:shadow-xl flex items-center gap-3 border border-[#f59e0b]"
                        >
                          {sessions.findIndex(s => s.id === currentSession.id) < sessions.length - 1
                            ? "Next Session"
                            : "Preserve Legacy"}
                          <ArrowRight className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                  </>

                )};
                {activeTab === 'artifacts' && (
                  <div className="text-center py-20">
                    <Download className="w-24 h-24 text-[#fbbf24] mx-auto mb-8 opacity-30" />
                    <h3 className="text-3xl font-serif text-[#fbbf24] mb-5 tracking-widest">Private Artifacts</h3>
                    <p className="text-[#94a3b8] max-w-lg mx-auto text-lg leading-relaxed font-serif italic">
                      Secure manuscripts, ciphers, and exclusive materials from this session.
                    </p>
                    <button className="mt-10 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-10 py-5 rounded-xl font-serif tracking-widest transition-all hover:shadow-xl inline-flex items-center gap-4 border border-[#fbbf24]">
                      <Download className="w-6 h-6" />
                      Secure All Artifacts
                    </button>
                  </div>
                )}
                {activeTab === 'conclave' && (
                  <div className="text-center py-20">
                    <MessageCircle className="w-24 h-24 text-[#fbbf24] mx-auto mb-8 opacity-30" />
                    <h3 className="text-3xl font-serif text-[#fbbf24] mb-5 tracking-widest">Elite Conclave</h3>
                    <p className="text-[#94a3b8] max-w-lg mx-auto text-lg leading-relaxed font-serif italic">
                      Convene with fellow scholars, exchange insights, and shape the discourse.
                    </p>
                    <button className="mt-10 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-10 py-5 rounded-xl font-serif tracking-widest transition-all hover:shadow-xl inline-flex items-center gap-4 border border-[#fbbf24]">
                      <MessageCircle className="w-6 h-6" />
                      Enter Conclave
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-[#1e293b] rounded-2xl shadow-2xl border-2 border-[#334155] p-16 text-center">
              <div className="max-w-3xl mx-auto">
                <Scroll className="w-32 h-32 text-[#fbbf24] mx-auto mb-10 opacity-30" />
                <h2 className="text-4xl font-serif text-[#e2e8f0] mb-6 tracking-widest">Welcome to {program.title}</h2>
                <p className="text-[#94a3b8] text-xl leading-relaxed mb-12 font-serif italic">
                  {program.description || "Select a session from the vault to commence your elite education."}
                </p>
                {sessions.length > 0 && (
                  <div className="space-y-6">
                    <button
                      onClick={() => commenceSession(sessions[0])}
                      className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] px-12 py-5 rounded-xl font-serif text-xl tracking-widest transition-all hover:shadow-xl inline-flex items-center gap-4 border border-[#fbbf24]"
                    >
                      <Play className="w-7 h-7" />
                      Commence First Session
                    </button>
                    <p className="text-[#64748b] text-sm font-serif">
                      {sessions.length} sessions • {program.total_scholars} scholars enrolled
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}};

export default EliteProgramSanctum;
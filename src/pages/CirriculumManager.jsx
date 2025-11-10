import React, { useState } from 'react';
import {
  Plus,
  Edit,
  Eye,
  Star,
  Save,
  Download,
  Upload,
  Copy,
  Settings,
  Clock,
  Users,
  Award,
  FileText,
  ChevronDown,
  ChevronRight,
  Move,
  Trash2,
  MoreHorizontal,
  Search,
  Filter,
  BookOpen,
  CheckCircle,
  X,
  Play,
  BarChart3,
  Calendar,
  Target,
  Gem,
  Pocket,
  Scroll,
  Feather,
  Wine,
  Globe,
  Briefcase,
  Crown,
  Lock
} from 'lucide-react';

// Exclusive Curriculum Data — By Invitation Only
const CURRICULUM_DATA = {
  programs: [
    {
      id: 1,
      title: "The Art of Diplomacy",
      description: "Master the subtle craft of influence, negotiation, and global affairs.",
      category: "Statecraft & Diplomacy",
      level: "Advanced",
      duration: 24,
      scholars: 847,
      rating: 4.9,
      status: "published",
      thumbnail: "Globe",
      color: "from-[#0f172a] to-[#1e293b]",
      modules: [
        {
          id: 1,
          title: "Foundations of Statecraft",
          description: "Historical precedents and philosophical underpinnings",
          duration: 6,
          lessons: 8,
          completed: true,
          lessons: [
            { id: 1, title: "Machiavelli & Realpolitik", duration: 45, type: "lecture", completed: true },
            { id: 2, title: "Treaty of Westphalia", duration: 60, type: "seminar", completed: true },
            { id: 3, title: "Balance of Power Theory", duration: 50, type: "text", completed: true },
            { id: 4, title: "Diplomatic Protocol", duration: 30, type: "interactive", completed: true }
          ]
        },
        {
          id: 2,
          title: "Modern Geopolitics",
          description: "Contemporary power structures and strategic analysis",
          duration: 8,
          lessons: 10,
          completed: false,
          lessons: [
            { id: 5, title: "Great Power Competition", duration: 55, type: "lecture", completed: true },
            { id: 6, title: "Economic Statecraft", duration: 70, type: "case-study", completed: true },
            { id: 7, title: "Crisis Negotiation", duration: 65, type: "simulation", completed: false },
            { id: 8, title: "Intelligence Brief", duration: 40, type: "text", completed: false }
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Private Wealth Mastery",
      description: "Strategies of legacy families, asset protection, and discreet finance.",
      category: "Legacy & Finance",
      level: "Doctoral",
      duration: 32,
      scholars: 412,
      rating: 5.0,
      status: "published",
      thumbnail: "Gem",
      color: "from-[#1e293b] to-[#334155]",
      modules: [
        {
          id: 1,
          title: "Dynastic Structures",
          description: "Legal frameworks and governance of enduring wealth",
          duration: 10,
          lessons: 6,
          completed: true,
          lessons: [
            { id: 1, title: "Family Constitution", duration: 75, type: "seminar", completed: true },
            { id: 2, title: "Offshore Vehicles", duration: 90, type: "lecture", completed: true }
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Classical Philology",
      description: "Advanced study of Latin, Greek, and the classical canon.",
      category: "Humanities",
      level: "Doctoral",
      duration: 40,
      scholars: 189,
      rating: 4.8,
      status: "by-invitation",
      thumbnail: "Feather",
      color: "from-[#334155] to-[#475569]",
      modules: []
    }
  ],
  disciplines: [
    { id: 1, name: "Statecraft & Diplomacy", programCount: 5, color: "bg-[#fbbf24]/20 text-[#fbbf24] border border-[#fbbf24]" },
    { id: 2, name: "Legacy & Finance", programCount: 3, color: "bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]" },
    { id: 3, name: "Humanities", programCount: 2, color: "bg-[#d97706]/20 text-[#d97706] border border-[#d97706]" },
    { id: 4, name: "Natural Philosophy", programCount: 0, color: "bg-[#94a3b8]/20 text-[#94a3b8] border border-[#94a3b8]" }
  ]
};

const EliteCurriculumVault = () => {
  const [curriculumData, setCurriculumData] = useState(CURRICULUM_DATA);
  const [activeTab, setActiveTab] = useState('programs');
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [expandedModules, setExpandedModules] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDiscipline, setFilterDiscipline] = useState('all');

  // Program management
  const createProgram = (programData) => {
    const newProgram = {
      id: Date.now(),
      ...programData,
      scholars: 0,
      rating: 0,
      status: "draft",
      modules: [],
      metadata: {
        created: new Date(),
        updated: new Date()
      }
    };
    setCurriculumData(prev => ({
      ...prev,
      programs: [...prev.programs, newProgram]
    }));
    setShowCreateModal(false);
    setSelectedProgram(newProgram);
  };

  const updateProgram = (programId, updates) => {
    setCurriculumData(prev => ({
      ...prev,
      programs: prev.programs.map(program =>
        program.id === programId
          ? { ...program, ...updates, metadata: { ...program.metadata, updated: new Date() } }
          : program
      )
    }));
  };

  const deleteProgram = (programId) => {
    if (window.confirm('Permanently remove this program from the vault?')) {
      setCurriculumData(prev => ({
        ...prev,
        programs: prev.programs.filter(program => program.id !== programId)
      }));
      if (selectedProgram?.id === programId) {
        setSelectedProgram(null);
      }
    }
  };

  // Module management
  const addModule = (programId, moduleData) => {
    const newModule = {
      id: Date.now(),
      ...moduleData,
      lessons: [],
      completed: false
    };
    updateProgram(programId, {
      modules: [...(curriculumData.programs.find(p => p.id === programId)?.modules || []), newModule]
    });
  };

  const updateModule = (programId, moduleId, updates) => {
    const program = curriculumData.programs.find(p => p.id === programId);
    if (!program) return;
    updateProgram(programId, {
      modules: program.modules.map(module =>
        module.id === moduleId ? { ...module, ...updates } : module
      )
    });
  };

  const deleteModule = (programId, moduleId) => {
    const program = curriculumData.programs.find(p => p.id === programId);
    if (!program) return;
    updateProgram(programId, {
      modules: program.modules.filter(module => module.id !== moduleId)
    });
  };

  // Lesson management
  const addLesson = (programId, moduleId, lessonData) => {
    const program = curriculumData.programs.find(p => p.id === programId);
    if (!program) return;
    const module = program.modules.find(m => m.id === moduleId);
    if (!module) return;
    const newLesson = {
      id: Date.now(),
      ...lessonData
    };
    updateModule(programId, moduleId, {
      lessons: [...module.lessons, newLesson]
    });
  };

  const toggleModule = (moduleId) => {
    setExpandedModules(prev =>
      prev.includes(moduleId)
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  // Filter programs
  const filteredPrograms = curriculumData.programs.filter(program => {
    const matchesSearch = program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      program.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDiscipline = filterDiscipline === 'all' || program.category === filterDiscipline;
    return matchesSearch && matchesDiscipline;
  });

  const ProgramCard = ({ program }) => (
    <div
      className="bg-gradient-to-b from-[#0f172a] to-[#1e293b] rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-[#334155] relative overflow-hidden"
      onClick={() => setSelectedProgram(program)}
    >
      {/* Gold trim */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#fbbf24] to-transparent opacity-50"></div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-start gap-4">
            <div className={`w-16 h-16 rounded-lg bg-gradient-to-b ${program.color} flex items-center justify-center text-2xl border-2 border-[#fbbf24] shadow-lg`}>
              <span>{program.thumbnail}</span>
            </div>
            <div>
              <h3 className="font-serif text-[#e2e8f0] text-lg tracking-wide">{program.title}</h3>
              <p className="text-sm text-[#94a3b8] italic mt-1 line-clamp-2">{program.description}</p>
              <div className="flex items-center gap-5 mt-4 text-xs text-[#94a3b8]">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  {program.duration} hrs
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3 h-3" />
                  {program.scholars} scholars
                </div>
                <div className="flex items-center gap-1.5">
                  <Scroll className="w-3 h-3" />
                  {program.modules.reduce((total, module) => total + module.lessons.length, 0)} sessions
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium tracking-wide border ${
              program.status === 'published'
                ? 'bg-[#fbbf24]/20 text-[#fbbf24] border-[#fbbf24]'
                : program.status === 'by-invitation'
                ? 'bg-[#f59e0b]/20 text-[#f59e0b] border-[#f59e0b]'
                : 'bg-[#64748b]/20 text-[#64748b] border-[#64748b]'
            }`}>
              {program.status === 'by-invitation' ? 'By Invitation' : program.status.charAt(0).toUpperCase() + program.status.slice(1)}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="p-2 text-[#94a3b8] hover:text-[#fbbf24] hover:bg-[#1e293b] rounded-lg transition-all"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="text-[#94a3b8] italic">{program.category}</span>
            <span className="text-[#94a3b8]">•</span>
            <span className="text-[#94a3b8] italic">{program.level}</span>
          </div>
          <div className="flex items-center gap-1 text-[#fbbf24]">
            <Star className="w-3 h-3 fill-current" />
            <span>{program.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const ModuleItem = ({ program, module }) => {
    const isExpanded = expandedModules.includes(module.id);
    const completedLessons = module.lessons.filter(l => l.completed).length;
    const progress = module.lessons.length > 0 ? (completedLessons / module.lessons.length) * 100 : 0;

    return (
      <div className="bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-lg border border-[#334155] overflow-hidden">
        <div
          className="flex items-center justify-between p-5 cursor-pointer hover:bg-[#1e293b]/50 transition-all"
          onClick={() => toggleModule(module.id)}
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#fbbf24]/20 rounded-lg flex items-center justify-center border border-[#fbbf24]">
              <Scroll className="w-5 h-5 text-[#fbbf24]" />
            </div>
            <div>
              <h4 className="font-serif text-[#e2e8f0] tracking-wide">{module.title}</h4>
              <p className="text-xs text-[#94a3b8] italic">{module.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-right">
              <div className="text-xs font-medium text-[#e2e8f0]">{module.lessons.length} sessions</div>
              <div className="text-xs text-[#94a3b8] italic">{module.duration} hrs</div>
            </div>
            <div className="flex items-center gap-3">
              {progress === 100 ? (
                <CheckCircle className="w-5 h-5 text-[#fbbf24]" />
              ) : (
                <div className="w-6 h-6 border-2 border-[#64748b] rounded-full"></div>
              )}
              <ChevronDown className={`w-4 h-4 text-[#94a3b8] transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            </div>
          </div>
        </div>

        {isExpanded && (
          <div className="border-t border-[#334155] p-5 bg-[#0f172a]/50">
            <div className="flex items-center justify-between mb-4">
              <h5 className="font-serif text-[#fbbf24] tracking-widest">Private Sessions</h5>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addLesson(program.id, module.id, {
                    title: "New Session",
                    duration: 45,
                    type: "lecture",
                    completed: false
                  });
                }}
                className="flex items-center gap-2 text-[#fbbf24] hover:text-[#f59e0b] text-sm font-medium tracking-wide"
              >
                <Plus className="w-4 h-4" />
                Add Session
              </button>
            </div>
            <div className="space-y-3">
              {module.lessons.map(lesson => (
                <div key={lesson.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-[#1e293b] to-[#0f172a] rounded-lg border border-[#334155]">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                      lesson.type === 'lecture' ? 'bg-[#fbbf24]/20 border-[#fbbf24] text-[#fbbf24]' :
                      lesson.type === 'seminar' ? 'bg-[#f59e0b]/20 border-[#f59e0b] text-[#f59e0b]' :
                      lesson.type === 'case-study' ? 'bg-[#d97706]/20 border-[#d97706] text-[#d97706]' :
                      'bg-[#64748b]/20 border-[#64748b] text-[#64748b]'
                    }`}>
                      {lesson.type === 'lecture' && <Play className="w-5 h-5" />}
                      {lesson.type === 'seminar' && <Users className="w-5 h-5" />}
                      {lesson.type === 'case-study' && <FileText className="w-5 h-5" />}
                      {lesson.type === 'simulation' && <Target className="w-5 h-5" />}
                      {lesson.type === 'interactive' && <Globe className="w-5 h-5" />}
                      {lesson.type === 'text' && <Scroll className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="font-serif text-sm text-[#e2e8f0] tracking-wide">{lesson.title}</div>
                      <div className="text-xs text-[#94a3b8] italic">{lesson.duration} min • {lesson.type}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {lesson.completed && (
                      <CheckCircle className="w-5 h-5 text-[#fbbf24]" />
                    )}
                    <button className="p-1.5 text-[#94a3b8] hover:text-[#fbbf24] hover:bg-[#1e293b] rounded transition-all">
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {module.lessons.length === 0 && (
                <div className="text-center py-6 text-[#64748b] italic">
                  <p className="text-sm">No sessions in this module</p>
                  <p className="text-xs">Add your first private session</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const ProgramDetailView = () => {
    if (!selectedProgram) return null;
    return (
      <div className="bg-gradient-to-b from-[#0f172a] to-[#1e293b] rounded-xl shadow-2xl border border-[#fbbf24] overflow-hidden">
        <div className="p-8 border-b border-[#334155]">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-6">
              <div className={`w-20 h-20 rounded-lg bg-gradient-to-b ${selectedProgram.color} flex items-center justify-center text-3xl border-2 border-[#fbbf24] shadow-xl`}>
                <span>{selectedProgram.thumbnail}</span>
              </div>
              <div>
                <h2 className="text-3xl font-serif text-[#e2e8f0] tracking-widest">{selectedProgram.title}</h2>
                <p className="text-[#94a3b8] mt-2 italic text-lg leading-relaxed">{selectedProgram.description}</p>
                <div className="flex items-center gap-6 mt-5 text-sm text-[#94a3b8]">
                  <span className="italic">{selectedProgram.category}</span>
                  <span>•</span>
                  <span className="italic">{selectedProgram.level}</span>
                  <span>•</span>
                  <span>{selectedProgram.duration} hrs</span>
                  <span>•</span>
                  <span>{selectedProgram.scholars} scholars</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-3 px-6 py-3 bg-[#1e293b] border border-[#fbbf24] text-[#fbbf24] rounded-lg hover:bg-[#fbbf24]/10 transition-all font-medium tracking-widest">
                <Eye className="w-5 h-5" />
                Preview
              </button>
              <button className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] rounded-lg transition-all font-medium tracking-widest border border-[#fbbf24]">
                <Edit className="w-5 h-5" />
                Edit Program
              </button>
            </div>
          </div>
        </div>
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-serif text-[#fbbf24] tracking-widest">Curriculum Modules</h3>
            <button
              onClick={() => {
                addModule(selectedProgram.id, {
                  title: "New Module",
                  description: "Module description",
                  duration: 4,
                  lessons: []
                });
              }}
              className="flex items-center gap-3 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] font-medium px-6 py-3 rounded-lg transition-all tracking-widest border border-[#fbbf24]"
            >
              <Plus className="w-5 h-5" />
              Add Module
            </button>
          </div>
          <div className="space-y-6">
            {selectedProgram.modules.map(module => (
              <ModuleItem key={module.id} program={selectedProgram} module={module} />
            ))}
            {selectedProgram.modules.length === 0 && (
              <div className="text-center py-16 border-2 border-dashed border-[#334155] rounded-xl">
                <Scroll className="w-14 h-14 text-[#64748b] mx-auto mb-5" />
                <h4 className="text-xl font-serif text-[#e2e8f0] mb-3 tracking-widest">No modules in this program</h4>
                <p className="text-[#94a3b8] mb-6 italic">Begin curating your curriculum</p>
                <button
                  onClick={() => {
                    addModule(selectedProgram.id, {
                      title: "Foundations",
                      description: "Introductory module",
                      duration: 3,
                      lessons: []
                    });
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] rounded-lg hover:from-[#f59e0b] hover:to-[#d97706] transition-all font-medium tracking-widest border border-[#fbbf24]"
                >
                  Create First Module
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const CreateProgramModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-2xl max-w-3xl w-full border border-[#fbbf24] shadow-2xl">
        <div className="flex items-center justify-between p-8 border-b border-[#334155]">
          <h2 className="text-2xl font-serif text-[#fbbf24] tracking-widest">Create New Program</h2>
          <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-[#1e293b] rounded-lg transition-all">
            <X className="w-6 h-6 text-[#94a3b8]" />
          </button>
        </div>
        <div className="p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#94a3b8] mb-2 tracking-widest">Program Title</label>
              <input
                type="text"
                className="w-full px-5 py-4 bg-[#0f172a] border border-[#475569] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0] placeholder-[#64748b]"
                placeholder="e.g., Advanced Statecraft"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#94a3b8] mb-2 tracking-widest">Description</label>
              <textarea
                rows={4}
                className="w-full px-5 py-4 bg-[#0f172a] border border-[#475569] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0] placeholder-[#64748b] italic"
                placeholder="Describe the intellectual legacy of this program..."
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-[#94a3b8] mb-2 tracking-widest">Discipline</label>
                <select className="w-full px-5 py-4 bg-[#0f172a] border border-[#475569] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0]">
                  <option value="">Select discipline</option>
                  {curriculumData.disciplines.map(discipline => (
                    <option key={discipline.id} value={discipline.name}>
                      {discipline.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#94a3b8] mb-2 tracking-widest">Prestige Level</label>
                <select className="w-full px-5 py-4 bg-[#0f172a] border border-[#475569] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0]">
                  <option value="advanced">Advanced</option>
                  <option value="doctoral">Doctoral</option>
                  <option value="by-invitation">By Invitation Only</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-4 p-8 border-t border-[#334155]">
          <button
            onClick={() => setShowCreateModal(false)}
            className="px-8 py-4 bg-[#1e293b] border border-[#64748b] text-[#94a3b8] rounded-lg hover:bg-[#334155] transition-all font-medium tracking-widest"
          >
            Cancel
          </button>
          <button
            onClick={() => createProgram({
              title: "New Program",
              description: "Program description",
              category: "Statecraft & Diplomacy",
              level: "advanced",
              duration: 20
            })}
            className="px-8 py-4 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] rounded-lg transition-all font-medium tracking-widest border border-[#fbbf24]"
          >
            Create Program
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#334155] text-[#e2e8f0] p-4">
      {/* Private Vault Header */}
      <header className="max-w-7xl mx-auto flex items-center justify-between gap-8 mb-10">
        <div className="flex items-center gap-6">
          <div className="text-3xl font-serif bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] bg-clip-text text-transparent tracking-widest">
            ELITE CURRICULUM VAULT
          </div>
          <div className="hidden md:block text-sm text-[#94a3b8] italic">
            By Invitation Only — Curated for the Global Elite
          </div>
        </div>
        <nav className="hidden md:flex gap-1 bg-[#1e293b]/80 backdrop-blur-sm rounded-xl p-1 border border-[#334155]">
          {['programs', 'disciplines', 'legacy', 'concierge'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg capitalize text-sm font-medium tracking-widest transition-all ${
                activeTab === tab
                  ? "bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a]"
                  : "text-[#94a3b8] hover:text-[#e2e8f0] hover:bg-[#334155]"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-3 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#f59e0b] hover:to-[#d97706] text-[#0f172a] font-medium px-6 py-3 rounded-lg transition-all tracking-widest border border-[#fbbf24]"
          >
            <Plus className="w-5 h-5" />
            New Program
          </button>
          <div className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] font-medium px-5 py-3 rounded-lg flex items-center gap-3 border border-[#fbbf24]">
            <Pocket className="w-5 h-5" />
            <span className="font-serif">CURATOR</span>
            <div className="w-2 h-2 bg-[#fbbf24] rounded-full animate-pulse"></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto space-y-12">
        {selectedProgram ? (
          <ProgramDetailView />
        ) : (
          <>
            {/* Search and Filters */}
            <div className="flex flex-col lg:flex-row gap-5 mb-10">
              <div className="flex-1 relative">
                <Search className="w-5 h-5 text-[#94a3b8] absolute left-5 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search the vault..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-14 pr-5 py-4 bg-[#0f172a] border border-[#475569] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0] placeholder-[#64748b]"
                />
              </div>
              <select
                value={filterDiscipline}
                onChange={(e) => setFilterDiscipline(e.target.value)}
                className="px-6 py-4 bg-[#0f172a] border border-[#475569] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0]"
              >
                <option value="all">All Disciplines</option>
                {curriculumData.disciplines.map(discipline => (
                  <option key={discipline.id} value={discipline.name}>
                    {discipline.name} ({discipline.programCount})
                  </option>
                ))}
              </select>
              <select className="px-6 py-4 bg-[#0f172a] border border-[#475569] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fbbf24] text-[#e2e8f0]">
                <option value="all">All Access Levels</option>
                <option value="published">Published</option>
                <option value="by-invitation">By Invitation</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            {/* Programs Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredPrograms.map(program => (
                <ProgramCard key={program.id} program={program} />
              ))}
              {filteredPrograms.length === 0 && (
                <div className="col-span-2 text-center py-20 bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-xl shadow-2xl border border-[#334155]">
                  <Scroll className="w-16 h-16 text-[#64748b] mx-auto mb-6" />
                  <h3 className="text-2xl font-serif text-[#fbbf24] mb-4 tracking-widest">No programs found</h3>
                  <p className="text-[#94a3b8] mb-8 italic max-w-md mx-auto">
                    {searchTerm || filterDiscipline !== 'all'
                      ? 'Refine your search within the vault'
                      : 'Begin curating your first elite program'
                    }
                  </p>
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="px-8 py-4 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#0f172a] rounded-lg hover:from-[#f59e0b] hover:to-[#d97706] transition-all font-medium tracking-widest border border-[#fbbf24]"
                  >
                    Create Your First Program
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* Create Program Modal */}
      {showCreateModal && <CreateProgramModal />}

      {/* Mobile Navigation */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 md:hidden">
        <nav className="flex gap-1 bg-[#1e293b]/90 backdrop-blur-sm rounded-2xl p-2 shadow-2xl border border-[#334155]">
          {['programs', 'disciplines', 'legacy'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl capitalize text-sm transition-all font-medium tracking-widest border ${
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

export default EliteCurriculumVault;

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Plus, 
  Trash2, 
  Eye, 
  Save, 
  Video, 
  Image, 
  FileText, 
  HelpCircle,
  CheckCircle,
  X,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Mic,
  Zap,
  Link,
  Code,
  AlertCircle,
  Loader,
  ChevronLeft,
  FolderOpen,
  Layers,
  Settings
} from 'lucide-react';
import { useAuth } from "../context/AuthContext";

// Content types that match your Django models
const CONTENT_TYPES = [
  { type: 'video', label: 'Video', icon: Video, description: 'Video content block', color: 'bg-blue-50' },
  { type: 'text', label: 'Text', icon: FileText, description: 'Text content block', color: 'bg-green-50' },
  { type: 'quiz', label: 'Quiz', icon: HelpCircle, description: 'Quiz content block', color: 'bg-purple-50' },
  { type: 'image', label: 'Image', icon: Image, description: 'Image content block', color: 'bg-yellow-50' },
  { type: 'audio', label: 'Audio', icon: Mic, description: 'Audio content block', color: 'bg-pink-50' },
  { type: 'interactive', label: 'Interactive', icon: Zap, description: 'Interactive content block', color: 'bg-orange-50' },
  { type: 'code', label: 'Code', icon: Code, description: 'Code content block', color: 'bg-indigo-50' },
  { type: 'link', label: 'Link', icon: Link, description: 'Link content block', color: 'bg-teal-50' }
];

const DIFFICULTY_LEVELS = [
  { value: 'beginner', label: 'Beginner', color: 'bg-green-100 text-green-800' },
  { value: 'intermediate', label: 'Intermediate', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'advanced', label: 'Advanced', color: 'bg-red-100 text-red-800' }
];

const CourseCreator = () => {
  const navigate = useNavigate();
  const { user, api, isAuthenticated } = useAuth();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [previewMode, setPreviewMode] = useState(false);

  // Complete course data structure
  const [courseData, setCourseData] = useState({
    // Category data
    category: {
      name: '',
      description: '',
      icon: '📚',
      color: 'from-blue-500 to-blue-600',
      text_color: 'text-white',
      unlocked: true
    },
    // Lessons data
    lessons: [
      {
        title: 'Introduction',
        subtitle: 'Get started with the course',
        description: 'This is the introductory lesson',
        difficulty: 'beginner',
        duration: 15,
        thumbnail: '📚',
        color: 'bg-blue-100',
        interactive: false,
        has_audio: false,
        locked: false,
        new: true,
        sections: [
          {
            title: 'Welcome',
            description: 'Introduction to the course',
            position: 0,
            content_blocks: [
              {
                type: 'text',
                position: 0,
                content: '# Welcome to the Course!\n\nThis is the beginning of your learning journey.',
                format: 'markdown'
              }
            ]
          }
        ]
      }
    ]
  });

  // Input handlers for course/category level
  const handleCategoryChange = (field, value) => {
    setCourseData(prev => ({
      ...prev,
      category: {
        ...prev.category,
        [field]: value
      }
    }));
  };

  const handleCategoryInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCourseData(prev => ({
      ...prev,
      category: {
        ...prev.category,
        [name]: type === 'checkbox' ? checked : value
      }
    }));
  };

  // Lesson management
  const addLesson = () => {
    const newLesson = {
      title: `Lesson ${courseData.lessons.length + 1}`,
      subtitle: '',
      description: '',
      difficulty: 'beginner',
      duration: 15,
      thumbnail: '📚',
      color: 'bg-blue-100',
      interactive: false,
      has_audio: false,
      locked: false,
      new: true,
      sections: [
        {
          title: 'Introduction',
          description: '',
          position: 0,
          content_blocks: []
        }
      ]
    };
    
    setCourseData(prev => ({
      ...prev,
      lessons: [...prev.lessons, newLesson]
    }));
  };

  const updateLesson = (lessonIndex, field, value) => {
    setCourseData(prev => ({
      ...prev,
      lessons: prev.lessons.map((lesson, index) => 
        index === lessonIndex ? { ...lesson, [field]: value } : lesson
      )
    }));
  };

  const removeLesson = (lessonIndex) => {
    if (courseData.lessons.length > 1) {
      setCourseData(prev => ({
        ...prev,
        lessons: prev.lessons.filter((_, index) => index !== lessonIndex)
      }));
    }
  };

  // Section management within lessons
  const addSection = (lessonIndex) => {
    const newSection = {
      title: `Section ${courseData.lessons[lessonIndex].sections.length + 1}`,
      description: '',
      position: courseData.lessons[lessonIndex].sections.length,
      content_blocks: []
    };
    
    setCourseData(prev => ({
      ...prev,
      lessons: prev.lessons.map((lesson, index) => 
        index === lessonIndex ? {
          ...lesson,
          sections: [...lesson.sections, newSection]
        } : lesson
      )
    }));
  };

  const updateSection = (lessonIndex, sectionIndex, field, value) => {
    setCourseData(prev => ({
      ...prev,
      lessons: prev.lessons.map((lesson, lIndex) => 
        lIndex === lessonIndex ? {
          ...lesson,
          sections: lesson.sections.map((section, sIndex) => 
            sIndex === sectionIndex ? { ...section, [field]: value } : section
          )
        } : lesson
      )
    }));
  };

  const removeSection = (lessonIndex, sectionIndex) => {
    setCourseData(prev => ({
      ...prev,
      lessons: prev.lessons.map((lesson, index) => 
        index === lessonIndex ? {
          ...lesson,
          sections: lesson.sections.filter((_, sIndex) => sIndex !== sectionIndex)
            .map((section, index) => ({ ...section, position: index }))
        } : lesson
      )
    }));
  };

  // Content block management within sections
  const addContentBlock = (lessonIndex, sectionIndex, blockType) => {
    const defaultData = getDefaultBlockData(blockType);
    
    setCourseData(prev => ({
      ...prev,
      lessons: prev.lessons.map((lesson, lIndex) => 
        lIndex === lessonIndex ? {
          ...lesson,
          sections: lesson.sections.map((section, sIndex) => 
            sIndex === sectionIndex ? {
              ...section,
              content_blocks: [
                ...section.content_blocks,
                {
                  type: blockType,
                  position: section.content_blocks.length,
                  ...defaultData
                }
              ]
            } : section
          )
        } : lesson
      )
    }));
  };

  const updateContentBlock = (lessonIndex, sectionIndex, blockIndex, updates) => {
    setCourseData(prev => ({
      ...prev,
      lessons: prev.lessons.map((lesson, lIndex) => 
        lIndex === lessonIndex ? {
          ...lesson,
          sections: lesson.sections.map((section, sIndex) => 
            sIndex === sectionIndex ? {
              ...section,
              content_blocks: section.content_blocks.map((block, bIndex) => 
                bIndex === blockIndex ? { ...block, ...updates } : block
              )
            } : section
          )
        } : lesson
      )
    }));
  };

  const removeContentBlock = (lessonIndex, sectionIndex, blockIndex) => {
    setCourseData(prev => ({
      ...prev,
      lessons: prev.lessons.map((lesson, lIndex) => 
        lIndex === lessonIndex ? {
          ...lesson,
          sections: lesson.sections.map((section, sIndex) => 
            sIndex === sectionIndex ? {
              ...section,
              content_blocks: section.content_blocks.filter((_, bIndex) => bIndex !== blockIndex)
            } : section
          )
        } : lesson
      )
    }));
  };

  const moveContentBlock = (lessonIndex, sectionIndex, blockIndex, direction) => {
    const newIndex = direction === 'up' ? blockIndex - 1 : blockIndex + 1;
    const section = courseData.lessons[lessonIndex].sections[sectionIndex];
    
    if (newIndex >= 0 && newIndex < section.content_blocks.length) {
      setCourseData(prev => ({
        ...prev,
        lessons: prev.lessons.map((lesson, lIndex) => 
          lIndex === lessonIndex ? {
            ...lesson,
            sections: lesson.sections.map((section, sIndex) => 
              sIndex === sectionIndex ? {
                ...section,
                content_blocks: section.content_blocks.map((block, index) => ({
                  ...block,
                  position: index === blockIndex ? newIndex : index === newIndex ? blockIndex : index
                })).sort((a, b) => a.position - b.position)
              } : section
            )
          } : lesson
        )
      }));
    }
  };

  const getDefaultBlockData = (blockType) => {
    const defaults = {
      video: { 
        url: '', 
        title: '', 
        description: '', 
        duration: 0 
      },
      text: { 
        content: '', 
        format: 'markdown' 
      },
      quiz: { 
        question: '', 
        question_type: 'multiple_choice',
        options: ['', '', '', ''],
        correct_answer: 0,
        explanation: ''
      },
      image: { 
        url: '', 
        caption: '', 
        alt_text: '' 
      },
      audio: { 
        url: '', 
        title: '', 
        transcript: '' 
      },
      interactive: { 
        activity_type: 'drag_drop', 
        data: {}, 
        instructions: '' 
      },
      code: { 
        language: 'javascript', 
        code: '', 
        test_cases: [] 
      },
      link: { 
        url: '', 
        title: '', 
        description: '' 
      }
    };
    
    return defaults[blockType] || {};
  };

  // Validation
  const validateCourse = () => {
    if (!courseData.category.name.trim()) {
      return "Please add a course name";
    }
    if (!courseData.category.description.trim()) {
      return "Please add a course description";
    }
    if (courseData.lessons.length === 0) {
      return "Please add at least one lesson";
    }
    
    // Validate each lesson
    for (let lesson of courseData.lessons) {
      if (!lesson.title.trim()) {
        return `Please add a title for ${lesson.title || 'the lesson'}`;
      }
      if (!lesson.description.trim()) {
        return `Please add a description for ${lesson.title}`;
      }
    }
    
    return null;
  };

  // Submit complete course data
  const submitCourse = async () => {
    const validationError = validateCourse();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSaving(true);
    setError("");

    try {
      // First, create the category
      const categoryResponse = await api.post("/api/categories/", courseData.category);
      const categoryId = categoryResponse.data.id;

      // Then create each lesson with its sections and content blocks
      for (let lessonData of courseData.lessons) {
        // Create the lesson
        const lessonResponse = await api.post("/api/lessons/create/", {
          ...lessonData,
          category_id: categoryId
        });
        const lessonId = lessonResponse.data.id;

        // Create sections and content blocks for this lesson
        for (let sectionData of lessonData.sections) {
          const sectionResponse = await api.post("/api/sections/create/", {
            lesson: lessonId,
            ...sectionData
          });
          const sectionId = sectionResponse.data.id;
          
          // Then create content blocks for this section
          for (let blockData of sectionData.content_blocks) {
            await api.post(`/api/blocks/${blockData.type}/create/`, {
              section: sectionId,
              ...blockData
            });
          }
        }
      }

      setSuccess('Course created successfully!');
      
      // Redirect to the new course
      setTimeout(() => {
        navigate(`/categories/${categoryId}`);
      }, 2000);

    } catch (err) {
      console.error("Error creating course:", err);
      setError(err.response?.data?.message || err.response?.data || "Failed to create course. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Content Block Editors
  const VideoEditor = ({ block, lessonIndex, sectionIndex, blockIndex, onChange }) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Video Title</label>
        <input
          type="text"
          value={block.title || ''}
          onChange={(e) => onChange({ title: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter video title"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Video URL *</label>
        <input
          type="url"
          value={block.url || ''}
          onChange={(e) => onChange({ url: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="https://example.com/video.mp4"
          required
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Duration (seconds)</label>
          <input
            type="number"
            value={block.duration || 0}
            onChange={(e) => onChange({ duration: parseInt(e.target.value) || 0 })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="300"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={block.description || ''}
          onChange={(e) => onChange({ description: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Describe the video content"
        />
      </div>
    </div>
  );

  const TextEditor = ({ block, lessonIndex, sectionIndex, blockIndex, onChange }) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
        <textarea
          value={block.content || ''}
          onChange={(e) => onChange({ content: e.target.value })}
          rows={10}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
          placeholder="Enter your text content (Markdown supported)"
          required
        />
      </div>
      <div className="text-xs text-gray-500">
        Supports Markdown formatting: # Headers, **bold**, *italic*, - lists, `code`
      </div>
    </div>
  );

  const QuizEditor = ({ block, lessonIndex, sectionIndex, blockIndex, onChange }) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Question *</label>
        <textarea
          value={block.question || ''}
          onChange={(e) => onChange({ question: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter your question"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Question Type</label>
        <select
          value={block.question_type || 'multiple_choice'}
          onChange={(e) => onChange({ question_type: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="multiple_choice">Multiple Choice</option>
          <option value="open_ended">Open Ended</option>
        </select>
      </div>
      
      {block.question_type === 'multiple_choice' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Answer Options *</label>
          <div className="space-y-2">
            {block.options.map((option, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`correct-${blockIndex}`}
                  checked={block.correct_answer === index}
                  onChange={() => onChange({ correct_answer: index })}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={option}
                  onChange={(e) => {
                    const newOptions = [...block.options];
                    newOptions[index] = e.target.value;
                    onChange({ options: newOptions });
                  }}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder={`Option ${index + 1}`}
                  required
                />
                {block.options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => {
                      const newOptions = block.options.filter((_, i) => i !== index);
                      onChange({ options: newOptions });
                    }}
                    className="p-1 text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            {block.options.length < 6 && (
              <button
                type="button"
                onClick={() => {
                  const newOptions = [...block.options, ''];
                  onChange({ options: newOptions });
                }}
                className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
              >
                <Plus className="w-4 h-4" />
                Add Option
              </button>
            )}
          </div>
        </div>
      )}
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Explanation</label>
        <textarea
          value={block.explanation || ''}
          onChange={(e) => onChange({ explanation: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Explain why this is the correct answer"
        />
      </div>
    </div>
  );

  const ContentBlockEditor = ({ block, lessonIndex, sectionIndex, blockIndex }) => {
    const handleChange = (updates) => {
      updateContentBlock(lessonIndex, sectionIndex, blockIndex, updates);
    };

    const renderEditor = () => {
      switch (block.type) {
        case 'video':
          return <VideoEditor block={block} lessonIndex={lessonIndex} sectionIndex={sectionIndex} blockIndex={blockIndex} onChange={handleChange} />;
        case 'text':
          return <TextEditor block={block} lessonIndex={lessonIndex} sectionIndex={sectionIndex} blockIndex={blockIndex} onChange={handleChange} />;
        case 'quiz':
          return <QuizEditor block={block} lessonIndex={lessonIndex} sectionIndex={sectionIndex} blockIndex={blockIndex} onChange={handleChange} />;
        default:
          return (
            <div className="text-center text-gray-500 py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                {CONTENT_TYPES.find(t => t.type === block.type)?.icon && 
                  React.createElement(CONTENT_TYPES.find(t => t.type === block.type).icon, { 
                    className: "w-8 h-8 text-gray-400" 
                  })
                }
              </div>
              <p>{block.type.charAt(0).toUpperCase() + block.type.slice(1)} Content</p>
              <p className="text-sm mt-2">Configure this content type in the editor</p>
            </div>
          );
      }
    };

    const totalBlocks = courseData.lessons[lessonIndex].sections[sectionIndex].content_blocks.length;

    return (
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm mb-6">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200">
              {CONTENT_TYPES.find(t => t.type === block.type)?.icon && 
                React.createElement(CONTENT_TYPES.find(t => t.type === block.type).icon, { 
                  className: "w-5 h-5 text-gray-600" 
                })
              }
            </div>
            <div>
              <div className="font-medium text-gray-900 capitalize">{block.type}</div>
              <div className="text-xs text-gray-500">
                Position {block.position + 1} of {totalBlocks}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => moveContentBlock(lessonIndex, sectionIndex, blockIndex, 'up')}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-30"
              disabled={block.position === 0}
              title="Move up"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              onClick={() => moveContentBlock(lessonIndex, sectionIndex, blockIndex, 'down')}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-30"
              disabled={block.position === totalBlocks - 1}
              title="Move down"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
            <button
              onClick={() => removeContentBlock(lessonIndex, sectionIndex, blockIndex)}
              className="p-2 text-red-400 hover:text-red-600 transition-colors"
              title="Delete block"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          {renderEditor()}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading course creator...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div className="text-xl font-bold text-gray-900">
                Create New Course
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className={`w-2 h-2 rounded-full ${currentStep >= 1 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`w-2 h-2 rounded-full ${currentStep >= 2 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`w-2 h-2 rounded-full ${currentStep >= 3 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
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

        {success && (
          <div className="mb-6 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
            <CheckCircle className="w-5 h-5" />
            <span>{success}</span>
            <button 
              onClick={() => setSuccess("")}
              className="ml-auto text-green-500 hover:text-green-700"
            >
              ×
            </button>
          </div>
        )}

        {/* Step 1: Course Basics */}
        {currentStep === 1 && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FolderOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Course Information</h2>
                  <p className="text-gray-600">Basic details about your course</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Course Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={courseData.category.name}
                    onChange={handleCategoryInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    placeholder="Enter course name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    name="description"
                    value={courseData.category.description}
                    onChange={handleCategoryInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe what students will learn in this course"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
                    <input
                      type="text"
                      name="icon"
                      value={courseData.category.icon}
                      onChange={handleCategoryInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center text-2xl"
                      placeholder="📚"
                      maxLength={10}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Color Gradient</label>
                    <input
                      type="text"
                      name="color"
                      value={courseData.category.color}
                      onChange={handleCategoryInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="from-blue-500 to-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Text Color</label>
                    <input
                      type="text"
                      name="text_color"
                      value={courseData.category.text_color}
                      onChange={handleCategoryInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="text-white"
                    />
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="unlocked"
                    checked={courseData.category.unlocked}
                    onChange={handleCategoryInputChange}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="ml-2 text-sm text-gray-700">Course unlocked for students</label>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Continue to Lessons →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Lessons */}
        {currentStep === 2 && (
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Layers className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Course Lessons</h2>
                  <p className="text-gray-600">Add and organize your lessons</p>
                </div>
              </div>
              <button
                onClick={addLesson}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Lesson
              </button>
            </div>

            {courseData.lessons.map((lesson, lessonIndex) => (
              <div key={lessonIndex} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <input
                        type="text"
                        value={lesson.title}
                        onChange={(e) => updateLesson(lessonIndex, 'title', e.target.value)}
                        className="text-xl font-bold text-gray-900 bg-transparent border-none focus:ring-0 p-0 w-full"
                        placeholder="Lesson title"
                      />
                      <div className="text-sm text-gray-500">
                        {lesson.sections.length} sections, {lesson.sections.reduce((acc, section) => acc + section.content_blocks.length, 0)} content blocks
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {courseData.lessons.length > 1 && (
                      <button
                        onClick={() => removeLesson(lessonIndex)}
                        className="p-2 text-red-500 hover:text-red-700 transition-colors"
                        title="Remove lesson"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                    <input
                      type="text"
                      value={lesson.subtitle}
                      onChange={(e) => updateLesson(lessonIndex, 'subtitle', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Lesson subtitle"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
                    <select
                      value={lesson.difficulty}
                      onChange={(e) => updateLesson(lessonIndex, 'difficulty', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {DIFFICULTY_LEVELS.map(level => (
                        <option key={level.value} value={level.value}>
                          {level.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={lesson.description}
                    onChange={(e) => updateLesson(lessonIndex, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe what students will learn in this lesson"
                  />
                </div>

                {/* Sections for this lesson */}
                <div className="border-t pt-4 mt-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Sections</h3>
                    <button
                      onClick={() => addSection(lessonIndex)}
                      className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add Section
                    </button>
                  </div>

                  {lesson.sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="bg-gray-50 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3 flex-1">
                          <input
                            type="text"
                            value={section.title}
                            onChange={(e) => updateSection(lessonIndex, sectionIndex, 'title', e.target.value)}
                            className="font-medium text-gray-900 bg-transparent border-none focus:ring-0 p-0 w-full"
                            placeholder="Section title"
                          />
                        </div>
                        <button
                          onClick={() => removeSection(lessonIndex, sectionIndex)}
                          className="p-1 text-red-500 hover:text-red-700 transition-colors"
                          title="Remove section"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mb-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                          value={section.description}
                          onChange={(e) => updateSection(lessonIndex, sectionIndex, 'description', e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Section description"
                        />
                      </div>

                      {/* Content Blocks for this section */}
                      <div className="space-y-4">
                        {section.content_blocks.map((block, blockIndex) => (
                          <ContentBlockEditor 
                            key={blockIndex} 
                            block={block} 
                            lessonIndex={lessonIndex}
                            sectionIndex={sectionIndex}
                            blockIndex={blockIndex}
                          />
                        ))}

                        {/* Add Content Block Buttons */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-4 bg-white rounded-lg border border-dashed border-gray-300">
                          {CONTENT_TYPES.map(contentType => (
                            <button
                              key={contentType.type}
                              onClick={() => addContentBlock(lessonIndex, sectionIndex, contentType.type)}
                              className="flex flex-col items-center gap-2 p-3 text-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group hover:border-blue-300"
                            >
                              <div className={`w-8 h-8 rounded-lg ${contentType.color} flex items-center justify-center group-hover:bg-blue-100 transition-colors`}>
                                <contentType.icon className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
                              </div>
                              <div className="text-xs font-medium text-gray-700">{contentType.label}</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Back to Course Basics
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Review & Create Course →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Create */}
        {currentStep === 3 && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Settings className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Review Your Course</h2>
                  <p className="text-gray-600">Final check before creating your course</p>
                </div>
              </div>

              <div className="space-y-8">
                {/* Course Summary */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Course Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <dl className="space-y-3">
                        <div>
                          <dt className="text-sm text-gray-500">Course Name</dt>
                          <dd className="font-medium text-gray-900">{courseData.category.name}</dd>
                        </div>
                        <div>
                          <dt className="text-sm text-gray-500">Description</dt>
                          <dd className="text-gray-700">{courseData.category.description}</dd>
                        </div>
                      </dl>
                    </div>
                    <div>
                      <dl className="space-y-3">
                        <div>
                          <dt className="text-sm text-gray-500">Icon</dt>
                          <dd className="text-2xl">{courseData.category.icon}</dd>
                        </div>
                        <div>
                          <dt className="text-sm text-gray-500">Status</dt>
                          <dd className="font-medium text-green-600">
                            {courseData.category.unlocked ? 'Unlocked' : 'Locked'}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>

                {/* Lessons Summary */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Lessons Overview</h3>
                  <div className="space-y-4">
                    {courseData.lessons.map((lesson, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{lesson.title}</h4>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${DIFFICULTY_LEVELS.find(d => d.value === lesson.difficulty)?.color}`}>
                            {DIFFICULTY_LEVELS.find(d => d.value === lesson.difficulty)?.label}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{lesson.subtitle}</p>
                        <div className="text-xs text-gray-500">
                          {lesson.sections.length} sections • {lesson.sections.reduce((acc, section) => acc + section.content_blocks.length, 0)} content blocks • {lesson.duration} minutes
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-blue-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">{courseData.lessons.length}</div>
                    <div className="text-sm text-blue-800">Lessons</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {courseData.lessons.reduce((acc, lesson) => acc + lesson.sections.length, 0)}
                    </div>
                    <div className="text-sm text-blue-800">Sections</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {courseData.lessons.reduce((acc, lesson) => acc + lesson.sections.reduce((secAcc, section) => secAcc + section.content_blocks.length, 0), 0)}
                    </div>
                    <div className="text-sm text-blue-800">Content Blocks</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {courseData.lessons.reduce((acc, lesson) => acc + lesson.duration, 0)}
                    </div>
                    <div className="text-sm text-blue-800">Total Minutes</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Back to Lessons
              </button>
              <button
                onClick={submitCourse}
                disabled={saving}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {saving ? 'Creating Course...' : 'Create Complete Course'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CourseCreator;
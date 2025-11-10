import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Save,
  Upload,
  X,
  BookOpen,
  Clock,
  Users,
  Star,
  Tag,
  FileText,
  Image as ImageIcon,
  Video,
  Music,
  Code,
  Link as LinkIcon,
  Plus,
  Minus
} from "lucide-react";

const AddCoursePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    icon: "",
    color: "#FFD36E",
    text_color: "#5b3b1e",
    lessons: []
  });

  const [currentLesson, setCurrentLesson] = useState({
    title: "",
    subtitle: "",
    description: "",
    difficulty: "beginner",
    duration: 15,
    sections: []
  });

  const [currentSection, setCurrentSection] = useState({
    title: "",
    description: "",
    position: 1,
    blocks: []
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLessonChange = (field, value) => {
    setCurrentLesson(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSectionChange = (field, value) => {
    setCurrentSection(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addBlockToSection = (type) => {
    const newBlock = {
      type,
      position: currentSection.blocks.length + 1,
      ...(type === 'text' && { content: "" }),
      ...(type === 'video' && { url: "", title: "", description: "" }),
      ...(type === 'image' && { url: "", alt_text: "" }),
      ...(type === 'audio' && { url: "", title: "" }),
      ...(type === 'quiz' && { question: "", options: [], correct_answer: "" }),
      ...(type === 'code' && { language: "javascript", code: "", test_cases: [] }),
      ...(type === 'link' && { url: "", title: "", description: "" }),
      ...(type === 'interactive' && { content: "" })
    };

    setCurrentSection(prev => ({
      ...prev,
      blocks: [...prev.blocks, newBlock]
    }));
  };

  const removeBlockFromSection = (index) => {
    setCurrentSection(prev => ({
      ...prev,
      blocks: prev.blocks.filter((_, i) => i !== index)
    }));
  };

  const addSectionToLesson = () => {
    if (!currentSection.title.trim()) {
      toast.error("Section title is required");
      return;
    }

    setCurrentLesson(prev => ({
      ...prev,
      sections: [...prev.sections, { ...currentSection }]
    }));

    setCurrentSection({
      title: "",
      description: "",
      position: currentLesson.sections.length + 2,
      blocks: []
    });
  };

  const removeSectionFromLesson = (index) => {
    setCurrentLesson(prev => ({
      ...prev,
      sections: prev.sections.filter((_, i) => i !== index)
    }));
  };

  const addLessonToCourse = () => {
    if (!currentLesson.title.trim()) {
      toast.error("Lesson title is required");
      return;
    }

    setFormData(prev => ({
      ...prev,
      lessons: [...prev.lessons, { ...currentLesson }]
    }));

    setCurrentLesson({
      title: "",
      subtitle: "",
      description: "",
      difficulty: "beginner",
      duration: 15,
      sections: []
    });
  };

  const removeLessonFromCourse = (index) => {
    setFormData(prev => ({
      ...prev,
      lessons: prev.lessons.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // First create the category (course)
      const categoryResponse = await axios.post('/api/categories/', {
        name: formData.name,
        description: formData.description,
        icon: formData.icon,
        color: formData.color,
        text_color: formData.text_color
      });

      const categoryId = categoryResponse.data.id;

      // Then create lessons for this category
      for (const lesson of formData.lessons) {
        const lessonResponse = await axios.post('/api/lessons/create-with-content/', {
          ...lesson,
          category: categoryId
        });
      }

      toast.success("Course created successfully!");
      navigate("/courses");

    } catch (error) {
      console.error("Error creating course:", error);
      toast.error("Failed to create course. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const blockTypes = [
    { type: 'text', icon: FileText, label: 'Text' },
    { type: 'video', icon: Video, label: 'Video' },
    { type: 'image', icon: ImageIcon, label: 'Image' },
    { type: 'audio', icon: Music, label: 'Audio' },
    { type: 'quiz', icon: Star, label: 'Quiz' },
    { type: 'code', icon: Code, label: 'Code' },
    { type: 'link', icon: LinkIcon, label: 'Link' },
    { type: 'interactive', icon: BookOpen, label: 'Interactive' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E7] to-[#FFE6D0] p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/courses")}
              className="p-2 bg-white/80 rounded-xl hover:bg-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#6E2C05]" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-[#6E2C05]">Create New Course</h1>
              <p className="text-[#7A6A63]">Build an engaging learning experience</p>
            </div>
          </div>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex items-center gap-2 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] hover:from-[#FFC94D] hover:to-[#FFA366] text-[#5b3b1e] font-semibold px-6 py-3 rounded-xl transition-all shadow-sm hover:shadow-md disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
            {loading ? "Creating..." : "Create Course"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Course Details */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#FFE6D0]">
              <h2 className="text-xl font-bold text-[#6E2C05] mb-4">Course Information</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#7A6A63] mb-2">Course Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 bg-white/50 border border-[#FFE6D0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                    placeholder="Enter course name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#7A6A63] mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/50 border border-[#FFE6D0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                    placeholder="Describe what students will learn"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#7A6A63] mb-2">Icon (Emoji)</label>
                    <input
                      type="text"
                      value={formData.icon}
                      onChange={(e) => handleInputChange('icon', e.target.value)}
                      className="w-full px-4 py-3 bg-white/50 border border-[#FFE6D0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                      placeholder="📚"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#7A6A63] mb-2">Color</label>
                    <input
                      type="color"
                      value={formData.color}
                      onChange={(e) => handleInputChange('color', e.target.value)}
                      className="w-full h-12 bg-white/50 border border-[#FFE6D0] rounded-xl cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Current Lesson Builder */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#FFE6D0]">
              <h2 className="text-xl font-bold text-[#6E2C05] mb-4">Lesson Builder</h2>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#7A6A63] mb-2">Lesson Title</label>
                    <input
                      type="text"
                      value={currentLesson.title}
                      onChange={(e) => handleLessonChange('title', e.target.value)}
                      className="w-full px-4 py-3 bg-white/50 border border-[#FFE6D0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                      placeholder="Lesson title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#7A6A63] mb-2">Duration (minutes)</label>
                    <input
                      type="number"
                      value={currentLesson.duration}
                      onChange={(e) => handleLessonChange('duration', parseInt(e.target.value))}
                      className="w-full px-4 py-3 bg-white/50 border border-[#FFE6D0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                      min="5"
                      max="120"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#7A6A63] mb-2">Subtitle</label>
                  <input
                    type="text"
                    value={currentLesson.subtitle}
                    onChange={(e) => handleLessonChange('subtitle', e.target.value)}
                    className="w-full px-4 py-3 bg-white/50 border border-[#FFE6D0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                    placeholder="Brief subtitle"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#7A6A63] mb-2">Difficulty</label>
                  <select
                    value={currentLesson.difficulty}
                    onChange={(e) => handleLessonChange('difficulty', e.target.value)}
                    className="w-full px-4 py-3 bg-white/50 border border-[#FFE6D0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#7A6A63] mb-2">Description</label>
                  <textarea
                    value={currentLesson.description}
                    onChange={(e) => handleLessonChange('description', e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 bg-white/50 border border-[#FFE6D0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                    placeholder="Lesson description"
                  />
                </div>

                {/* Section Builder */}
                <div className="border-t border-[#FFE6D0] pt-4">
                  <h3 className="text-lg font-semibold text-[#6E2C05] mb-3">Add Section</h3>

                  <div className="space-y-3">
                    <input
                      type="text"
                      value={currentSection.title}
                      onChange={(e) => handleSectionChange('title', e.target.value)}
                      className="w-full px-4 py-2 bg-white/50 border border-[#FFE6D0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                      placeholder="Section title"
                    />

                    <textarea
                      value={currentSection.description}
                      onChange={(e) => handleSectionChange('description', e.target.value)}
                      rows={2}
                      className="w-full px-4 py-2 bg-white/50 border border-[#FFE6D0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD36E] transition-all"
                      placeholder="Section description"
                    />

                    {/* Block Types */}
                    <div className="flex flex-wrap gap-2">
                      {blockTypes.map(({ type, icon: Icon, label }) => (
                        <button
                          key={type}
                          onClick={() => addBlockToSection(type)}
                          className="flex items-center gap-2 px-3 py-2 bg-[#FFD36E]/20 hover:bg-[#FFD36E]/30 rounded-lg transition-colors text-sm"
                        >
                          <Icon className="w-4 h-4" />
                          {label}
                        </button>
                      ))}
                    </div>

                    {/* Current Section Blocks */}
                    {currentSection.blocks.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="font-medium text-[#6E2C05]">Blocks in this section:</h4>
                        {currentSection.blocks.map((block, index) => (
                          <div key={index} className="flex items-center justify-between bg-[#FFE6D0]/50 rounded-lg p-3">
                            <span className="text-sm capitalize">{block.type} Block</span>
                            <button
                              onClick={() => removeBlockFromSection(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <button
                      onClick={addSectionToLesson}
                      className="w-full bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold py-2 rounded-lg transition-colors"
                    >
                      Add Section to Lesson
                    </button>
                  </div>
                </div>

                {/* Current Lesson Sections */}
                {currentLesson.sections.length > 0 && (
                  <div className="border-t border-[#FFE6D0] pt-4">
                    <h3 className="text-lg font-semibold text-[#6E2C05] mb-3">Sections in this lesson:</h3>
                    {currentLesson.sections.map((section, index) => (
                      <div key={index} className="flex items-center justify-between bg-[#FFE6D0]/50 rounded-lg p-3 mb-2">
                        <div>
                          <span className="font-medium">{section.title}</span>
                          <span className="text-sm text-[#7A6A63] ml-2">({section.blocks.length} blocks)</span>
                        </div>
                        <button
                          onClick={() => removeSectionFromLesson(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  onClick={addLessonToCourse}
                  className="w-full bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] hover:from-[#FFC94D] hover:to-[#FFA366] text-[#5b3b1e] font-semibold py-3 rounded-xl transition-all"
                >
                  Add Lesson to Course
                </button>
              </div>
            </div>
          </div>

          {/* Course Preview */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-[#FFE6D0]">
              <h2 className="text-xl font-bold text-[#6E2C05] mb-4">Course Preview</h2>

              {formData.name && (
                <div className="mb-6">
                  <div
                    className="w-full h-32 rounded-xl flex items-center justify-center text-4xl mb-4"
                    style={{ backgroundColor: formData.color }}
                  >
                    {formData.icon || "📚"}
                  </div>
                  <h3 className="text-xl font-bold text-[#6E2C05]">{formData.name}</h3>
                  <p className="text-[#7A6A63] mt-2">{formData.description}</p>
                </div>
              )}

              {formData.lessons.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-[#6E2C05] mb-3">Lessons ({formData.lessons.length})</h3>
                  <div className="space-y-3">
                    {formData.lessons.map((lesson, index) => (
                      <div key={index} className="bg-[#FFE6D0]/50 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-[#6E2C05]">{lesson.title}</h4>
                            {lesson.subtitle && <p className="text-sm text-[#7A6A63]">{lesson.subtitle}</p>}
                            <div className="flex items-center gap-4 mt-2 text-sm text-[#7A6A63]">
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {lesson.duration}min
                              </span>
                              <span className="capitalize">{lesson.difficulty}</span>
                              <span>{lesson.sections.length} sections</span>
                            </div>
                          </div>
                          <button
                            onClick={() => removeLessonFromCourse(index)}
                            className="text-red-500 hover:text-red-700 ml-2"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {formData.lessons.length === 0 && (
                <div className="text-center py-8 text-[#7A6A63]">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No lessons added yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCoursePage;

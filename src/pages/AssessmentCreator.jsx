import React, { useState, useRef } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Eye, 
  Save, 
  Download, 
  Upload, 
  Copy, 
  Settings,
  Clock,
  HelpCircle,
  CheckCircle,
  X,
  ChevronDown,
  Move,
  BarChart3,
  Users,
  Award,
  FileText,
  Type,
  List,
  CheckSquare,
  MessageSquare,
  Image,
  Video,
  Code,
  Zap
} from 'lucide-react';

// Mock data for assessment creator
const ASSESSMENT_TEMPLATES = [
  {
    id: 1,
    name: "Multiple Choice Quiz",
    description: "Traditional multiple choice questions",
    icon: "🔠",
    color: "from-blue-100 to-blue-200",
    questionTypes: ["multiple_choice"]
  },
  {
    id: 2,
    name: "Comprehensive Test",
    description: "Mix of question types for thorough assessment",
    icon: "📝",
    color: "from-green-100 to-green-200",
    questionTypes: ["multiple_choice", "true_false", "short_answer"]
  },
  {
    id: 3,
    name: "Interactive Assessment",
    description: "Engaging questions with multimedia",
    icon: "🎮",
    color: "from-purple-100 to-purple-200",
    questionTypes: ["multiple_choice", "drag_drop", "matching"]
  },
  {
    id: 4,
    name: "Quick Check",
    description: "Short assessment for immediate feedback",
    icon: "⚡",
    color: "from-orange-100 to-orange-200",
    questionTypes: ["multiple_choice", "true_false"]
  }
];

const QUESTION_TYPES = [
  { 
    type: 'multiple_choice', 
    label: 'Multiple Choice', 
    icon: List,
    description: 'Choose one correct answer from several options' 
  },
  { 
    type: 'true_false', 
    label: 'True/False', 
    icon: CheckCircle,
    description: 'Determine if a statement is true or false' 
  },
  { 
    type: 'short_answer', 
    label: 'Short Answer', 
    icon: Type,
    description: 'Brief written response to a question' 
  },
  { 
    type: 'essay', 
    label: 'Essay', 
    icon: FileText,
    description: 'Long-form written response' 
  },
  { 
    type: 'matching', 
    label: 'Matching', 
    icon: Zap,
    description: 'Match items from two columns' 
  },
  { 
    type: 'drag_drop', 
    label: 'Drag & Drop', 
    icon: Move,
    description: 'Interactive drag and drop activity' 
  }
];

const AssessmentCreator = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [assessment, setAssessment] = useState({
    title: '',
    description: '',
    category: '',
    duration: 30,
    passingScore: 70,
    maxAttempts: 1,
    questions: [],
    settings: {
      shuffleQuestions: false,
      showResults: true,
      allowReview: true,
      timeLimit: true
    },
    metadata: {
      created: new Date(),
      updated: new Date(),
      status: 'draft'
    }
  });
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);

  // Question management
  const addQuestion = (type) => {
    const newQuestion = {
      id: Date.now(),
      type,
      question: '',
      points: 1,
      data: getDefaultDataForType(type),
      explanation: '',
      tags: []
    };
    
    setAssessment(prev => ({
      ...prev,
      questions: [...prev.questions, newQuestion]
    }));
    
    setActiveQuestion(newQuestion.id);
  };

  const updateQuestion = (id, updates) => {
    setAssessment(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.id === id ? { ...q, ...updates } : q
      )
    }));
  };

  const removeQuestion = (id) => {
    setAssessment(prev => ({
      ...prev,
      questions: prev.questions.filter(q => q.id !== id)
    }));
    
    if (activeQuestion === id) {
      setActiveQuestion(prev => prev.questions.length > 1 ? prev.questions[0].id : null);
    }
  };

  const moveQuestion = (id, direction) => {
    const currentIndex = assessment.questions.findIndex(q => q.id === id);
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    if (newIndex >= 0 && newIndex < assessment.questions.length) {
      const newQuestions = [...assessment.questions];
      const [movedQuestion] = newQuestions.splice(currentIndex, 1);
      newQuestions.splice(newIndex, 0, movedQuestion);
      
      setAssessment(prev => ({ ...prev, questions: newQuestions }));
    }
  };

  const getDefaultDataForType = (type) => {
    switch (type) {
      case 'multiple_choice':
        return { 
          options: ['', '', '', ''],
          correctAnswer: 0,
          multipleCorrect: false
        };
      case 'true_false':
        return { correctAnswer: true };
      case 'short_answer':
        return { expectedAnswer: '', acceptSimilar: true };
      case 'essay':
        return { wordLimit: 500, gradingRubric: '' };
      case 'matching':
        return { pairs: [{ left: '', right: '' }, { left: '', right: '' }] };
      case 'drag_drop':
        return { items: [], targets: [] };
      default:
        return {};
    }
  };

  // Template selection
  const selectTemplate = (template) => {
    setSelectedTemplate(template);
    setCurrentStep(2);
    
    // Pre-populate with template-specific questions
    const templateQuestions = getTemplateQuestions(template);
    setAssessment(prev => ({ ...prev, questions: templateQuestions }));
  };

  const getTemplateQuestions = (template) => {
    switch (template.id) {
      case 1: // Multiple Choice Quiz
        return [
          {
            id: 1,
            type: 'multiple_choice',
            question: 'What is the capital of Kenya?',
            points: 1,
            data: {
              options: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru'],
              correctAnswer: 0,
              multipleCorrect: false
            },
            explanation: 'Nairobi has been the capital of Kenya since 1907.',
            tags: ['geography', 'kenya']
          }
        ];
      case 2: // Comprehensive Test
        return [
          {
            id: 1,
            type: 'multiple_choice',
            question: 'Sample multiple choice question',
            points: 1,
            data: getDefaultDataForType('multiple_choice'),
            explanation: '',
            tags: []
          },
          {
            id: 2,
            type: 'true_false',
            question: 'Sample true/false question',
            points: 1,
            data: getDefaultDataForType('true_false'),
            explanation: '',
            tags: []
          }
        ];
      default:
        return [];
    }
  };

  // Save and publish
  const saveAssessment = async (publish = false) => {
    setSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setAssessment(prev => ({
      ...prev,
      metadata: {
        ...prev.metadata,
        updated: new Date(),
        status: publish ? 'published' : 'draft'
      }
    }));
    
    setSaving(false);
    
    if (publish) {
      alert('Assessment published successfully!');
    } else {
      alert('Assessment saved as draft.');
    }
  };

  // Question editors
  const MultipleChoiceEditor = ({ question }) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
        <textarea
          value={question.question}
          onChange={(e) => updateQuestion(question.id, { question: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter your question"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Answer Options</label>
        <div className="space-y-2">
          {question.data.options.map((option, index) => (
            <div key={index} className="flex items-center gap-3">
              <input
                type={question.data.multipleCorrect ? "checkbox" : "radio"}
                name={`correct-${question.id}`}
                checked={question.data.multipleCorrect 
                  ? question.data.correctAnswer.includes(index)
                  : question.data.correctAnswer === index
                }
                onChange={() => {
                  if (question.data.multipleCorrect) {
                    const newCorrect = question.data.correctAnswer.includes(index)
                      ? question.data.correctAnswer.filter(i => i !== index)
                      : [...question.data.correctAnswer, index];
                    updateQuestion(question.id, {
                      data: { ...question.data, correctAnswer: newCorrect }
                    });
                  } else {
                    updateQuestion(question.id, {
                      data: { ...question.data, correctAnswer: index }
                    });
                  }
                }}
                className="text-blue-600 focus:ring-blue-500"
              />
              <input
                type="text"
                value={option}
                onChange={(e) => {
                  const newOptions = [...question.data.options];
                  newOptions[index] = e.target.value;
                  updateQuestion(question.id, {
                    data: { ...question.data, options: newOptions }
                  });
                }}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={`Option ${index + 1}`}
              />
              <button
                onClick={() => {
                  const newOptions = question.data.options.filter((_, i) => i !== index);
                  updateQuestion(question.id, {
                    data: { ...question.data, options: newOptions }
                  });
                }}
                className="p-1 text-red-400 hover:text-red-600 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        
        <button
          onClick={() => {
            const newOptions = [...question.data.options, ''];
            updateQuestion(question.id, {
              data: { ...question.data, options: newOptions }
            });
          }}
          className="mt-2 flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Option
        </button>
      </div>
      
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id={`multiple-correct-${question.id}`}
          checked={question.data.multipleCorrect}
          onChange={(e) => updateQuestion(question.id, {
            data: { ...question.data, multipleCorrect: e.target.checked }
          })}
          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <label htmlFor={`multiple-correct-${question.id}`} className="text-sm text-gray-700">
          Allow multiple correct answers
        </label>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Explanation</label>
        <textarea
          value={question.explanation}
          onChange={(e) => updateQuestion(question.id, { explanation: e.target.value })}
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Explain why this is the correct answer"
        />
      </div>
    </div>
  );

  const TrueFalseEditor = ({ question }) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Statement</label>
        <textarea
          value={question.question}
          onChange={(e) => updateQuestion(question.id, { question: e.target.value })}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter a true or false statement"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Correct Answer</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name={`tf-${question.id}`}
              checked={question.data.correctAnswer === true}
              onChange={() => updateQuestion(question.id, {
                data: { ...question.data, correctAnswer: true }
              })}
              className="text-blue-600 focus:ring-blue-500"
            />
            <span>True</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name={`tf-${question.id}`}
              checked={question.data.correctAnswer === false}
              onChange={() => updateQuestion(question.id, {
                data: { ...question.data, correctAnswer: false }
              })}
              className="text-blue-600 focus:ring-blue-500"
            />
            <span>False</span>
          </label>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Explanation</label>
        <textarea
          value={question.explanation}
          onChange={(e) => updateQuestion(question.id, { explanation: e.target.value })}
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Explain why this statement is true or false"
        />
      </div>
    </div>
  );

  const QuestionEditor = ({ question }) => {
    if (!question) return null;

    const renderEditor = () => {
      switch (question.type) {
        case 'multiple_choice':
          return <MultipleChoiceEditor question={question} />;
        case 'true_false':
          return <TrueFalseEditor question={question} />;
        default:
          return (
            <div className="text-center text-gray-500 py-8">
              <p>Editor for {question.type} questions</p>
              <p className="text-sm">This question type is under development</p>
            </div>
          );
      }
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              {QUESTION_TYPES.find(t => t.type === question.type)?.icon && 
                React.createElement(QUESTION_TYPES.find(t => t.type === question.type).icon, { 
                  className: "w-5 h-5 text-blue-600" 
                })
              }
            </div>
            <div>
              <div className="font-semibold text-gray-900 capitalize">
                {QUESTION_TYPES.find(t => t.type === question.type)?.label}
              </div>
              <div className="text-sm text-gray-500">{question.points} point{question.points !== 1 ? 's' : ''}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span className="text-sm text-gray-600">Points:</span>
              <input
                type="number"
                min="1"
                max="10"
                value={question.points}
                onChange={(e) => updateQuestion(question.id, { points: parseInt(e.target.value) || 1 })}
                className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
              />
            </div>
            
            <button
              onClick={() => removeQuestion(question.id)}
              className="p-2 text-red-400 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          {renderEditor()}
        </div>
      </div>
    );
  };

  const QuestionList = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Questions ({assessment.questions.length})</h3>
      </div>
      
      <div className="p-4">
        {assessment.questions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <HelpCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No questions yet</p>
            <p className="text-sm">Add your first question to get started</p>
          </div>
        ) : (
          <div className="space-y-2">
            {assessment.questions.map((q, index) => (
              <div
                key={q.id}
                onClick={() => setActiveQuestion(q.id)}
                className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                  activeQuestion === q.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center text-sm font-medium text-gray-600">
                  {index + 1}
                </div>
                
                <div className="flex-1">
                  <div className="font-medium text-gray-900 text-sm line-clamp-1">
                    {q.question || 'Untitled question'}
                  </div>
                  <div className="text-xs text-gray-500 capitalize">
                    {q.type.replace('_', ' ')} • {q.points} point{q.points !== 1 ? 's' : ''}
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      moveQuestion(q.id, 'up');
                    }}
                    disabled={index === 0}
                    className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                  >
                    <ChevronDown className="w-4 h-4 rotate-180" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      moveQuestion(q.id, 'down');
                    }}
                    disabled={index === assessment.questions.length - 1}
                    className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="text-xl font-bold bg-gradient-to-r from-[#A64F1F] to-[#6E2C05] bg-clip-text text-transparent">
                Assessment Creator
              </div>
              <div className="hidden md:flex items-center gap-1 text-xs bg-[#FFE6D0] text-[#8C4D26] px-2 py-1 rounded-full">
                <FileText className="w-3 h-3" />
                <span>Create Engaging Assessments</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className={`w-2 h-2 rounded-full ${currentStep >= 1 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`w-2 h-2 rounded-full ${currentStep >= 2 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`w-2 h-2 rounded-full ${currentStep >= 3 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
              </div>
              
              <button
                onClick={() => setPreviewMode(true)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Eye className="w-4 h-4" />
                Preview
              </button>
              
              <button
                onClick={() => saveAssessment(false)}
                disabled={saving}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Draft'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Step 1: Template Selection */}
        {currentStep === 1 && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Create New Assessment</h1>
              <p className="text-gray-600 text-lg">
                Choose a template or start from scratch to build your assessment
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {ASSESSMENT_TEMPLATES.map(template => (
                <div
                  key={template.id}
                  onClick={() => selectTemplate(template)}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${template.color} flex items-center justify-center text-xl`}>
                      {template.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {template.name}
                      </h3>
                      <p className="text-gray-600 text-sm">{template.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {template.questionTypes.map((type, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        {QUESTION_TYPES.find(t => t.type === type)?.label}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <button
                onClick={() => setCurrentStep(2)}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Start from scratch instead →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Assessment Setup */}
        {currentStep === 2 && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Assessment Information</h2>
              
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assessment Title</label>
                  <input
                    type="text"
                    value={assessment.title}
                    onChange={(e) => setAssessment(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    placeholder="Enter assessment title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={assessment.description}
                    onChange={(e) => setAssessment(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Describe what this assessment will measure"
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                      value={assessment.category}
                      onChange={(e) => setAssessment(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select category</option>
                      <option value="math">Mathematics</option>
                      <option value="science">Science</option>
                      <option value="geography">Geography</option>
                      <option value="language">Language</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Duration (minutes)</label>
                    <input
                      type="number"
                      value={assessment.duration}
                      onChange={(e) => setAssessment(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Passing Score (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={assessment.passingScore}
                      onChange={(e) => setAssessment(prev => ({ ...prev, passingScore: parseInt(e.target.value) || 0 }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Continue to Questions →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Question Builder */}
        {currentStep === 3 && (
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Build Your Assessment</h2>
              <div className="text-sm text-gray-600">
                Total Points: {assessment.questions.reduce((sum, q) => sum + q.points, 0)}
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Question Types Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-24">
                  <h3 className="font-semibold text-gray-900 mb-4">Add Question</h3>
                  
                  <div className="space-y-2">
                    {QUESTION_TYPES.map(qType => (
                      <button
                        key={qType.type}
                        onClick={() => addQuestion(qType.type)}
                        className="w-full flex items-center gap-3 p-3 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group"
                      >
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                          <qType.icon className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 text-sm">{qType.label}</div>
                          <div className="text-xs text-gray-500 line-clamp-1">{qType.description}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-3">Assessment Settings</h4>
                    <div className="space-y-3">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={assessment.settings.shuffleQuestions}
                          onChange={(e) => setAssessment(prev => ({
                            ...prev,
                            settings: { ...prev.settings, shuffleQuestions: e.target.checked }
                          }))}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">Shuffle questions</span>
                      </label>
                      
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={assessment.settings.showResults}
                          onChange={(e) => setAssessment(prev => ({
                            ...prev,
                            settings: { ...prev.settings, showResults: e.target.checked }
                          }))}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">Show results immediately</span>
                      </label>
                      
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={assessment.settings.allowReview}
                          onChange={(e) => setAssessment(prev => ({
                            ...prev,
                            settings: { ...prev.settings, allowReview: e.target.checked }
                          }))}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">Allow review after completion</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Main Editor Area */}
              <div className="lg:col-span-3">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  {/* Question List */}
                  <div className="xl:col-span-1">
                    <QuestionList />
                  </div>
                  
                  {/* Question Editor */}
                  <div className="xl:col-span-2">
                    {activeQuestion ? (
                      <QuestionEditor 
                        question={assessment.questions.find(q => q.id === activeQuestion)} 
                      />
                    ) : assessment.questions.length > 0 ? (
                      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                        <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Question</h3>
                        <p className="text-gray-600">Choose a question from the list to edit it</p>
                      </div>
                    ) : (
                      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Plus className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">No questions yet</h3>
                        <p className="text-gray-600 mb-6">
                          Start building your assessment by adding questions from the sidebar
                        </p>
                        <button
                          onClick={() => addQuestion('multiple_choice')}
                          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Add Your First Question
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Back to Setup
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Review & Publish →
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Review & Publish */}
        {currentStep === 4 && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Your Assessment</h2>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Assessment Details</h3>
                    <dl className="space-y-2">
                      <div>
                        <dt className="text-sm text-gray-600">Title</dt>
                        <dd className="font-medium">{assessment.title || 'Not set'}</dd>
                      </div>
                      <div>
                        <dt className="text-sm text-gray-600">Category</dt>
                        <dd className="font-medium capitalize">{assessment.category || 'Not set'}</dd>
                      </div>
                      <div>
                        <dt className="text-sm text-gray-600">Duration</dt>
                        <dd className="font-medium">{assessment.duration} minutes</dd>
                      </div>
                    </dl>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Scoring</h3>
                    <dl className="space-y-2">
                      <div>
                        <dt className="text-sm text-gray-600">Total Questions</dt>
                        <dd className="font-medium">{assessment.questions.length}</dd>
                      </div>
                      <div>
                        <dt className="text-sm text-gray-600">Total Points</dt>
                        <dd className="font-medium">
                          {assessment.questions.reduce((sum, q) => sum + q.points, 0)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm text-gray-600">Passing Score</dt>
                        <dd className="font-medium">{assessment.passingScore}%</dd>
                      </div>
                    </dl>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
                  <p className="text-gray-700">{assessment.description || 'No description provided'}</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Question Summary</h3>
                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                    {assessment.questions.slice(0, 3).map((q, index) => (
                      <div key={index} className="flex items-center gap-3 py-2">
                        <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                          <span className="text-xs font-medium text-blue-600">{index + 1}</span>
                        </div>
                        <span className="capitalize text-sm text-gray-700 line-clamp-1">
                          {q.question || 'Untitled question'}
                        </span>
                        <span className="text-xs text-gray-500 ml-auto">{q.points} pts</span>
                      </div>
                    ))}
                    {assessment.questions.length > 3 && (
                      <div className="text-sm text-gray-500 mt-2">
                        +{assessment.questions.length - 3} more questions
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between">
              <button
                onClick={() => setCurrentStep(3)}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Back to Questions
              </button>
              
              <div className="flex gap-3">
                <button
                  onClick={() => saveAssessment(false)}
                  disabled={saving}
                  className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save as Draft'}
                </button>
                <button
                  onClick={() => saveAssessment(true)}
                  disabled={saving}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  {saving ? 'Publishing...' : 'Publish Assessment'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AssessmentCreator;
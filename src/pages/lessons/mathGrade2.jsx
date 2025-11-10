import React, { useEffect, useRef, useState } from "react";
import {
  Calculator,
  Grid,
  Ruler,
  CheckCircle,
  Star,
  Trophy,
  RotateCcw,
  Download,
  Target,
  Clock,
  Award,
  Zap,
  Brain,
  X,
  Volume2,
  Divide,
  BookOpen,
  Edit3,
  AlertCircle,
  Play,
  Pause,
  SkipForward,
  HelpCircle,
  Lightbulb,
  ChevronRight,
  ChevronLeft,
  School,
  Users,
  Sparkles,
} from "lucide-react";

/* -----------------------------------------
   EXPANDED PROBLEMS DATA
   ----------------------------------------- */
const problemsByLevel = {
  addition: {
    easy: [
      { id: 1, question: "5 + 3 = ?", answer: 8, options: [7, 8, 9, 6], viz: "Add 5 🍎 and 3 🍎", explanation: "When we add 5 and 3, we combine them to make 8. Count: 5...6,7,8!" },
      { id: 2, question: "7 + 2 = ?", answer: 9, options: [8, 9, 10, 11], viz: "Add 7 ⭐ and 2 ⭐", explanation: "7 plus 2 equals 9. Start from 7 and count up 2 more: 8,9!" },
      // ... keep existing problems but add explanations
    ],
    // ... rest of the levels
  },
  // ... other operations (same structure but add explanations)
};

/* -----------------------------------------
   LESSON CONTENT FOR EACH TOPIC
   ----------------------------------------- */
const lessonContent = {
  addition: {
    title: "Learning Addition",
    steps: [
      {
        title: "What is Addition?",
        content: "Addition is combining two or more numbers to find the total. Think of it as putting groups together!",
        example: "If you have 2 cookies 🍪 and get 3 more 🍪, you now have 5 cookies total.",
        visual: "2 🍪 + 3 🍪 = 5 🍪",
        tips: ["Start with the bigger number and count up", "Use your fingers to help count"]
      },
      {
        title: "Counting On Strategy",
        content: "Start with the larger number and count up the smaller number.",
        example: "For 6 + 3: Start at 6, then count 7, 8, 9. The answer is 9!",
        visual: "6 → 7 → 8 → 9",
        tips: ["Always start with the bigger number", "Use number lines in your mind"]
      },
      {
        title: "Making Groups of 10",
        content: "Look for numbers that make 10 together. This makes adding easier!",
        example: "8 + 4 = ? Think: 8 + 2 = 10, then 2 more makes 12",
        visual: "8 + 4 = (8 + 2) + 2 = 10 + 2 = 12",
        tips: ["Memorize number pairs that make 10", "Break numbers into friendly parts"]
      }
    ]
  },
  subtraction: {
    title: "Learning Subtraction",
    steps: [
      {
        title: "What is Subtraction?",
        content: "Subtraction is taking away from a group to find what's left.",
        example: "If you have 8 candies 🍬 and eat 3 🍬, you have 5 left.",
        visual: "8 🍬 - 3 🍬 = 5 🍬",
        tips: ["Think 'how many are left?'", "Cross out items to visualize"]
      },
      {
        title: "Counting Back Strategy",
        content: "Start with the total and count backwards.",
        example: "For 9 - 3: Start at 9, count back 3: 8, 7, 6. The answer is 6!",
        visual: "9 → 8 → 7 → 6",
        tips: ["Use your fingers to count back", "Say the numbers out loud"]
      }
    ]
  },
  multiplication: {
    title: "Learning Multiplication",
    steps: [
      {
        title: "What is Multiplication?",
        content: "Multiplication is repeated addition. It means equal groups.",
        example: "3 × 4 means 3 groups of 4: 4 + 4 + 4 = 12",
        visual: "🍎🍎🍎🍎 + 🍎🍎🍎🍎 + 🍎🍎🍎🍎 = 12 🍎",
        tips: ["Think 'groups of'", "Multiplication is faster than repeated addition"]
      }
    ]
  },
  division: {
    title: "Learning Division",
    steps: [
      {
        title: "What is Division?",
        content: "Division is sharing equally into groups.",
        example: "12 ÷ 3 means sharing 12 items among 3 friends equally.",
        visual: "12 🍪 ÷ 3 = 4 🍪 each",
        tips: ["Think 'how many in each group?'", "Make equal groups"]
      }
    ]
  },
  shapes: {
    title: "Learning About Shapes",
    steps: [
      {
        title: "2D Shapes - Flat Shapes",
        content: "2D shapes are flat with no thickness. They have sides and corners.",
        example: "A square has 4 equal sides and 4 corners.",
        visual: "Square: 4 equal sides, 4 right angles",
        tips: ["Count the sides and corners", "Look for equal sides"]
      }
    ]
  }
};

/* ---------------------------
   MAIN COMPONENT WITH INTERACTIVE LESSONS
   --------------------------- */
const MathematicalActivities = () => {
  const [currentActivity, setCurrentActivity] = useState("addition");
  const [level, setLevel] = useState("easy");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameActive, setGameActive] = useState(false);
  const [problems, setProblems] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [streak, setStreak] = useState(0);
  const [singleMode, setSingleMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [roundSize, setRoundSize] = useState(4);

  // NEW STATES FOR INTERACTIVE LESSONS
  const [showLesson, setShowLesson] = useState(false);
  const [currentLessonStep, setCurrentLessonStep] = useState(0);
  const [teacherMode, setTeacherMode] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [learningPath, setLearningPath] = useState([]);

  // audio refs
  const correctSoundRef = useRef(null);
  const wrongSoundRef = useRef(null);
  const levelUpSoundRef = useRef(null);
  const synthRef = useRef(null);

  const timerRef = useRef(null);

  useEffect(() => {
    if (synthRef.current === null) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  // Load problems when activity or level changes
  useEffect(() => {
    const loadProblems = () => {
      const activityData = problemsByLevel[currentActivity];
      if (!activityData) {
        setProblems([]);
        return;
      }
      const arr = Array.isArray(activityData) ? activityData : activityData[level] || activityData["easy"];
      const shuffled = arr.slice().sort(() => Math.random() - 0.5);
      setProblems(shuffled);
    };

    loadProblems();
    setGameActive(false);
    setShowResultsModal(false);
    setUserAnswers({});
    setScore(0);
    setStreak(0);
    setTimeLeft(60);
    setCurrentIndex(0);
    clearTimeout(timerRef.current);
  }, [currentActivity, level]);

  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && gameActive) {
      endGame();
    }
    return () => clearTimeout(timerRef.current);
  }, [gameActive, timeLeft]);

  // NEW FUNCTIONS FOR INTERACTIVE LEARNING
  const startLesson = () => {
    setShowLesson(true);
    setCurrentLessonStep(0);
    setShowHint(false);
  };

  const nextLessonStep = () => {
    if (currentLessonStep < lessonContent[currentActivity]?.steps.length - 1) {
      setCurrentLessonStep(prev => prev + 1);
    } else {
      // End of lesson, start practice
      setShowLesson(false);
      startGame();
    }
  };

  const previousLessonStep = () => {
    if (currentLessonStep > 0) {
      setCurrentLessonStep(prev => prev - 1);
    }
  };

  const startGame = () => {
    setGameActive(true);
    setTimeLeft(60);
    setScore(0);
    setStreak(0);
    setUserAnswers({});
    setShowResultsModal(false);
    setCurrentIndex(0);
    setShowHint(false);
  };

  const endGame = () => {
    setGameActive(false);
    setShowResultsModal(true);
    safePlay(levelUpSoundRef);
  };

  const safePlay = (ref) => {
    try {
      ref.current?.play?.();
    } catch (e) {
      console.warn("sound play prevented", e);
    }
  };

  const speakText = (text) => {
    if (synthRef.current && synthRef.current.speaking) {
      synthRef.current.cancel();
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 1.1;
    if (synthRef.current) {
      synthRef.current.speak(utterance);
    }
  };

  const handleAnswer = (problemId, selectedAnswer, correctAnswer) => {
    if (!gameActive || userAnswers[problemId]) return;

    const isCorrect = selectedAnswer === correctAnswer;
    setUserAnswers((prev) => ({ ...prev, [problemId]: { selected: selectedAnswer, correct: isCorrect } }));

    if (isCorrect) {
      setScore((s) => s + 10 + Math.min(streak, 10));
      setStreak((st) => st + 1);
      safePlay(correctSoundRef);
    } else {
      setStreak(0);
      safePlay(wrongSoundRef);
      
      // In teacher mode, show explanation after wrong answer
      if (teacherMode) {
        const problem = problems.find(p => p.id === problemId);
        if (problem?.explanation) {
          setTimeout(() => {
            speakText(`Remember: ${problem.explanation}`);
          }, 500);
        }
      }
    }

    if (singleMode) {
      setTimeout(() => {
        setCurrentIndex((idx) => {
          const next = idx + 1;
          if (next >= Math.min(roundSize, problems.length)) {
            endGame();
            return idx;
          }
          return next;
        });
      }, 450);
    } else {
      const answeredCount = Object.keys(userAnswers).length + 1;
      if (answeredCount >= Math.min(roundSize, problems.length)) {
        setTimeout(endGame, 300);
      }
    }
  };

  const calculateGrade = () => {
    const total = Math.min(roundSize, problems.length);
    if (total === 0) return 0;
    const correctAnswers = Object.values(userAnswers).filter((ans) => ans.correct).length;
    return Math.round((correctAnswers / total) * 100);
  };

  const getGradeMessage = () => {
    const percentage = calculateGrade();
    if (percentage >= 90) return "Math Genius! 🎯";
    if (percentage >= 70) return "Great Job! 🌟";
    if (percentage >= 50) return "Good Work! 👍";
    return "Keep Practicing! 💪";
  };

  const generateVisuals = (vizString, questionType) => {
    if (!vizString) return null;

    if (questionType === "patterns") {
      const parts = vizString.split(" ");
      return (
        <div className="flex flex-wrap justify-center gap-2">
          {parts.map((part, i) => (
            <span key={i} className="text-2xl">
              {part === "___" ? "?" : Array.from({ length: parseInt(part) || 0 }).map((_, j) => <span key={j}>{parts[1]}</span>)} {part}
            </span>
          ))}
        </div>
      );
    }

    const nums = vizString.match(/\d+/g) || [];
    const iconMatch = vizString.match(/[^\w\s.,]/) || "🔵";
    const icon = iconMatch[0] || "🔵";

    let total = 0, op1 = 0, op2 = 1;
    if (nums.length >= 1) op1 = parseInt(nums[0], 10);
    if (nums.length >= 2) op2 = parseInt(nums[1], 10);

    if (vizString.startsWith("Add")) {
      total = op1 + op2;
      return (
        <div className="flex items-center justify-center gap-4">
          <div className="flex gap-1 text-2xl">{Array.from({ length: op1 }).map((_, j) => <span key={j}>{icon}</span>)}</div>
          <span className="text-2xl">+</span>
          <div className="flex gap-1 text-2xl">{Array.from({ length: op2 }).map((_, j) => <span key={j}>{icon}</span>)}</div>
          <span className="text-2xl">=</span>
          <div className="flex gap-1 text-2xl text-green-600 font-bold">
            {Array.from({ length: total }).map((_, j) => <span key={j}>{icon}</span>)}
          </div>
        </div>
      );
    } else if (vizString.startsWith("Subtract")) {
      total = op1;
      const subtract = op2;
      return (
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-1 text-2xl justify-center">
            {Array.from({ length: total }).map((_, j) => (
              <span key={j} className={j >= total - subtract ? "line-through text-red-500 opacity-50" : ""}>{icon}</span>
            ))}
          </div>
          <div className="text-sm text-gray-600">
            Start with {total}, take away {subtract}, leaves {total - subtract}
          </div>
        </div>
      );
    } else if (vizString.startsWith("Share")) {
      total = op1;
      const groups = op2;
      const itemsPerGroup = Math.floor(total / groups);
      const safeGroups = Math.max(1, Math.min(groups, 10));
      return (
        <div className="flex flex-col items-center gap-4">
          <div className="text-sm text-gray-600 mb-2">Sharing {total} items into {groups} equal groups</div>
          <div className="flex flex-wrap justify-center gap-4">
            {Array.from({ length: safeGroups }).map((_, i) => (
              <div key={i} className="flex flex-col items-center p-2 border-2 border-dashed border-blue-300 rounded-lg min-w-[80px]">
                <div className="flex gap-1 text-2xl">
                  {Array.from({ length: itemsPerGroup }).map((__, j) => <span key={j}>{icon}</span>)}
                </div>
                <div className="text-xs text-gray-600 mt-2">{itemsPerGroup} each</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  const answeredCount = Object.keys(userAnswers).length;

  // Get current lesson if available
  const currentLesson = lessonContent[currentActivity];
  const currentStep = currentLesson?.steps[currentLessonStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-8 font-sans">
      {/* Sounds */}
      <audio ref={correctSoundRef} src="/sounds/correct.mp3" preload="auto" />
      <audio ref={wrongSoundRef} src="/sounds/wrong.mp3" preload="auto" />
      <audio ref={levelUpSoundRef} src="/sounds/level-up.mp3" preload="auto" />

      {/* Header */}
      <header className="text-center mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-2 flex items-center justify-center gap-3">
          <School className="w-8 h-8" />
          Grade 2 Math Adventure
          <Sparkles className="w-8 h-8" />
        </h1>
        <p className="text-blue-600">Learn math concepts step by step with interactive lessons!</p>
      </header>

      {/* INTERACTIVE LESSON MODAL */}
      {showLesson && currentStep && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-blue-800">{currentLesson.title}</h2>
              <button 
                onClick={() => setShowLesson(false)} 
                className="text-gray-500 hover:text-gray-800"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Progress indicator */}
            <div className="flex justify-between items-center mb-6">
              <div className="text-sm text-gray-600">
                Step {currentLessonStep + 1} of {currentLesson.steps.length}
              </div>
              <div className="flex gap-1">
                {currentLesson.steps.map((_, index) => (
                  <div 
                    key={index}
                    className={`w-3 h-3 rounded-full ${
                      index === currentLessonStep ? 'bg-blue-600' : 
                      index < currentLessonStep ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Lesson Content */}
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  {currentStep.title}
                </h3>
                <p className="text-gray-700 mb-3">{currentStep.content}</p>
                
                {currentStep.example && (
                  <div className="bg-white p-3 rounded border-l-4 border-blue-500">
                    <strong className="text-blue-700">Example:</strong> 
                    <p className="mt-1">{currentStep.example}</p>
                  </div>
                )}
              </div>

              {currentStep.visual && (
                <div className="bg-yellow-50 p-4 rounded-lg text-center text-2xl">
                  {currentStep.visual}
                </div>
              )}

              {currentStep.tips && (
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4" />
                    Helpful Tips:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-green-700">
                    {currentStep.tips.map((tip, index) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <button
                onClick={previousLessonStep}
                disabled={currentLessonStep === 0}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                  currentLessonStep === 0 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <button
                onClick={nextLessonStep}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                {currentLessonStep === currentLesson.steps.length - 1 ? 'Start Practice' : 'Next'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      <section className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <nav className="flex flex-wrap gap-2">
            {[
              { id: "addition", name: "Addition", Icon: Grid },
              { id: "subtraction", name: "Subtraction", Icon: Grid },
              { id: "multiplication", name: "Multiplication", Icon: Grid },
              { id: "division", name: "Division", Icon: Divide },
              { id: "shapes", name: "Shapes", Icon: Star },
              { id: "patterns", name: "Patterns", Icon: Zap },
              { id: "wordproblems", name: "Word Problems", Icon: BookOpen },
            ].map((activity) => (
              <button
                key={activity.id}
                onClick={() => setCurrentActivity(activity.id)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  currentActivity === activity.id ? "bg-blue-700 text-white shadow" : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                } flex items-center gap-2`}
                aria-pressed={currentActivity === activity.id}
              >
                <activity.Icon className="w-5 h-5" />
                {activity.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {["addition", "subtraction", "multiplication", "division"].includes(currentActivity) && (
              <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-lg">
                {["easy", "medium", "hard"].map((l) => (
                  <button
                    key={l}
                    onClick={() => setLevel(l)}
                    className={`px-3 py-1 rounded-md font-semibold transition ${level === l ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-lg">
              <label className="text-sm text-gray-600">Round</label>
              <select value={roundSize} onChange={(e) => setRoundSize(Number(e.target.value))} className="px-2 py-1 rounded-md">
                {[3, 4, 5, 6, 8, 10].map((n) => <option key={n} value={n}>{n} problems</option>)}
              </select>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input 
                type="checkbox" 
                checked={teacherMode} 
                onChange={(e) => setTeacherMode(e.target.checked)} 
              />
              Teacher Mode
            </label>

            {!gameActive ? (
              <div className="flex gap-2">
                {currentLesson && (
                  <button 
                    onClick={startLesson} 
                    className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
                  >
                    <School className="w-4 h-4" /> Learn First
                  </button>
                )}
                <button 
                  onClick={startGame} 
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
                >
                  <Target className="w-4 h-4" /> Practice
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="text-sm text-gray-700 px-3 py-2 bg-gray-100 rounded-lg">Score: <strong>{score}</strong></div>
                <div className="text-sm text-gray-700 px-3 py-2 bg-gray-100 rounded-lg">Time: <strong>{timeLeft}s</strong></div>
                <div className="text-sm text-gray-700 px-3 py-2 bg-gray-100 rounded-lg">Streak: <strong>{streak}</strong></div>
                {teacherMode && (
                  <button 
                    onClick={() => setShowHint(!showHint)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg text-sm flex items-center gap-1"
                  >
                    <HelpCircle className="w-4 h-4" /> Hint
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main game area */}
      <main className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-6">
          {!gameActive && !showResultsModal && !showLesson && (
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold text-blue-800 mb-2 capitalize">{currentActivity}</h2>
              <p className="text-gray-600 mb-6">
                {currentLesson 
                  ? "Start with the lesson to learn the concept, then practice with fun problems!" 
                  : "Ready to practice your math skills? Use number keys 1–4 to answer quickly!"}
              </p>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg flex flex-col items-center">
                  <School className="w-8 h-8 text-blue-600 mb-2" />
                  <div className="font-semibold">Learn Concepts</div>
                  <div className="text-sm text-gray-600">Step-by-step lessons</div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg flex flex-col items-center">
                  <Target className="w-8 h-8 text-green-600 mb-2" />
                  <div className="font-semibold">Practice Skills</div>
                  <div className="text-sm text-gray-600">{roundSize} problems per round</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg flex flex-col items-center">
                  <Award className="w-8 h-8 text-purple-600 mb-2" />
                  <div className="font-semibold">Earn Rewards</div>
                  <div className="text-sm text-gray-600">Points and streaks</div>
                </div>
              </div>
            </div>
          )}

          {gameActive && (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="text-sm text-gray-600">Problems answered: {answeredCount}/{Math.min(roundSize, problems.length)}</div>
                <div className="w-1/3">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-2 bg-gradient-to-r from-green-400 to-blue-600 transition-all"
                      style={{ width: `${(answeredCount / Math.min(roundSize, problems.length)) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* TEACHER HINT */}
              {showHint && teacherMode && (
                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-4 rounded">
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-800">Teacher's Tip:</h4>
                      <p className="text-yellow-700 text-sm">
                        {currentActivity === 'addition' && "Remember to start with the bigger number and count up!"}
                        {currentActivity === 'subtraction' && "Think about what's left after taking away. Count backwards!"}
                        {currentActivity === 'multiplication' && "This means equal groups. How many in each group?"}
                        {currentActivity === 'division' && "This means sharing equally. How many in each group?"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {singleMode ? (
                (() => {
                  const pool = problems.slice(0, roundSize);
                  const problem = pool[currentIndex];
                  if (!problem) return <div>No problems available.</div>;
                  return (
                    <div className="p-4 rounded-lg border border-blue-100 bg-blue-50">
                      {problem.viz && <div className="mb-4">{generateVisuals(problem.viz, currentActivity)}</div>}
                      {problem.shape && (
                        <div className="flex justify-center mb-4">
                          {/* Shape rendering code remains the same */}
                        </div>
                      )}
                      <div className="flex items-center justify-center mb-4 gap-2">
                        <h3 className="text-xl font-semibold text-center">{problem.question}</h3>
                        <button
                          onClick={() => speakText(problem.question)}
                          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-all"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>
                      
                      {/* EXPLANATION IN TEACHER MODE */}
                      {teacherMode && problem.explanation && (
                        <div className="bg-blue-100 p-3 rounded-lg mb-4 text-sm text-blue-800">
                          💡 <strong>Remember:</strong> {problem.explanation}
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-3">
                        {problem.options.map((option, idx) => {
                          const uAns = userAnswers[problem.id];
                          const selected = uAns?.selected === option;
                          const correct = uAns?.correct;
                          return (
                            <button
                              key={idx}
                              onClick={() => handleAnswer(problem.id, option, problem.answer)}
                              disabled={!!uAns}
                              className={`p-4 rounded-lg font-semibold text-lg transition ${
                                uAns
                                  ? selected
                                    ? correct
                                      ? "bg-green-500 text-white scale-105 ring-4 ring-green-300"
                                      : "bg-red-500 text-white scale-105 ring-4 ring-red-300"
                                    : "bg-white border-2 border-gray-200 text-gray-700 opacity-60 cursor-not-allowed"
                                  : "bg-white border-2 border-blue-300 text-blue-700 hover:bg-blue-100"
                              }`}
                              aria-pressed={selected}
                            >
                              <span className="font-mono mr-2">{idx + 1}.</span> {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {problems.slice(0, roundSize).map((problem) => {
                    const uAns = userAnswers[problem.id];
                    return (
                      <div key={problem.id} className="bg-blue-50 p-5 rounded-xl border border-blue-100">
                        {problem.viz && <div className="mb-3">{generateVisuals(problem.viz, currentActivity)}</div>}
                        {problem.shape && (
                          <div className="flex justify-center mb-3">
                            {/* Shape rendering code remains the same */}
                          </div>
                        )}
                        <div className="flex items-center justify-center mb-3 gap-2">
                          <h3 className="text-lg font-bold text-center">{problem.question}</h3>
                          <button
                            onClick={() => speakText(problem.question)}
                            className="bg-blue-500 hover:bg-blue-600 text-white p-1 rounded-full transition-all"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* EXPLANATION IN TEACHER MODE */}
                        {teacherMode && problem.explanation && !uAns && (
                          <div className="bg-blue-100 p-2 rounded-lg mb-3 text-xs text-blue-800">
                            💡 {problem.explanation}
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-2">
                          {problem.options.map((option, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleAnswer(problem.id, option, problem.answer)}
                              disabled={!!uAns}
                              className={`px-3 py-2 rounded-md font-semibold transition ${
                                uAns
                                  ? uAns.selected === option
                                    ? uAns.correct
                                      ? "bg-green-500 text-white"
                                      : "bg-red-500 text-white"
                                    : "bg-white border border-gray-200 text-gray-700 opacity-60 cursor-not-allowed"
                                  : "bg-white border border-blue-200 text-blue-700 hover:bg-blue-100"
                              }`}
                            >
                              <span className="font-mono mr-2">{idx + 1}.</span>
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Results modal */}
      {showResultsModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full relative">
            <button onClick={() => setShowResultsModal(false)} className="absolute right-4 top-4 text-gray-500 hover:text-gray-800">
              <X />
            </button>
            <h3 className="text-2xl font-bold text-blue-800 mb-2">Round Complete</h3>
            <p className="text-lg mb-4">{getGradeMessage()}</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{calculateGrade()}%</div>
                <div className="text-sm text-gray-600">Accuracy</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{score}</div>
                <div className="text-sm text-gray-600">Points</div>
              </div>
            </div>

            {/* LEARNING RECOMMENDATION */}
            {calculateGrade() < 70 && currentLesson && (
              <div className="bg-yellow-50 p-3 rounded-lg mb-4">
                <p className="text-yellow-800 text-sm">
                  <strong>Learning Tip:</strong> Try the lesson again to strengthen your understanding!
                </p>
              </div>
            )}

            <div className="flex gap-3 justify-center">
              {currentLesson && (
                <button 
                  onClick={() => { setShowResultsModal(false); startLesson(); }} 
                  className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <School className="w-4 h-4" /> Review Lesson
                </button>
              )}
              <button 
                onClick={() => { setShowResultsModal(false); startGame(); }} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Practice Again
              </button>
              {calculateGrade() >= 70 && (
                <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                  <Download className="w-4 h-4" /> Certificate
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer tips */}
      <footer className="max-w-4xl mx-auto mt-8 bg-white rounded-2xl shadow-lg p-6">
        <h4 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
          <Award className="w-5 h-5 text-purple-500" /> Learning Journey
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-50 rounded-lg">
            <h5 className="font-semibold text-green-800">Learn → Practice → Master</h5>
            <p className="text-green-700 text-sm">Start with lessons, then practice, and keep going until you master each concept!</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <h5 className="font-semibold text-blue-800">Use Teacher Mode</h5>
            <p className="text-blue-700 text-sm">Turn on Teacher Mode for extra hints and explanations.</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h5 className="font-semibold text-purple-800">Step by Step</h5>
            <p className="text-purple-700 text-sm">Each lesson breaks down concepts into easy-to-understand steps.</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <h5 className="font-semibold text-orange-800">Visual Learning</h5>
            <p className="text-orange-700 text-sm">Use the visual examples to understand the math concepts better.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MathematicalActivities;
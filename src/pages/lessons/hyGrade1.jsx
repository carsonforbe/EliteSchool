import React, { useState, useEffect, useRef } from "react";
import {
  Smile,
  Heart,
  Apple,
  ShowerHead,
  BookOpen,
  CheckCircle,
  Play,
  Utensils,
  ThumbsUp,
  Volume2,
  Star,
  Trophy,
  RotateCcw,
  Download,
  Bed,
  Activity,
  GlassWater,
  Salad,
  Banana,
  Carrot,
  Egg,
  Fish,
  Milk,
  Cake,
} from "lucide-react";

const HygieneAndNutritionLesson = () => {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [storyPlaying, setStoryPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [score, setScore] = useState(0);
  const [completedSections, setCompletedSections] = useState([]);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [hygieneHabits, setHygieneHabits] = useState({});
  const [foodGroups, setFoodGroups] = useState({});
  const [mealPlanner, setMealPlanner] = useState({});
  const [celebrations, setCelebrations] = useState([]);
  const [waterIntake, setWaterIntake] = useState(0);

  const storyRef = useRef(null);
  const synthRef = useRef(null);

  // Initialize speech synthesis
  useEffect(() => {
    synthRef.current = window.speechSynthesis;
  }, []);

  // Sample videos for demo
  useEffect(() => {
    const sampleVideos = [
      {
        id: { videoId: "Lrlkg2Clq4Q" }, // Using a real, relevant video ID
        snippet: {
          title: "Healthy Habits for Kids - Washing Hands",
          thumbnails: {
            default: { url: "https://i.ytimg.com/vi/Lrlkg2Clq4Q/default.jpg" },
          },
        },
      },
      {
        id: { videoId: "0f_ec_7Y0jE" }, // Using a real, relevant video ID
        snippet: {
          title: "Nutrition for Children - Eating Healthy",
          thumbnails: {
            default: { url: "https://i.ytimg.com/vi/0f_ec_7Y0jE/default.jpg" },
          },
        },
      },
      {
        id: { videoId: "hDlgL-6s_0M" }, // Using a real, relevant video ID
        snippet: {
          title: "Brushing Teeth - Dental Hygiene for Kids",
          thumbnails: {
            default: { url: "https://i.ytimg.com/vi/hDlgL-6s_0M/default.jpg" },
          },
        },
      },
    ];

    setTimeout(() => {
      setVideos(sampleVideos);
      setLoading(false);
    }, 1500);
  }, []);

  // Multiple Health Stories in English
  const stories = [
    {
      title: "Health Day at School",
      text: [
        "Good morning, the students arrived at school with clean hands.",
        "Teacher Amina taught them the importance of washing hands before eating food.",
        "After the lesson, each child brought a fruit from home.",
        "They learned that fruits and vegetables help the body stay strong.",
        "They all sang the 'We Wash Our Hands!' song, celebrating good health.",
      ],
      vocab: [
        {
          word: "Wash",
          meaning: "To clean your hands with soap and water.",
          example: "We wash our hands before eating.",
        },
        {
          word: "Nutrition",
          meaning: "Healthy food that helps the body grow.",
          example: "Good nutrition includes fruits and vegetables.",
        },
        {
          word: "Vegetables",
          meaning: "Green foods that come from plants.",
          example: "Spinach and tomatoes are vegetables.",
        },
        {
          word: "Health",
          meaning: "The state of having a strong body without illness.",
          example: "Good health is important for our happiness.",
        },
      ],
      quiz: [
        {
          q: "What did Teacher Amina teach the students?",
          options: [
            "To play football",
            "To wash hands before eating",
            "To cook dinner",
          ],
          correct: "To wash hands before eating",
        },
        {
          q: "What helps the body stay strong?",
          options: ["Fruits and vegetables", "Oily food", "Sweets"],
          correct: "Fruits and vegetables",
        },
        {
          q: "What did the children do after the lesson?",
          options: [
            "They sang a health song",
            "They played games",
            "They ran home",
          ],
          correct: "They sang a health song",
        },
      ],
      healthTip:
        "Washing hands regularly prevents illnesses like colds and diarrhea.",
    },
    {
      title: "Happy Teeth Day",
      text: [
        "A dentist visited the school to teach the children.",
        "He showed them how to brush their teeth with a toothbrush and toothpaste.",
        "The children learned that sugar damages teeth and causes cavities.",
        "Each child was given a new toothbrush and toothpaste.",
        "From that day on, everyone had white and healthy teeth!",
      ],
      vocab: [
        {
          word: "Toothbrush",
          meaning: "A tool for cleaning teeth.",
          example: "Use your toothbrush every day.",
        },
        {
          word: "Toothpaste",
          meaning: "A paste used with a toothbrush to clean teeth.",
          example: "Toothpaste helps make teeth white.",
        },
        {
          word: "Sugar",
          meaning: "A sweet substance found in candy and drinks.",
          example: "Too much sugar affects teeth health.",
        },
        {
          word: "Dentist",
          meaning: "A doctor who treats diseases of the teeth.",
          example: "A dentist helps you have healthy teeth.",
        },
      ],
      quiz: [
        {
          q: "Who visited the school?",
          options: ["A dentist", "A teacher", "A village elder"],
          correct: "A dentist",
        },
        {
          q: "What did the children learn about sugar?",
          options: ["It brings happiness", "It damages teeth", "It gives energy"],
          correct: "It damages teeth",
        },
        {
          q: "What was each child given?",
          options: [
            "A toothbrush and toothpaste",
            "Sweets",
            "Books",
          ],
          correct: "A toothbrush and toothpaste",
        },
      ],
      healthTip:
        "Brush your teeth in the morning and at night for at least two minutes each time.",
    },
  ];

  // Food Groups Data
  const foodGroupsData = [
    {
      name: "Fruits",
      description: "Provide vitamins and minerals",
      examples: ["Apple", "Banana", "Orange", "Mango"],
      icon: "🍎",
      color: "text-red-500",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
    },
    {
      name: "Vegetables",
      description: "Provide various nutrients",
      examples: ["Carrot", "Spinach", "Tomato", "Cabbage"],
      icon: "🥦",
      color: "text-green-500",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
    },
    {
      name: "Carbohydrates",
      description: "Provide energy for the body",
      examples: ["Rice", "Bread", "Potato", "Maize"],
      icon: "🍞",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
    },
    {
      name: "Protein",
      description: "Builds muscles and tissues",
      examples: ["Egg", "Fish", "Chicken", "Beans"],
      icon: "🥚",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
    },
    {
      name: "Dairy",
      description: "Provides calcium for bones",
      examples: ["Milk", "Yogurt", "Cheese"],
      icon: "🥛",
      color: "text-blue-400",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
  ];

  // Daily Hygiene Checklist
  const hygieneChecklist = [
    {
      habit: "Wash hands before eating",
      frequency: "Always",
      icon: "🧼",
      importance: "Prevents germs",
    },
    {
      habit: "Brush teeth morning and night",
      frequency: "Twice daily",
      icon: "🦷",
      importance: "Prevents cavities",
    },
    {
      habit: "Take a bath daily",
      frequency: "Every day",
      icon: "🚿",
      importance: "Keeps skin clean",
    },
    {
      habit: "Drink 6-8 glasses of water",
      frequency: "Daily",
      icon: "💧",
      importance: "Hydrates body",
    },
    {
      habit: "Eat fruits and vegetables",
      frequency: "Every meal",
      icon: "🍎",
      importance: "Provides vitamins",
    },
    {
      habit: "Get enough sleep",
      frequency: "Nightly",
      icon: "😴",
      importance: "Restores energy",
    },
  ];

  // Healthy vs Unhealthy Foods
  const foodChoices = [
    {
      name: "Apple",
      type: "healthy",
      image: "🍎",
      reason: "Full of vitamins and fiber",
    },
    {
      name: "Carrot",
      type: "healthy",
      image: "🥕",
      reason: "Good for eyes and skin",
    },
    {
      name: "Fish",
      type: "healthy",
      image: "🐟",
      reason: "Brain food with omega-3",
    },
    {
      name: "Candy",
      type: "unhealthy",
      image: "🍬",
      reason: "Too much sugar hurts teeth",
    },
    {
      name: "Soda",
      type: "unhealthy",
      image: "🥤",
      reason: "Sugar drinks cause cavities",
    },
    {
      name: "Cake",
      type: "unhealthy",
      image: "🍰",
      reason: "Eat only sometimes as a treat",
    },
  ];

  // Meal Planning
  const mealTimes = [
    { time: "Breakfast", description: "Energy for the day", icon: "🌅" },
    { time: "Lunch", description: "Fuel for the afternoon", icon: "☀️" },
    { time: "Dinner", description: "Light meal before bed", icon: "🌙" },
    { time: "Snacks", description: "Healthy between meals", icon: "🍏" },
  ];

  const currentStory = stories[currentStoryIndex];

  const handleAnswer = (section, id, option, correct) => {
    setAnswers((prev) => ({
      ...prev,
      [section]: { ...prev[section], [id]: option },
    }));

    if (option === correct && !showResults) {
      setScore((prev) => prev + 1);
      if (Math.random() > 0.7) {
        setCelebrations((prev) => [...prev, { id: Date.now() }]);
        setTimeout(() => {
          setCelebrations((prev) => prev.filter((c) => c.id !== Date.now()));
        }, 2000);
      }
    }
  };

  const playStory = () => {
    if (synthRef.current && synthRef.current.speaking) {
      synthRef.current.cancel();
    }

    setStoryPlaying(true);
    const utterance = new SpeechSynthesisUtterance(currentStory.text.join(" "));
    utterance.rate = 0.8;
    utterance.pitch = 1.2;

    utterance.onend = () => setStoryPlaying(false);
    utterance.onerror = () => setStoryPlaying(false);

    if (synthRef.current) {
      synthRef.current.speak(utterance);
    }
  };

  const speakText = (text) => {
    if (synthRef.current && synthRef.current.speaking) {
      synthRef.current.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    if (synthRef.current) {
      synthRef.current.speak(utterance);
    }
  };

  const checkResults = () => {
    setShowResults(true);
    setCompletedSections([
      "story",
      "vocabulary",
      "quiz",
      "hygiene",
      "nutrition",
    ]);

    if (score >= 8) {
      setCelebrations((prev) => [...prev, { id: "final", type: "trophy" }]);
    }
  };

  const resetLesson = () => {
    setAnswers({});
    setShowResults(false);
    setScore(0);
    setCompletedSections([]);
    setHygieneHabits({});
    setFoodGroups({});
    setMealPlanner({});
    setWaterIntake(0);
    setCurrentStoryIndex(0);
    if (synthRef.current) {
      synthRef.current.cancel();
    }
  };

  const nextStory = () => {
    setCurrentStoryIndex((prev) => (prev + 1) % stories.length);
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setStoryPlaying(false);
  };

  const toggleHygieneHabit = (index) => {
    setHygieneHabits((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const toggleFoodGroup = (groupIndex) => {
    setFoodGroups((prev) => ({
      ...prev,
      [groupIndex]: !prev[groupIndex],
    }));
  };

  const handleFoodChoice = (foodIndex, choice) => {
    setAnswers((prev) => ({
      ...prev,
      foodChoices: { ...prev.foodChoices, [foodIndex]: choice },
    }));

    const correctChoice = foodChoices[foodIndex].type;
    if (choice === correctChoice && !showResults) {
      setScore((prev) => prev + 1);
    }
  };

  const addWater = () => {
    if (waterIntake < 8) {
      setWaterIntake((prev) => prev + 1);
      if (waterIntake >= 6) {
        setCelebrations((prev) => [...prev, { id: Date.now(), type: "water" }]);
        setTimeout(() => {
          setCelebrations((prev) => prev.filter((c) => c.id !== Date.now()));
        }, 2000);
      }
    }
  };

  const calculateScore = () => {
    const totalQuestions = currentStory.quiz.length + foodChoices.length;
    return Math.round((score / totalQuestions) * 100);
  };

  const downloadCertificate = () => {
    alert("Certificate downloaded! Congratulations on becoming a Health Hero!");
  };

  const getWaterMessage = () => {
    if (waterIntake < 3) return "Keep drinking more water!";
    if (waterIntake < 6) return "Good job! Almost there!";
    return "Excellent! You're well hydrated! 💧";
  };

  // --- JSX RENDER ---
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2E2B28] font-sans p-4 sm:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#E63946] flex items-center gap-3">
            <Heart className="w-7 h-7 text-[#E63946]" />
            Health Heroes: Hygiene & Nutrition
          </h1>
          <p className="text-[#E63946] mt-1">
            Learn about staying clean and eating healthy!
          </p>
        </div>
        <div className="flex items-center gap-4 bg-white p-3 rounded-lg shadow-sm">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="font-bold">Health Points: {score}</span>
          </div>
          {showResults && (
            <div className="text-sm px-2 py-1 bg-green-100 text-green-800 rounded">
              {calculateScore()}%
            </div>
          )}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          "all",
          "stories",
          "hygiene",
          "nutrition",
          "food",
          "habits",
          "videos",
        ].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg capitalize font-medium transition-colors ${
              activeTab === tab
                ? "bg-[#E63946] text-white"
                : "bg-white text-[#E63946] hover:bg-[#FFD6D0]"
            }`}
          >
            {tab === "all" ? "All Activities" : tab}
          </button>
        ))}
      </div>

      {/* Celebrations */}
      {celebrations.map((celebration) => (
        <div
          key={celebration.id}
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl z-50 animate-bounce"
        >
          {celebration.type === "trophy"
            ? "🏆"
            : celebration.type === "water"
            ? "💧"
            : "🎉"}
        </div>
      ))}

      {/* Story Navigation */}
      <div className="flex justify-between items-center mb-4 bg-white p-3 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold text-[#E63946]">
          Story: {currentStory.title}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentStoryIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentStoryIndex === 0}
            className="px-3 py-1 bg-gray-100 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={nextStory}
            disabled={currentStoryIndex === stories.length - 1}
            className="px-3 py-1 bg-[#E63946] text-white rounded disabled:opacity-50"
          >
            Next Story
          </button>
        </div>
      </div>

      {(activeTab === "all" || activeTab === "stories") && (
        <section
          className="mb-8 bg-white p-6 rounded-xl shadow-md"
          ref={storyRef}
        >
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Volume2 className="w-6 h-6 text-[#E63946]" />
            Story Time: "{currentStory.title}"
            {completedSections.includes("story") && (
              <CheckCircle className="w-5 h-5 text-green-500" />
            )}
          </h2>

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <p className="mb-4 text-[#5A321E]">
                Listen to this story about good health and healthy eating.
              </p>
              <button
                onClick={playStory}
                disabled={storyPlaying}
                className={`mb-6 px-5 py-3 rounded-lg font-semibold text-white flex items-center gap-2 ${
                  storyPlaying
                    ? "bg-gray-400"
                    : "bg-[#E63946] hover:bg-[#FF6B6B]"
                }`}
              >
                {storyPlaying ? (
                  <>🔊 Playing...</>
                ) : (
                  <>▶️ Listen to Story</>
                )}
              </button>

              <div className="space-y-4 text-[#5A321E] leading-relaxed border-l-4 border-[#FFD6D0] pl-4">
                {currentStory.text.map((line, i) => (
                  <p
                    key={i}
                    className="text-lg cursor-pointer hover:bg-red-50 p-2 rounded transition-colors"
                    onClick={() => speakText(line)}
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Health Tip */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Health Tip
                </h3>
                <p className="text-blue-700">{currentStory.healthTip}</p>
              </div>
            </div>

            {/* Story Illustration */}
            <div className="lg:w-1/3 bg-[#FFE5E0] p-4 rounded-lg border border-[#FFD6D0]">
              <div className="text-6xl text-center mb-4">
                {currentStoryIndex === 0 ? "🏫" : "🦷"}
              </div>
              <h3 className="font-bold text-[#E63946] mb-2">
                Draw the Story
              </h3>
              <p className="text-sm text-[#5A321E] mb-4">
                {currentStoryIndex === 0
                  ? "Draw children washing hands and eating healthy food!"
                  : "Draw the dentist teaching about brushing teeth!"}
              </p>
              <div className="bg-white p-3 rounded border-2 border-dashed border-gray-300 min-h-[150px] flex items-center justify-center text-gray-400">
                Drawing Area - Show healthy habits!
              </div>
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "stories") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#E63946]" />
            Health Vocabulary
            {completedSections.includes("vocabulary") && (
              <CheckCircle className="w-5 h-5 text-green-500" />
            )}
          </h2>
          <p className="mb-4 text-[#5A321E]">
            Learn these important health words. Click to hear the pronunciation!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentStory.vocab.map((v, i) => (
              <div
                key={i}
                className="p-4 bg-[#FFE5E0] border border-[#FFD6D0] rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                onClick={() => speakText(v.word)}
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="font-bold text-[#E63946] text-lg">{v.word}</p>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#E63946] text-white p-1 rounded">
                    🔊
                  </button>
                </div>
                <p className="text-[#5A321E] mb-2">{v.meaning}</p>
                <p className="text-[#E63946] text-sm italic">
                  Example: {v.example}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "hygiene") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <ShowerHead className="w-6 h-6 text-[#E63946]" />
            Daily Hygiene Checklist
            {completedSections.includes("hygiene") && (
              <CheckCircle className="w-5 h-5 text-green-500" />
            )}
          </h2>

          <p className="mb-4 text-[#5A321E]">
            Check off the healthy habits you practice every day!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {hygieneChecklist.map((habit, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                  hygieneHabits[i]
                    ? "bg-green-50 border-green-400 scale-105"
                    : "bg-white border-gray-200 hover:border-red-300"
                }`}
                onClick={() => toggleHygieneHabit(i)}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{habit.icon}</div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#E63946]">{habit.habit}</p>
                    <p className="text-sm text-gray-600">{habit.frequency}</p>
                    <p className="text-xs text-blue-600">{habit.importance}</p>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      hygieneHabits[i]
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {hygieneHabits[i] && "✓"}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Water Intake Tracker */}
          <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-4 flex items-center gap-2">
              <GlassWater className="w-5 h-5" />
              Water Intake Tracker
            </h3>
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">💧</div>
              <p className="font-medium text-blue-800">
                Glasses of Water Today: {waterIntake}/8
              </p>
              <div className="w-full bg-gray-200 rounded-full h-4 mt-2">
                <div
                  className="bg-blue-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${(waterIntake / 8) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm text-blue-600 mt-1">{getWaterMessage()}</p>
            </div>
            <button
              onClick={addWater}
              disabled={waterIntake >= 8}
              className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white py-2 rounded font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <GlassWater className="w-4 h-4" />
              {waterIntake >= 8 ? "Well Hydrated! 🌟" : "Add Glass of Water"}
            </button>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "nutrition") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Apple className="w-6 h-6 text-[#E63946]" />
            Food Groups
          </h2>

          <div className="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="font-semibold text-green-800 mb-2">
              Healthy Eating Tips:
            </h3>
            <ul className="text-green-700 text-sm space-y-1">
              <li>• Eat different colors of fruits and vegetables</li>
              <li>• Drink plenty of water instead of sugary drinks</li>
              <li>• Choose whole grains for energy</li>
              <li>• Eat protein for strong muscles</li>
              <li>• Enjoy dairy for strong bones</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {foodGroupsData.map((group, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                  foodGroups[i] ? "scale-105 shadow-lg" : "hover:shadow-md"
                } ${group.bgColor} ${group.borderColor}`}
                onClick={() => toggleFoodGroup(i)}
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">{group.icon}</div>
                  <h3 className={`font-bold text-lg mb-1 ${group.color}`}>
                    {group.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {group.description}
                  </p>
                  <div className="text-xs text-gray-500">
                    Examples: {group.examples.join(", ")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "food") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Salad className="w-6 h-6 text-[#E63946]" />
            Healthy vs Unhealthy Foods
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {foodChoices.map((food, i) => (
              <div
                key={i}
                className="p-4 bg-[#FFE5E0] rounded-lg border border-[#FFD6D0]"
              >
                <div className="text-3xl text-center mb-2">{food.image}</div>
                <h4 className="font-semibold text-[#E63946] text-center mb-3">
                  {food.name}
                </h4>

                <div className="flex gap-2 mb-3">
                  <button
                    onClick={() => handleFoodChoice(i, "healthy")}
                    className={`flex-1 p-2 rounded text-sm font-medium transition-all ${
                      answers.foodChoices?.[i] === "healthy"
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-green-200"
                    }`}
                  >
                    Healthy
                  </button>
                  <button
                    onClick={() => handleFoodChoice(i, "unhealthy")}
                    className={`flex-1 p-2 rounded text-sm font-medium transition-all ${
                      answers.foodChoices?.[i] === "unhealthy"
                        ? "bg-red-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-red-200"
                    }`}
                  >
                    Unhealthy
                  </button>
                </div>

                {showResults && (
                  <div
                    className={`text-xs p-2 rounded ${
                      answers.foodChoices?.[i] === food.type
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {answers.foodChoices?.[i] === food.type
                      ? "✅ Correct! "
                      : `❌ This food is ${food.type}. `}
                    {food.reason}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "habits") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Utensils className="w-6 h-6 text-[#E63946]" />
            Healthy Plate Activity
            {completedSections.includes("nutrition") && (
              <CheckCircle className="w-5 h-5 text-green-500" />
            )}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <p className="text-[#5A321E] mb-4">
                Create your perfect healthy plate! Include foods from different
                food groups.
              </p>

              <div className="mb-4 p-4 bg-[#FFE5E0] rounded-lg">
                <h3 className="font-semibold text-[#E63946] mb-2">
                  Plate Guidelines:
                </h3>
                <ul className="text-[#5A321E] text-sm space-y-1 list-disc list-inside">
                  <li>½ plate with fruits and vegetables</li>
                  <li>¼ plate with protein (fish, beans, eggs)</li>
                  <li>¼ plate with grains (rice, bread, ugali)</li>
                  <li>Include a glass of water or milk</li>
                </ul>
              </div>

              <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg h-48 flex items-center justify-center text-gray-400">
                Draw Your Healthy Plate Here!
              </div>

              <div className="flex gap-2 mt-3">
                <button className="px-4 py-2 bg-[#E63946] text-white rounded">
                  Save Plate
                </button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded">
                  Clear
                </button>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-800 mb-3">
                Meal Time Tips
              </h3>

              <div className="space-y-3 mb-4">
                {mealTimes.map((meal, i) => (
                  <div key={i} className="bg-white p-3 rounded border">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{meal.icon}</span>
                      <span className="font-medium text-green-800">
                        {meal.time}
                      </span>
                    </div>
                    <p className="text-green-700 text-sm">
                      {meal.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-white p-3 rounded border">
                <h4 className="font-medium text-green-800 mb-2">
                  Remember:
                </h4>
                <p className="text-green-700 text-xs">
                  Eat slowly, chew your food well, and stop when you're full.
                  Healthy eating helps you grow strong and stay energetic!
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Comprehension Quiz */}
      {(activeTab === "all" || activeTab === "stories") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-[#E63946]" />
            Story Comprehension
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentStory.quiz.map((q, i) => (
              <div
                key={i}
                className="p-4 bg-[#FFE5E0] rounded-lg border border-[#FFD6D0]"
              >
                <p className="font-semibold text-[#5A321E] mb-3 text-lg">
                  {i + 1}. {q.q}
                </p>
                <div className="space-y-2">
                  {q.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleAnswer("quiz", i, option, q.correct)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        answers.quiz?.[i] === option
                          ? "bg-[#FFD6D0] border-[#FF8A80] scale-[1.02]"
                          : "bg-white border-gray-200 hover:border-[#FF8A80]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {showResults && (
                  <p
                    className={`mt-3 text-sm font-medium ${
                      answers.quiz?.[i] === q.correct
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {answers.quiz?.[i] === q.correct
                      ? "✅ Correct! Great understanding!"
                      : `❌ Correct answer: ${q.correct}`}
                  </p>
                )}
              </div>
            ))}
          </div>

          {!showResults ? (
            <button
              onClick={checkResults}
              className="mt-6 bg-[#E63946] hover:bg-[#FF6B6B] text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Check My Answers
            </button>
          ) : (
            <div className="mt-6 flex flex-wrap gap-4 items-center">
              <button
                onClick={resetLesson}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold flex items-center gap-2"
              >
                <RotateCcw className="w-5 h-5" />
                Start Over
              </button>
              {calculateScore() >= 80 && (
                <button
                  onClick={downloadCertificate}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download Certificate
                </button>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default HygieneAndNutritionLesson;
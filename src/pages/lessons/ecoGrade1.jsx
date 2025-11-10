import React, { useState, useEffect, useRef } from "react";
import { Sun, CloudRain, Leaf, Users, BookOpen, Play, CheckCircle, Brush, Volume2, Star, Trophy, RotateCcw, Download, TreePine, Droplets, Recycle, Trash2, Sprout, Home, Cloud, Wind } from "lucide-react";

const EnvironmentalActivitiesLesson = () => {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [storyPlaying, setStoryPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [score, setScore] = useState(0);
  const [completedSections, setCompletedSections] = useState([]);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [ecoActions, setEcoActions] = useState({});
  const [recyclingAnswers, setRecyclingAnswers] = useState({});
  const [plantProgress, setPlantProgress] = useState(0);
  const [celebrations, setCelebrations] = useState([]);
  const [weatherData, setWeatherData] = useState(null);
  const [currentActivity, setCurrentActivity] = useState("story");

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
        id: { videoId: "dQw4w9WgXcQ" },
        snippet: {
          title: "Kids Protecting the Environment",
          thumbnails: { default: { url: "" } }
        }
      },
      {
        id: { videoId: "dQw4w9WgXcQ" },
        snippet: {
          title: "Planting Trees and Caring for Nature",
          thumbnails: { default: { url: "" } }
        }
      },
      {
        id: { videoId: "dQw4w9WgXcQ" },
        snippet: {
          title: "Recycling for a Better Planet",
          thumbnails: { default: { url: "" } }
        }
      }
    ];
    
    setTimeout(() => {
      setVideos(sampleVideos);
      setLoading(false);
    }, 1500);
  }, []);

  // Multiple Environmental Stories
  const stories = [
    {
      title: "The Village Fishermen's Day",
      text: [
        "One morning, the village children went to see the nearby lake.",
        "They saw many fish, birds flying in the sky, and trees swaying in the wind.",
        "Old Man Omari taught them that clean water and plants are important for all creatures.",
        "The children planted three trees near the lake to protect it from pollution.",
        "From that day on, they learned to love their environment."
      ],
      vocab: [
        { word: "Lake", meaning: "A large area of water surrounded by land.", example: "Lake Victoria is very large." },
        { word: "Plants", meaning: "Living things that grow in soil like trees and flowers.", example: "Plants give us oxygen to breathe." },
        { word: "Creatures", meaning: "Animals and people who live on Earth.", example: "All creatures need water and air." },
        { word: "Pollution", meaning: "Things that make the environment dirty.", example: "Throwing trash causes pollution." }
      ],
      quiz: [
        { q: "Where did the children go?", options: ["School", "The lake", "The forest"], correct: "The lake" },
        { q: "What did Old Man Omari teach them?", options: ["To play soccer", "To love clean water and plants", "To cook food"], correct: "To love clean water and plants" },
        { q: "What did the children do to help the environment?", options: ["Planted trees", "Burned trash", "Caught fish"], correct: "Planted trees" }
      ],
      environmentalTip: "Planting trees helps reduce air pollution and provides oxygen."
    },
    {
      title: "The Children's Garden",
      text: [
        "First grade students started their school garden.",
        "They prepared the soil and planted various vegetables.",
        "Every day they watered the plants and removed weeds.",
        "After a few weeks, the vegetables began to sprout.",
        "They were happy to eat vegetables they grew themselves!",
        "They discovered that farming is important for our food."
      ],
      vocab: [
        { word: "Farming", meaning: "Growing crops and raising animals for food.", example: "Farming is the foundation of our food." },
        { word: "Vegetables", meaning: "Plants that are eaten as food like tomatoes and cabbage.", example: "Vegetables are important for our health." },
        { word: "Cultivating", meaning: "Preparing land and growing crops.", example: "My father loves cultivating his farm." },
        { word: "Watering", meaning: "Giving water to plants so they can grow.", example: "We water our plants every morning." }
      ],
      quiz: [
        { q: "What did the children start?", options: ["A soccer game", "A garden", "A shop"], correct: "A garden" },
        { q: "What did they plant in the garden?", options: ["Vegetables", "Trees", "Flowers"], correct: "Vegetables" },
        { q: "What did they do every day?", options: ["Cultivated", "Watered", "Harvested"], correct: "Watered" }
      ],
      environmentalTip: "Growing vegetables at home helps reduce costs and ensures clean food."
    }
  ];

  // Recycling Activity
  const recyclingItems = [
    { name: "Plastic Bottle", category: "Recyclable", image: "🧴", facts: "Can be made into new bottles or clothing" },
    { name: "Banana Peel", category: "Compost", image: "🍌", facts: "Breaks down into natural fertilizer" },
    { name: "Newspaper", category: "Recyclable", image: "📰", facts: "Can be recycled into new paper products" },
    { name: "Battery", category: "Hazardous", image: "🔋", facts: "Needs special disposal - don't throw in regular trash" },
    { name: "Glass Jar", category: "Recyclable", image: "🫙", facts: "Can be melted and made into new glass items" },
    { name: "Food Wrapper", category: "Trash", image: "🍫", facts: "Often can't be recycled due to mixed materials" }
  ];

  // Eco-Friendly Actions
  const ecoActionsList = [
    { action: "Turn off lights when leaving room", impact: "Saves electricity", icon: "💡" },
    { action: "Use both sides of paper", impact: "Saves trees", icon: "📝" },
    { action: "Take shorter showers", impact: "Saves water", icon: "🚿" },
    { action: "Walk or bike instead of driving", impact: "Reduces air pollution", icon: "🚲" },
    { action: "Use reusable water bottle", impact: "Reduces plastic waste", icon: "💧" },
    { action: "Plant a tree or flower", impact: "Cleans the air", icon: "🌱" }
  ];

  // Weather Observation
  const weatherTypes = [
    { type: "Sunny", description: "Bright with lots of sunshine", icon: "☀️", activities: "Perfect for outdoor play and gardening" },
    { type: "Rainy", description: "Water falling from clouds", icon: "🌧️", activities: "Good for plants, indoor activities" },
    { type: "Cloudy", description: "Sky covered with clouds", icon: "☁️", activities: "Comfortable for walking and playing" },
    { type: "Windy", description: "Air moving quickly", icon: "💨", activities: "Great for flying kites" }
  ];

  const currentStory = stories[currentStoryIndex];

  const handleAnswer = (section, id, option, correct) => {
    setAnswers(prev => ({ 
      ...prev, 
      [section]: { ...prev[section], [id]: option } 
    }));
    
    if (option === correct && !showResults) {
      setScore(prev => prev + 1);
      if (Math.random() > 0.7) {
        setCelebrations(prev => [...prev, { id: Date.now() }]);
        setTimeout(() => {
          setCelebrations(prev => prev.filter(c => c.id !== Date.now()));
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
    setCompletedSections(["story", "vocabulary", "quiz", "recycling", "actions"]);
    
    if (score >= 8) {
      setCelebrations(prev => [...prev, { id: "final", type: "trophy" }]);
    }
  };

  const resetLesson = () => {
    setAnswers({});
    setShowResults(false);
    setScore(0);
    setCompletedSections([]);
    setEcoActions({});
    setRecyclingAnswers({});
    setPlantProgress(0);
    setCurrentStoryIndex(0);
    if (synthRef.current) {
      synthRef.current.cancel();
    }
  };

  const nextStory = () => {
    setCurrentStoryIndex(prev => (prev + 1) % stories.length);
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setStoryPlaying(false);
  };

  const toggleEcoAction = (index) => {
    setEcoActions(prev => ({ 
      ...prev, 
      [index]: !prev[index] 
    }));
  };

  const handleRecyclingAnswer = (itemIndex, category) => {
    setRecyclingAnswers(prev => ({ 
      ...prev, 
      [itemIndex]: category 
    }));
    
    const correctCategory = recyclingItems[itemIndex].category;
    if (category === correctCategory && !showResults) {
      setScore(prev => prev + 1);
    }
  };

  const waterPlant = () => {
    if (plantProgress < 100) {
      setPlantProgress(prev => Math.min(prev + 25, 100));
      if (plantProgress >= 75) {
        setCelebrations(prev => [...prev, { id: Date.now(), type: "plant" }]);
        setTimeout(() => {
          setCelebrations(prev => prev.filter(c => c.id !== Date.now()));
        }, 2000);
      }
    }
  };

  const calculateScore = () => {
    const totalQuestions = currentStory.quiz.length + recyclingItems.length;
    return Math.round((score / totalQuestions) * 100);
  };

  const downloadCertificate = () => {
    alert("Certificate downloaded! Congratulations on becoming an Eco-Hero!");
  };

  const getPlantStage = () => {
    if (plantProgress < 25) return { emoji: "🌱", stage: "Seed" };
    if (plantProgress < 50) return { emoji: "🌿", stage: "Sprout" };
    if (plantProgress < 75) return { emoji: "🪴", stage: "Young Plant" };
    return { emoji: "🌳", stage: "Mature Tree" };
  };

  const plantStage = getPlantStage();

  return (
    <div className="min-h-screen bg-[#F9FBF7] text-[#2E2B28] font-sans p-4 sm:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#3B5323] flex items-center gap-3">
            <Leaf className="w-7 h-7 text-[#5A8A2E]" /> 
            Environmental Explorers
          </h1>
          <p className="text-[#5A8A2E] mt-1">Discover nature, learn about our planet, and become eco-heroes!</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-3 rounded-lg shadow-sm">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="font-bold">Eco-Points: {score}</span>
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
        {["all", "stories", "science", "recycling", "actions", "weather", "art"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg capitalize font-medium transition-colors ${
              activeTab === tab 
                ? "bg-[#3B5323] text-white" 
                : "bg-white text-[#3B5323] hover:bg-[#CDE9A9]"
            }`}
          >
            {tab === "all" ? "All Activities" : tab}
          </button>
        ))}
      </div>

      {/* Celebrations */}
      {celebrations.map(celebration => (
        <div 
          key={celebration.id}
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl z-50 animate-bounce"
        >
          {celebration.type === "trophy" ? "🏆" : celebration.type === "plant" ? "🌻" : "🎉"}
        </div>
      ))}

      {/* Story Navigation */}
      <div className="flex justify-between items-center mb-4 bg-white p-3 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold text-[#3B5323]">
          Story: {currentStory.title}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentStoryIndex(prev => Math.max(0, prev - 1))}
            disabled={currentStoryIndex === 0}
            className="px-3 py-1 bg-gray-100 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={nextStory}
            disabled={currentStoryIndex === stories.length - 1}
            className="px-3 py-1 bg-[#3B5323] text-white rounded disabled:opacity-50"
          >
            Next Story
          </button>
        </div>
      </div>

      {(activeTab === "all" || activeTab === "stories") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md" ref={storyRef}>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Volume2 className="w-6 h-6 text-[#5A8A2E]" /> 
            Story Time: "{currentStory.title}"
            {completedSections.includes("story") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <p className="mb-4 text-[#4A4A4A]">
                Listen to this story about children who learned to protect their environment.
              </p>
              <button
                onClick={playStory}
                disabled={storyPlaying}
                className={`mb-6 px-5 py-3 rounded-lg font-semibold text-white flex items-center gap-2 ${
                  storyPlaying ? "bg-gray-400" : "bg-[#3B5323] hover:bg-[#5A8A2E]"
                }`}
              >
                {storyPlaying ? (
                  <>🔊 Playing...</>
                ) : (
                  <>▶️ Listen to Story</>
                )}
              </button>

              <div className="space-y-4 text-[#3B3B3B] leading-relaxed border-l-4 border-[#CDE9A9] pl-4">
                {currentStory.text.map((line, i) => (
                  <p 
                    key={i} 
                    className="text-lg cursor-pointer hover:bg-green-50 p-2 rounded transition-colors"
                    onClick={() => speakText(line)}
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Environmental Tip */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <h3 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <Leaf className="w-4 h-4" />
                  Environmental Tip
                </h3>
                <p className="text-green-700">{currentStory.environmentalTip}</p>
              </div>
            </div>

            {/* Story Illustration */}
            <div className="lg:w-1/3 bg-[#F2FAE9] p-4 rounded-lg border border-[#E0EFD4]">
              <div className="text-6xl text-center mb-4">
                {currentStoryIndex === 0 ? "🌊" : "🌿"}
              </div>
              <h3 className="font-bold text-[#3B5323] mb-2">Draw the Story</h3>
              <p className="text-sm text-[#4A4A4A] mb-4">
                {currentStoryIndex === 0 
                  ? "Draw the children planting trees by the lake!" 
                  : "Draw the school garden with growing vegetables!"}
              </p>
              <div className="bg-white p-3 rounded border-2 border-dashed border-gray-300 min-h-[150px] flex items-center justify-center text-gray-400">
                Drawing Area - Use your imagination!
              </div>
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "science") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#5A8A2E]" /> 
            Environmental Vocabulary
            {completedSections.includes("vocabulary") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          <p className="mb-4 text-[#4A4A4A]">Learn these important environmental words. Click to hear pronunciation!</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentStory.vocab.map((v, i) => (
              <div
                key={i}
                className="p-4 bg-[#F2FAE9] border border-[#E0EFD4] rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                onClick={() => speakText(v.word)}
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="font-bold text-[#3B5323] text-lg">{v.word}</p>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#3B5323] text-white p-1 rounded">
                    🔊
                  </button>
                </div>
                <p className="text-[#4A4A4A] mb-2">{v.meaning}</p>
                <p className="text-[#5A8A2E] text-sm italic">Example: {v.example}</p>
              </div>
            ))}
          </div>

          {/* Plant Growth Simulation */}
          <div className="mt-8 p-6 bg-[#F2FAE9] rounded-lg border border-[#E0EFD4]">
            <h3 className="font-semibold text-[#3B5323] mb-4 flex items-center gap-2">
              <Sprout className="w-5 h-5" />
              Plant Growth Simulation
            </h3>
            <div className="text-center mb-4">
              <div className="text-6xl mb-2">{plantStage.emoji}</div>
              <p className="font-medium text-[#3B5323]">{plantStage.stage}</p>
              <div className="w-full bg-gray-200 rounded-full h-4 mt-2">
                <div 
                  className="bg-green-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${plantProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">{plantProgress}% Grown</p>
            </div>
            <button
              onClick={waterPlant}
              disabled={plantProgress >= 100}
              className="w-full bg-[#3B5323] hover:bg-[#5A8A2E] disabled:bg-gray-400 text-white py-2 rounded font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <Droplets className="w-4 h-4" />
              {plantProgress >= 100 ? "Plant Fully Grown! 🌟" : "Water Plant"}
            </button>
            <p className="text-xs text-gray-600 mt-2 text-center">
              Water helps plants grow! In nature, plants need water, sunlight, and good soil.
            </p>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "recycling") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Recycle className="w-6 h-6 text-[#5A8A2E]" /> 
            Recycling Game
          </h2>
          
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-2">Recycling Rules:</h3>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>• <strong>Recyclable:</strong> Items that can be made into new things</li>
              <li>• <strong>Compost:</strong> Natural materials that become soil</li>
              <li>• <strong>Trash:</strong> Items that go to landfill</li>
              <li>• <strong>Hazardous:</strong> Dangerous items needing special care</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recyclingItems.map((item, i) => (
              <div key={i} className="p-4 bg-[#F2FAE9] rounded-lg border border-[#E0EFD4]">
                <div className="text-3xl text-center mb-2">{item.image}</div>
                <h4 className="font-semibold text-[#3B5323] text-center mb-3">{item.name}</h4>
                
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {["Recyclable", "Compost", "Trash", "Hazardous"].map(category => (
                    <button
                      key={category}
                      onClick={() => handleRecyclingAnswer(i, category)}
                      className={`p-2 rounded text-xs font-medium transition-all ${
                        recyclingAnswers[i] === category
                          ? category === "Recyclable" ? "bg-blue-500 text-white" :
                            category === "Compost" ? "bg-green-500 text-white" :
                            category === "Trash" ? "bg-gray-500 text-white" :
                            "bg-red-500 text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {showResults && (
                  <div className={`text-xs p-2 rounded ${
                    recyclingAnswers[i] === item.category 
                      ? "bg-green-100 text-green-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    {recyclingAnswers[i] === item.category 
                      ? "✅ Correct! " 
                      : `❌ This goes in: ${item.category}. `}
                    {item.facts}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "actions") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Star className="w-6 h-6 text-[#5A8A2E]" /> 
            Eco-Friendly Actions
            {completedSections.includes("actions") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          <p className="mb-4 text-[#4A4A4A]">
            Check off the eco-friendly actions you can do this week!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ecoActionsList.map((action, i) => (
              <div 
                key={i}
                className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                  ecoActions[i] 
                    ? "bg-green-50 border-green-400 scale-105" 
                    : "bg-white border-gray-200 hover:border-green-300"
                }`}
                onClick={() => toggleEcoAction(i)}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{action.icon}</div>
                  <div className="flex-1">
                    <p className="font-semibold text-[#3B5323]">{action.action}</p>
                    <p className="text-sm text-gray-600">{action.impact}</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    ecoActions[i] 
                      ? "bg-green-500 border-green-500 text-white" 
                      : "border-gray-300"
                  }`}>
                    {ecoActions[i] && "✓"}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <h3 className="font-semibold text-yellow-800 mb-2">Your Eco-Impact</h3>
            <p className="text-yellow-700 text-sm">
              You've completed {Object.values(ecoActions).filter(Boolean).length} of {ecoActionsList.length} actions! 
              Every small action helps our planet. 🌍
            </p>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "weather") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Cloud className="w-6 h-6 text-[#5A8A2E]" /> 
            Weather Watch
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {weatherTypes.map((weather, i) => (
              <div key={i} className="p-4 bg-[#F2FAE9] rounded-lg border border-[#E0EFD4] text-center">
                <div className="text-4xl mb-2">{weather.icon}</div>
                <h3 className="font-bold text-[#3B5323] mb-1">{weather.type}</h3>
                <p className="text-sm text-gray-600 mb-2">{weather.description}</p>
                <p className="text-xs text-[#5A8A2E]">{weather.activities}</p>
              </div>
            ))}
          </div>

          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-3">Today's Weather Observation</h3>
            <p className="text-blue-700 text-sm mb-3">
              Look outside your window! What do you see? Draw or write about today's weather:
            </p>
            <textarea 
              className="w-full h-24 p-3 border rounded-lg text-sm"
              placeholder="I see... The sky is... The temperature feels..."
            />
            <div className="flex gap-2 mt-2 text-sm">
              <button className="px-3 py-1 bg-blue-500 text-white rounded">Save Observation</button>
              <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded">Draw Weather</button>
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "art") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Brush className="w-6 h-6 text-[#5A8A2E]" /> 
            Nature Art Studio
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <p className="text-[#4A4A4A] mb-4">
                Create art inspired by nature! You can use real leaves, draw, or color.
              </p>
              
              <div className="mb-4 p-4 bg-[#F2FAE9] rounded-lg">
                <h3 className="font-semibold text-[#3B5323] mb-2">Art Project Ideas:</h3>
                <ul className="text-[#4A4A4A] text-sm space-y-1 list-disc list-inside">
                  <li>Leaf rubbing with crayons</li>
                  <li>Draw your favorite animal in its habitat</li>
                  <li>Create a collage with natural materials</li>
                  <li>Paint a landscape with trees and water</li>
                  <li>Make a bird feeder from recycled materials</li>
                </ul>
              </div>

              <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg h-48 flex items-center justify-center text-gray-400">
                Your Art Canvas - Be creative!
              </div>
              
              <div className="flex gap-2 mt-3">
                <button className="px-4 py-2 bg-[#3B5323] text-white rounded">Save Art</button>
                <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded">Clear</button>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-800 mb-3">Nature Colors</h3>
              <p className="text-green-700 text-sm mb-3">Look for these colors in nature:</p>
              
              <div className="grid grid-cols-2 gap-2 mb-4">
                {[
                  { color: "Green", example: "Leaves, grass" },
                  { color: "Blue", example: "Sky, water" },
                  { color: "Brown", example: "Tree trunks, soil" },
                  { color: "Yellow", example: "Sun, flowers" }
                ].map((item, i) => (
                  <div key={i} className="bg-white p-2 rounded border text-center">
                    <div className={`w-full h-4 rounded mb-1 ${
                      item.color === "Green" ? "bg-green-500" :
                      item.color === "Blue" ? "bg-blue-500" :
                      item.color === "Brown" ? "bg-yellow-800" :
                      "bg-yellow-400"
                    }`}></div>
                    <p className="text-xs font-medium">{item.color}</p>
                    <p className="text-xs text-gray-600">{item.example}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white p-3 rounded border">
                <h4 className="font-medium text-green-800 mb-2">Art from Nature:</h4>
                <p className="text-green-700 text-xs">
                  Many artists get inspiration from nature. You can use leaves, sticks, 
                  and flowers to create beautiful artwork!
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
            <CheckCircle className="w-6 h-6 text-[#5A8A2E]" /> 
            Story Comprehension
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentStory.quiz.map((q, i) => (
              <div key={i} className="p-4 bg-[#F2FAE9] rounded-lg border border-[#E0EFD4]">
                <p className="font-semibold text-[#3B5323] mb-3 text-lg">
                  {i + 1}. {q.q}
                </p>
                <div className="space-y-2">
                  {q.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleAnswer("quiz", i, option, q.correct)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        answers.quiz?.[i] === option
                          ? "bg-[#CDE9A9] border-[#9BC978] scale-[1.02]"
                          : "bg-white border-gray-200 hover:border-[#A5D16D]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {showResults && (
                  <p className={`mt-3 text-sm font-medium ${
                    answers.quiz?.[i] === q.correct ? "text-green-600" : "text-red-500"
                  }`}>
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
              className="mt-6 bg-[#3B5323] hover:bg-[#5A8A2E] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
            >
              <CheckCircle className="w-5 h-5" />
              Check All Answers
            </button>
          ) : (
            <div className="mt-6 text-center">
              <p className="text-green-600 font-semibold text-lg mb-4 flex items-center justify-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                Congratulations! You're an Environmental Hero! 🌍🌟
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={resetLesson}
                  className="bg-[#5A8A2E] hover:bg-[#3B5323] text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Try Again
                </button>
                <button
                  onClick={downloadCertificate}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Get Eco-Hero Certificate
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {(activeTab === "all" || activeTab === "stories") && (
        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Play className="w-6 h-6 text-[#5A8A2E]" /> 
            Watch & Learn
          </h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3B5323] mx-auto mb-4"></div>
              <p className="text-[#4A4A4A]">Loading educational videos...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, i) => (
                <div key={i} className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-gray-200">
                  <div className="bg-gray-200 h-40 flex items-center justify-center text-gray-400">
                    📺 Video {i + 1}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-[#3B5323] mb-2 line-clamp-2">
                      {video.snippet.title}
                    </h3>
                    <button className="w-full bg-[#3B5323] hover:bg-[#5A8A2E] text-white py-2 rounded font-semibold transition-colors">
                      Watch Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
            <h3 className="font-semibold text-orange-800 mb-2">Environmental Learning Tips</h3>
            <ul className="text-orange-700 text-sm space-y-1 list-disc list-inside">
              <li>Take a nature walk and observe plants and animals</li>
              <li>Start a small garden or plant something</li>
              <li>Practice recycling at home</li>
              <li>Learn about local wildlife and how to protect it</li>
            </ul>
          </div>
        </section>
      )}

      {/* Progress Summary */}
      {showResults && (
        <div className="mt-8 p-6 bg-white rounded-xl shadow-md">
          <h3 className="text-xl font-semibold text-[#3B5323] mb-4 text-center">Your Environmental Journey</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Story Learning", completed: completedSections.includes("story"), icon: "📚" },
              { name: "Vocabulary", completed: completedSections.includes("vocabulary"), icon: "📖" },
              { name: "Recycling", completed: completedSections.includes("recycling"), icon: "♻️" },
              { name: "Eco Actions", completed: completedSections.includes("actions"), icon: "🌱" }
            ].map((section, i) => (
              <div key={i} className="text-center p-4 bg-gray-50 rounded-lg border">
                <div className="text-2xl mb-2">{section.icon}</div>
                <div className={`w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center ${
                  section.completed ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-500"
                }`}>
                  {section.completed ? "✓" : "..."}
                </div>
                <p className="text-sm font-medium">{section.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default EnvironmentalActivitiesLesson;
import React, { useState, useEffect } from "react";
import { Calculator, Grid, Ruler, CheckCircle, Volume2, Star, Trophy, RotateCcw } from "lucide-react";

const FoundationalMathLesson = () => {
  const [selectedPattern, setSelectedPattern] = useState({});
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [completedSections, setCompletedSections] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [celebrations, setCelebrations] = useState([]);

  // --- Number Recognition ---
  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);
  const [countingItems, setCountingItems] = useState([]);
  const [countAnswer, setCountAnswer] = useState("");

  // --- Patterns ---
  const patterns = [
    { 
      id: 1, 
      sequence: "2, 4, 6, ?", 
      options: [7, 8, 10], 
      correct: 8,
      explanation: "This pattern increases by 2 each time"
    },
    { 
      id: 2, 
      sequence: "1, 3, 5, ?", 
      options: [6, 7, 9], 
      correct: 7,
      explanation: "Odd numbers increasing by 2"
    },
    { 
      id: 3, 
      sequence: "10, 8, 6, ?", 
      options: [4, 2, 5], 
      correct: 4,
      explanation: "This pattern decreases by 2 each time"
    },
    { 
      id: 4, 
      sequence: "5, 10, 15, ?", 
      options: [20, 25, 30], 
      correct: 20,
      explanation: "Counting by 5s"
    },
  ];

  // --- Measurement Activity ---
  const measurementExamples = [
    { item: "A pencil", unit: "centimeters (cm)", icon: "✏️" },
    { item: "A door", unit: "meters (m)", icon: "🚪" },
    { item: "A glass of water", unit: "milliliters (ml)", icon: "🥛" },
    { item: "A car", unit: "meters (m)", icon: "🚗" },
    { item: "A paperclip", unit: "centimeters (cm)", icon: "📎" },
    { item: "A swimming pool", unit: "liters (L)", icon: "🏊" },
  ];

  // --- Basic Operations Quiz ---
  const operations = [
    { q: "3 + 2 = ?", options: [4, 5, 6], correct: 5, type: "addition" },
    { q: "6 - 2 = ?", options: [2, 3, 4], correct: 4, type: "subtraction" },
    { q: "4 + 4 = ?", options: [8, 6, 7], correct: 8, type: "addition" },
    { q: "7 - 3 = ?", options: [5, 4, 3], correct: 4, type: "subtraction" },
    { q: "5 + 1 = ?", options: [6, 5, 7], correct: 6, type: "addition" },
    { q: "9 - 4 = ?", options: [4, 5, 6], correct: 5, type: "subtraction" },
  ];

  // --- Counting Activity ---
  const countingObjects = ["🍎", "🐶", "⭐", "🔴", "🚗", "🐱"];

  // Initialize counting items
  useEffect(() => {
    generateCountingActivity();
  }, []);

  const generateCountingActivity = () => {
    const count = Math.floor(Math.random() * 5) + 3; // 3-7 items
    const randomObjects = [];
    for (let i = 0; i < count; i++) {
      const randomIndex = Math.floor(Math.random() * countingObjects.length);
      randomObjects.push(countingObjects[randomIndex]);
    }
    setCountingItems(randomObjects);
    setCountAnswer("");
  };

  const handleAnswer = (section, id, option, correct) => {
    setAnswers(prev => ({ ...prev, [section]: { ...prev[section], [id]: option } }));
    
    // Check if answer is correct and update score
    if (option === correct && !showResults) {
      setScore(prev => prev + 1);
      
      // Add celebration for correct answer
      if (Math.random() > 0.7) { // 30% chance of celebration
        setCelebrations(prev => [...prev, { id: Date.now(), type: section }]);
        setTimeout(() => {
          setCelebrations(prev => prev.filter(c => c.id !== Date.now()));
        }, 2000);
      }
    }
  };

  const handlePatternSelect = (patternId, option) => {
    handleAnswer("patterns", patternId, option, patterns.find(p => p.id === patternId).correct);
    setSelectedPattern(prev => ({ ...prev, [patternId]: option }));
  };

  const checkResults = () => {
    setShowResults(true);
    
    // Mark sections as completed
    const sections = ["counting", "patterns", "operations"];
    setCompletedSections(sections);
    
    // Add final celebration if score is high
    if (score >= 8) {
      setCelebrations(prev => [...prev, { id: "final", type: "trophy" }]);
    }
  };

  const resetLesson = () => {
    setSelectedPattern({});
    setAnswers({});
    setShowResults(false);
    setScore(0);
    setCompletedSections([]);
    setCountAnswer("");
    setCelebrations([]);
    generateCountingActivity();
  };

  const calculateScore = () => {
    let totalQuestions = patterns.length + operations.length + 1; // +1 for counting
    return Math.round((score / totalQuestions) * 100);
  };

  const filteredOperations = operations.filter(op => 
    activeTab === "all" || op.type === activeTab
  );

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2E2B28] font-sans p-4 sm:p-8">
      {/* Header with Score */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E2C05]">Foundational Math Skills</h1>
          <p className="text-[#8C4D26]">Learn numbers, patterns, and measurements!</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-3 rounded-lg shadow-sm">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="font-bold">Score: {score}</span>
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
        {["all", "counting", "patterns", "measurement", "operations"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg capitalize font-medium transition-colors ${
              activeTab === tab 
                ? "bg-[#6E2C05] text-white" 
                : "bg-white text-[#5A321E] hover:bg-[#FFD36E]"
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
          {celebration.type === "trophy" ? "🏆" : "🎉"}
        </div>
      ))}

      {(activeTab === "all" || activeTab === "counting") && (
        <section className="mb-10 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Volume2 className="w-6 h-6 text-[#8C4D26]" /> 
            Counting Numbers
            {completedSections.includes("counting") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          <div className="grid grid-cols-2 gap-6">
            {/* Number Buttons */}
            <div>
              <p className="mb-4 text-[#5A321E]">Click the numbers to count aloud!</p>
              <div className="grid grid-cols-5 gap-2">
                {numbers.map((n) => (
                  <button
                    key={n}
                    onClick={() => {
                      // In a real app, this would play audio
                      console.log(`Playing sound for number ${n}`);
                    }}
                    className="p-3 bg-[#FFD36E] hover:bg-[#FBBF24] rounded-lg font-bold text-lg transition-colors transform hover:scale-105"
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Counting Activity */}
            <div>
              <p className="mb-4 text-[#5A321E]">How many items do you see?</p>
              <div className="flex flex-wrap gap-3 mb-4 min-h-[60px]">
                {countingItems.map((obj, index) => (
                  <span key={index} className="text-2xl">{obj}</span>
                ))}
              </div>
              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <button
                    key={num}
                    onClick={() => {
                      setCountAnswer(num);
                      handleAnswer("counting", "items", num, countingItems.length);
                    }}
                    className={`px-3 py-2 rounded-lg border ${
                      countAnswer === num
                        ? "bg-[#FFD36E] border-[#F59E0B]"
                        : "bg-white border-gray-200 hover:border-[#FFD36E]"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <button 
                onClick={generateCountingActivity}
                className="text-sm text-[#8C4D26] hover:text-[#6E2C05] flex items-center gap-1"
              >
                <RotateCcw className="w-4 h-4" /> New items
              </button>
              {showResults && (
                <p className={`mt-2 text-sm ${
                  countAnswer === countingItems.length ? "text-green-600" : "text-red-500"
                }`}>
                  {countAnswer === countingItems.length 
                    ? "✅ Correct counting!" 
                    : `❌ There are ${countingItems.length} items`}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "patterns") && (
        <section className="mb-10 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Grid className="w-6 h-6 text-[#8C4D26]" /> 
            Number Patterns
            {completedSections.includes("patterns") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          <p className="mb-4 text-[#5A321E]">
            Can you guess the next number in each pattern?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {patterns.map((p) => (
              <div key={p.id} className="p-4 bg-[#FFF8E7] rounded-lg border border-gray-100">
                <p className="font-semibold text-[#5A321E] mb-3 text-lg">{p.sequence}</p>
                <div className="flex gap-2 mb-3">
                  {p.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handlePatternSelect(p.id, option)}
                      className={`px-4 py-2 rounded-lg border flex-1 transition-all ${
                        selectedPattern[p.id] === option
                          ? "bg-[#FFD36E] border-[#F59E0B] scale-105"
                          : "bg-white border-gray-200 hover:border-[#FFD36E]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {showResults && (
                  <div>
                    <p className={`text-sm font-medium ${
                      selectedPattern[p.id] === p.correct ? "text-green-600" : "text-red-500"
                    }`}>
                      {selectedPattern[p.id] === p.correct
                        ? "✅ Correct!"
                        : `❌ The correct answer is ${p.correct}`}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">{p.explanation}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "measurement") && (
        <section className="mb-10 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Ruler className="w-6 h-6 text-[#8C4D26]" /> 
            Measurement Fun
            {completedSections.includes("measurement") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          <p className="text-[#5A321E] mb-4">
            Match each object with the correct unit of measurement.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {measurementExamples.map((item, i) => (
              <div
                key={i}
                className="p-4 bg-[#FFF8E7] rounded-lg border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-semibold text-[#5A321E]">{item.item}</span>
                </div>
                <div className="text-[#8C4D26] font-medium bg-white p-2 rounded border">
                  {item.unit}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-2">Measurement Tips:</h3>
            <ul className="text-blue-700 text-sm list-disc list-inside space-y-1">
              <li>Use centimeters for small objects like pencils and paperclips</li>
              <li>Use meters for tall objects like doors and cars</li>
              <li>Use milliliters for small amounts of liquid</li>
              <li>Use liters for large amounts of liquid</li>
            </ul>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "operations") && (
        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Calculator className="w-6 h-6 text-[#8C4D26]" /> 
            Basic Operations
            {completedSections.includes("operations") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          {/* Operation Type Filter */}
          <div className="flex gap-2 mb-6">
            {["all", "addition", "subtraction"].map(type => (
              <button
                key={type}
                onClick={() => setActiveTab(type === "all" ? "operations" : type)}
                className={`px-3 py-1 rounded-full text-sm capitalize ${
                  (activeTab === "operations" && type === "all") || activeTab === type
                    ? "bg-[#6E2C05] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredOperations.map((q, i) => (
              <div key={i} className="p-4 bg-[#FFF8E7] rounded-lg border border-gray-100">
                <p className="font-semibold text-[#5A321E] mb-3 text-lg">
                  {i + 1}. {q.q}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {q.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleAnswer("operations", i, option, q.correct)}
                      className={`px-4 py-2 rounded-lg border flex-1 min-w-[60px] transition-all ${
                        answers.operations?.[i] === option
                          ? q.type === "addition" 
                            ? "bg-green-100 border-green-300" 
                            : "bg-blue-100 border-blue-300"
                          : "bg-white border-gray-200 hover:border-[#FFD36E]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {showResults && (
                  <p className={`mt-2 text-sm font-medium ${
                    answers.operations?.[i] === q.correct ? "text-green-600" : "text-red-500"
                  }`}>
                    {answers.operations?.[i] === q.correct
                      ? "✅ Correct!"
                      : `❌ Correct answer: ${q.correct}`}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center items-center">
        {!showResults ? (
          <button
            onClick={checkResults}
            className="bg-[#6E2C05] hover:bg-[#8C4D26] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
          >
            <CheckCircle className="w-5 h-5" />
            Check All Answers
          </button>
        ) : (
          <div className="text-center">
            <p className="text-green-600 font-semibold text-lg mb-4 flex items-center justify-center gap-2">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              Great work! You got {score} out of {patterns.length + operations.length + 1} correct!
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            </p>
            <button
              onClick={resetLesson}
              className="bg-[#8C4D26] hover:bg-[#6E2C05] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Try Again
            </button>
          </div>
        )}
      </div>

      {/* Progress Summary */}
      {showResults && (
        <div className="mt-8 p-6 bg-white rounded-xl shadow-md">
          <h3 className="text-xl font-semibold text-[#6E2C05] mb-4 text-center">Your Progress</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Counting", completed: countAnswer === countingItems.length },
              { name: "Patterns", completed: Object.keys(selectedPattern).length === patterns.length },
              { name: "Measurement", completed: true }, // Always completed as it's informational
              { name: "Operations", completed: Object.keys(answers.operations || {}).length === operations.length }
            ].map((section, i) => (
              <div key={i} className="text-center p-3 bg-gray-50 rounded-lg">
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

export default FoundationalMathLesson;
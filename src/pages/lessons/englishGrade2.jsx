import React, { useState, useEffect, useRef } from "react";
import { BookOpen, Volume2, PenTool, CheckCircle, Star, Trophy, RotateCcw, Download, Users, Clock, Award, Zap, Mic, Edit3, AlertCircle } from "lucide-react";

const EnglishActivities = () => {
  const [currentActivity, setCurrentActivity] = useState("vocabulary");
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [gameActive, setGameActive] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [currentStory, setCurrentStory] = useState(0);
  const [speakingPractice, setSpeakingPractice] = useState({});
  const [writingResponses, setWritingResponses] = useState({});

  // Expanded Vocabulary words with definitions and examples
  const vocabularyWords = [
    { word: "Adventure", definition: "An exciting or dangerous experience", example: "The children went on an adventure in the forest." },
    { word: "Brilliant", definition: "Very bright or intelligent", example: "She had a brilliant idea for the science project." },
    { word: "Curious", definition: "Wanting to know or learn something", example: "The curious cat explored every corner of the house." },
    { word: "Discover", definition: "To find something for the first time", example: "They discovered a hidden path behind the waterfall." },
    { word: "Enormous", definition: "Very large in size or amount", example: "They saw an enormous elephant at the zoo." },
    { word: "Friendly", definition: "Kind and pleasant", example: "The friendly dog wagged its tail at everyone." },
    { word: "Gigantic", definition: "Extremely large", example: "The gigantic tree towered over the house." },
    { word: "Helpful", definition: "Giving or ready to give help", example: "The helpful teacher explained the lesson again." },
    { word: "Imagine", definition: "To form a picture in your mind", example: "I can imagine flying like a bird." },
    { word: "Joyful", definition: "Feeling or expressing great happiness", example: "The joyful children played in the park." }
  ];

  // Expanded Reading comprehension stories
  const stories = [
    {
      title: "The Lost Puppy",
      content: "One sunny afternoon, Mia was playing in her backyard when she heard a soft whimpering sound. She followed the sound and found a small, brown puppy hiding under the bushes. The puppy looked scared and hungry. Mia gently picked up the puppy and brought it inside. She gave it some water and food. Then she made posters with her mom to help find the puppy's family.",
      questions: [
        { question: "Where was Mia playing?", options: ["In the park", "In her backyard", "At school"], correct: 1 },
        { question: "What did Mia find under the bushes?", options: ["A kitten", "A lost puppy", "A bird's nest"], correct: 1 },
        { question: "What did Mia do to help the puppy?", options: ["Took it to the vet", "Made posters", "Built a dog house"], correct: 1 }
      ]
    },
    {
      title: "The Magic Garden",
      content: "Every morning, Leo visited his grandmother's garden. It was a special place filled with colorful flowers and buzzing bees. One day, his grandmother showed him how to plant sunflower seeds. They dug small holes, placed the seeds inside, and covered them with soil. Leo watered the seeds every day. After two weeks, tiny green shoots appeared! Leo was so excited to watch his sunflowers grow tall and bright.",
      questions: [
        { question: "Where did Leo visit every morning?", options: ["The park", "His grandmother's garden", "The library"], correct: 1 },
        { question: "What did they plant in the garden?", options: ["Tomato seeds", "Sunflower seeds", "Rose bushes"], correct: 1 },
        { question: "How long did it take for shoots to appear?", options: ["One week", "Two weeks", "One month"], correct: 1 }
      ]
    },
    {
      title: "The Friendly Robot",
      content: "In a small town, there was a friendly robot named Zip. Zip helped people with their chores every day. One morning, Zip's battery ran low while helping at the bakery. The baker gave Zip a special charge and some oil. From then on, Zip worked even harder and made many new friends in the town.",
      questions: [
        { question: "What was the robot's name?", options: ["Zap", "Zip", "Zop"], correct: 1 },
        { question: "Where did Zip's battery run low?", options: ["At the park", "At the bakery", "At school"], correct: 1 },
        { question: "What did the baker give Zip?", options: ["A special charge and some oil", "A new hat", "Some bread"], correct: 0 }
      ]
    },
    {
      title: "The Beach Adventure",
      content: "Sara and her brother went to the beach on a sunny day. They built a big sandcastle with towers and a moat. Suddenly, a wave came and washed part of it away. They laughed and started building again, adding seashells for decoration. It was the best day ever!",
      questions: [
        { question: "What did Sara and her brother build?", options: ["A kite", "A sandcastle", "A boat"], correct: 1 },
        { question: "What happened to the sandcastle?", options: ["A wave washed part away", "It fell down", "They finished it"], correct: 0 },
        { question: "What did they add for decoration?", options: ["Flowers", "Seashells", "Stones"], correct: 1 }
      ]
    }
  ];

  // Expanded Grammar exercises
  const grammarExercises = [
    {
      type: "Complete the sentence",
      sentence: "The cat ___ on the comfortable mat.",
      options: ["sleep", "sleeps", "sleeping"],
      correct: 1,
      explanation: "Use 'sleeps' because 'cat' is singular"
    },
    {
      type: "Choose the correct word",
      sentence: "I have ___ apples than you.",
      options: ["more", "most", "many"],
      correct: 0,
      explanation: "Use 'more' when comparing two things"
    },
    {
      type: "Fix the sentence",
      sentence: "she go to school every day",
      options: ["She goes to school every day", "She go to school every day", "She going to school every day"],
      correct: 0,
      explanation: "The sentence needs a capital letter and correct verb form"
    },
    {
      type: "Complete the sentence",
      sentence: "Birds ___ in the sky.",
      options: ["fly", "flies", "flying"],
      correct: 0,
      explanation: "Use 'fly' because 'birds' is plural"
    },
    {
      type: "Choose the correct word",
      sentence: "This is the ___ day of my life.",
      options: ["good", "better", "best"],
      correct: 2,
      explanation: "Use 'best' for the superlative form"
    },
    {
      type: "Fix the sentence",
      sentence: "he run fast in the race",
      options: ["He runs fast in the race", "He run fast in the race", "He running fast in the race"],
      correct: 0,
      explanation: "The sentence needs a capital letter and correct verb form"
    }
  ];

  // Expanded Speaking practice sentences
  const speakingSentences = [
    "The brave firefighter rescued the cat from the tree.",
    "My favorite season is autumn because of the colorful leaves.",
    "We should always be kind to animals and people.",
    "Reading books helps us learn new words and stories.",
    "Yesterday, I helped my mom bake chocolate chip cookies.",
    "The little bird built a nest in the tall tree.",
    "I like to draw pictures of my family and friends.",
    "Sharing toys makes everyone happy."
  ];

  // New Writing prompts
  const writingPrompts = [
    { prompt: "Describe your favorite animal and why you like it." },
    { prompt: "Write about a fun day at the park with your friends." },
    { prompt: "If you could have any superpower, what would it be and why?" },
    { prompt: "Tell a story about a magical tree in your backyard." },
    { prompt: "Describe what you did last weekend." }
  ];

  const timerRef = useRef(null);
  const synthRef = useRef(null);

  useEffect(() => {
    if (synthRef.current === null) {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0) {
      setGameActive(false);
      setShowResults(true);
    }
    return () => clearTimeout(timerRef.current);
  }, [gameActive, timeLeft]);

  const startActivity = () => {
    setGameActive(true);
    setTimeLeft(90);
    setScore(0);
    setUserAnswers({});
    setShowResults(false);
    setReadingProgress(0);
    setSpeakingPractice({});
    setWritingResponses({});
  };

  const resetActivity = () => {
    setGameActive(false);
    setShowResults(false);
    setScore(0);
    setTimeLeft(90);
    setUserAnswers({});
    setSpeakingPractice({});
    setWritingResponses({});
    setCurrentStory(0);
  };

  const handleAnswer = (questionId, selected, correct) => {
    if (!gameActive) return;

    const isCorrect = selected === correct;
    setUserAnswers(prev => ({ ...prev, [questionId]: selected }));

    if (isCorrect) {
      setScore(prev => prev + 10);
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

  const markSpeakingComplete = (index) => {
    setSpeakingPractice(prev => ({ ...prev, [index]: true }));
    setScore(prev => prev + 5);
  };

  const handleWritingSubmit = (index, text) => {
    if (text.trim().length > 20) { // Basic check for minimum length
      setWritingResponses(prev => ({ ...prev, [index]: text }));
      setScore(prev => prev + 15);
    }
  };

  const calculateGrade = () => {
    let totalQuestions = 0;
    let correctAnswers = 0;

    if (currentActivity === "vocabulary") {
      totalQuestions = vocabularyWords.length;
      correctAnswers = Object.values(userAnswers).filter((answer, index) => 
        answer === vocabularyWords[index].definition
      ).length;
    } else if (currentActivity === "reading") {
      totalQuestions = stories[currentStory].questions.length;
      correctAnswers = Object.values(userAnswers).filter((answer, index) => 
        answer === stories[currentStory].questions[index].correct
      ).length;
    } else if (currentActivity === "grammar") {
      totalQuestions = grammarExercises.length;
      correctAnswers = Object.values(userAnswers).filter((answer, index) => 
        answer === grammarExercises[index].correct
      ).length;
    } else if (currentActivity === "speaking") {
      totalQuestions = speakingSentences.length;
      correctAnswers = Object.keys(speakingPractice).length;
    } else if (currentActivity === "writing") {
      totalQuestions = writingPrompts.length;
      correctAnswers = Object.keys(writingResponses).length;
    }

    return totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
  };

  const getEncouragement = () => {
    const grade = calculateGrade();
    if (grade >= 90) return "Excellent job! You're a English superstar! 🌟";
    if (grade >= 70) return "Great work! Keep practicing to get even better! 👍";
    if (grade >= 50) return "Good effort! Try again to improve your score! 💪";
    return "Don't worry! Practice makes perfect. Let's try again! 😊";
  };

  const getActivityInstructions = () => {
    switch (currentActivity) {
      case "vocabulary":
        return "Learn new words and their meanings. Select the correct definition for each word. Click the speaker icon to hear pronunciation.";
      case "reading":
        return "Read the story carefully and answer the comprehension questions.";
      case "grammar":
        return "Practice English grammar by completing sentences correctly.";
      case "speaking":
        return "Practice speaking clearly by reading these sentences aloud.";
      case "writing":
        return "Write short paragraphs based on the prompts. Be creative!";
      default:
        return "Select an activity to begin learning!";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4 sm:p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-purple-800 mb-4 flex items-center justify-center gap-3">
          <BookOpen className="w-8 h-8" />
          Grade 2 English Explorer
          <Users className="w-8 h-8" />
        </h1>
        <p className="text-purple-600 text-lg">Build vocabulary, reading, grammar, speaking, and writing skills!</p>
      </div>

      {/* Activity Navigation */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {[
          { id: "vocabulary", name: "Vocabulary", color: "bg-blue-500 hover:bg-blue-600" },
          { id: "reading", name: "Reading", color: "bg-green-500 hover:bg-green-600" },
          { id: "grammar", name: "Grammar", color: "bg-yellow-500 hover:bg-yellow-600" },
          { id: "speaking", name: "Speaking", color: "bg-red-500 hover:bg-red-600" },
          { id: "writing", name: "Writing", color: "bg-purple-500 hover:bg-purple-600" }
        ].map(activity => (
          <button
            key={activity.id}
            onClick={() => setCurrentActivity(activity.id)}
            className={`px-6 py-3 text-white font-semibold rounded-lg transition-all transform hover:scale-105 ${activity.color} ${
              currentActivity === activity.id ? "ring-4 ring-white ring-opacity-50 scale-105" : ""
            }`}
          >
            {activity.name}
          </button>
        ))}
      </div>

      {/* Game Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
        <div className="bg-white p-4 rounded-xl shadow-lg text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <span className="font-bold text-2xl">{score}</span>
          </div>
          <p className="text-sm text-gray-600">Points</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-lg text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-2xl">{timeLeft}s</span>
          </div>
          <p className="text-sm text-gray-600">Time Left</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-lg text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Star className="w-6 h-6 text-purple-500" />
            <span className="font-bold text-2xl">{calculateGrade()}%</span>
          </div>
          <p className="text-sm text-gray-600">Score</p>
        </div>
      </div>

      {/* Instructions */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <p className="text-lg text-gray-700">{getActivityInstructions()}</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto">
        {currentActivity === "vocabulary" && (
          <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Vocabulary Builder</h2>
              {!gameActive ? (
                <button
                  onClick={startActivity}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all transform hover:scale-105"
                >
                  <BookOpen className="w-5 h-5" />
                  Start Learning
                </button>
              ) : (
                <button
                  onClick={() => setGameActive(false)}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
                >
                  End Activity
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {vocabularyWords.map((word, index) => {
                const shuffledDefs = [...vocabularyWords.map(w => w.definition)].sort(() => Math.random() - 0.5).slice(0, 4); // Limit to 4 options for simplicity
                if (!shuffledDefs.includes(word.definition)) {
                  shuffledDefs[0] = word.definition; // Ensure correct is included
                  shuffledDefs.sort(() => Math.random() - 0.5);
                }
                return (
                  <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl border-2 border-blue-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-blue-800">{word.word}</h3>
                      <button
                        onClick={() => speakText(word.word)}
                        className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full transition-all"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      {!gameActive ? (
                        <>
                          <div className="p-3 bg-white rounded-lg border border-blue-100">
                            <p className="text-sm text-blue-600 font-semibold">Definition:</p>
                            <p className="text-gray-700">{word.definition}</p>
                          </div>
                          
                          <div className="p-3 bg-white rounded-lg border border-green-100">
                            <p className="text-sm text-green-600 font-semibold">Example:</p>
                            <p className="text-gray-700 italic">"{word.example}"</p>
                          </div>
                        </>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-sm text-blue-600 font-semibold">Select the correct definition:</p>
                          <select
                            onChange={(e) => handleAnswer(index, e.target.value, word.definition)}
                            className="w-full p-3 bg-white rounded-lg border border-blue-200 text-gray-700"
                            defaultValue=""
                          >
                            <option value="" disabled>Choose definition</option>
                            {shuffledDefs.map((def, defIndex) => (
                              <option key={defIndex} value={def}>{def}</option>
                            ))}
                          </select>
                          {userAnswers[index] && (
                            <p className={`text-sm mt-2 ${userAnswers[index] === word.definition ? "text-green-600" : "text-red-600"}`}>
                              {userAnswers[index] === word.definition ? "✅ Correct!" : "❌ Try again!"}
                            </p>
                          )}
                        </div>
                      )}

                      {gameActive && (
                        <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                          <p className="text-sm text-yellow-700 text-center">
                            Try using this word in a sentence!
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {currentActivity === "reading" && (
          <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Reading Comprehension</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentStory(prev => Math.max(0, prev - 1))}
                  disabled={currentStory === 0}
                  className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg transition-all"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentStory(prev => Math.min(stories.length - 1, prev + 1))}
                  disabled={currentStory === stories.length - 1}
                  className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg transition-all"
                >
                  Next
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-xl border-2 border-green-200 mb-6">
              <h3 className="text-2xl font-bold text-green-800 mb-4 text-center">{stories[currentStory].title}</h3>
              <div className="text-lg text-gray-700 leading-relaxed mb-4">
                {stories[currentStory].content}
              </div>
              <button
                onClick={() => speakText(stories[currentStory].content)}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 mx-auto transition-all"
              >
                <Volume2 className="w-4 h-4" />
                Listen to Story
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {stories[currentStory].questions.map((question, index) => (
                <div key={index} className="bg-white p-4 rounded-lg border-2 border-blue-200">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">
                    {index + 1}. {question.question}
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {question.options.map((option, optIndex) => (
                      <button
                        key={optIndex}
                        onClick={() => handleAnswer(index, optIndex, question.correct)}
                        className={`p-3 text-left rounded-lg transition-all ${
                          userAnswers[index] === optIndex
                            ? optIndex === question.correct
                              ? "bg-green-500 text-white"
                              : "bg-red-500 text-white"
                            : "bg-gray-100 hover:bg-blue-100 text-gray-700"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentActivity === "grammar" && (
          <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Grammar Practice</h2>
            
            <div className="space-y-6">
              {grammarExercises.map((exercise, index) => (
                <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl border-2 border-yellow-200">
                  <div className="mb-4">
                    <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {exercise.type}
                    </span>
                  </div>
                  
                  <p className="text-lg font-semibold text-gray-800 mb-4">{exercise.sentence}</p>
                  
                  <div className="grid grid-cols-1 gap-2 mb-4">
                    {exercise.options.map((option, optIndex) => (
                      <button
                        key={optIndex}
                        onClick={() => handleAnswer(index, optIndex, exercise.correct)}
                        className={`p-3 text-left rounded-lg transition-all ${
                          userAnswers[index] === optIndex
                            ? optIndex === exercise.correct
                              ? "bg-green-500 text-white"
                              : "bg-red-500 text-white"
                            : "bg-white hover:bg-yellow-100 text-gray-700 border border-yellow-200"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {userAnswers[index] !== undefined && (
                    <div className={`p-3 rounded-lg ${
                      userAnswers[index] === exercise.correct ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}>
                      <p className="font-semibold">
                        {userAnswers[index] === exercise.correct ? "✅ Correct!" : "❌ Incorrect"}
                      </p>
                      <p className="text-sm mt-1">{exercise.explanation}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {currentActivity === "speaking" && (
          <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Speaking Practice</h2>
            <p className="text-gray-600 mb-6 text-center">Read these sentences aloud clearly and confidently!</p>
            
            <div className="space-y-4">
              {speakingSentences.map((sentence, index) => (
                <div key={index} className="bg-gradient-to-br from-red-50 to-pink-50 p-6 rounded-xl border-2 border-red-200">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-lg text-gray-800 mb-2">{sentence}</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => speakText(sentence)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
                        >
                          <Volume2 className="w-4 h-4" />
                          Listen
                        </button>
                        <button
                          onClick={() => markSpeakingComplete(index)}
                          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                            speakingPractice[index]
                              ? "bg-green-500 text-white"
                              : "bg-gray-500 hover:bg-gray-600 text-white"
                          }`}
                        >
                          <Mic className="w-4 h-4" />
                          {speakingPractice[index] ? "Completed!" : "Mark Complete"}
                        </button>
                      </div>
                    </div>
                    {speakingPractice[index] && (
                      <div className="text-green-500">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-2">Speaking Tips:</h3>
              <ul className="text-blue-700 text-sm space-y-1 list-disc list-inside">
                <li>Speak slowly and clearly</li>
                <li>Take a deep breath before you start</li>
                <li>Practice each sentence 2-3 times</li>
                <li>Record yourself to hear how you sound</li>
                <li>Have fun with different voices and expressions!</li>
              </ul>
            </div>
          </div>
        )}

        {currentActivity === "writing" && (
          <div className="bg-white rounded-2xl shadow-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Writing Practice</h2>
            <p className="text-gray-600 mb-6 text-center">Write at least 3-5 sentences for each prompt. Be creative!</p>
            
            <div className="space-y-6">
              {writingPrompts.map((prompt, index) => (
                <div key={index} className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-xl border-2 border-purple-200">
                  <div className="mb-4">
                    <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Prompt {index + 1}
                    </span>
                  </div>
                  
                  <p className="text-lg font-semibold text-gray-800 mb-4">{prompt.prompt}</p>
                  
                  <textarea
                    className="w-full h-32 p-3 bg-white rounded-lg border border-purple-200 text-gray-700 resize-none"
                    placeholder="Write your response here..."
                    onChange={(e) => setWritingResponses(prev => ({ ...prev, [index]: e.target.value }))}
                    value={writingResponses[index] || ""}
                  />
                  
                  <button
                    onClick={() => handleWritingSubmit(index, writingResponses[index] || "")}
                    className={`mt-2 px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                      writingResponses[index] && writingResponses[index].trim().length > 20
                        ? "bg-green-500 text-white"
                        : "bg-gray-500 hover:bg-gray-600 text-white"
                    }`}
                  >
                    <Edit3 className="w-4 h-4" />
                    {writingResponses[index] && writingResponses[index].trim().length > 20 ? "Submitted!" : "Submit Response"}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
              <h3 className="font-semibold text-indigo-800 mb-2">Writing Tips:</h3>
              <ul className="text-indigo-700 text-sm space-y-1 list-disc list-inside">
                <li>Use capital letters at the start of sentences</li>
                <li>Add details to make your story interesting</li>
                <li>Check your spelling</li>
                <li>End sentences with periods or question marks</li>
                <li>Have fun expressing your ideas!</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Results Modal */}
      {showResults && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">Activity Complete!</h2>
            <div className="space-y-4 mb-6">
              <p className="text-4xl font-bold text-yellow-600">{score} Points</p>
              <p className="text-2xl font-semibold text-purple-600">{calculateGrade()}% Score</p>
              <p className="text-lg text-gray-700">{getEncouragement()}</p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={resetActivity}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                Try Again
              </button>
              <button
                onClick={() => setShowResults(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Learning Tips */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 mt-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Award className="w-6 h-6 text-purple-500" />
          English Learning Tips
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h4 className="font-semibold text-green-800 mb-2">Read Every Day</h4>
            <p className="text-green-700 text-sm">Read books, signs, and labels to practice reading everywhere you go.</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2">Keep a Journal</h4>
            <p className="text-blue-700 text-sm">Write about your day to practice spelling and sentence building.</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h4 className="font-semibold text-purple-800 mb-2">Play Word Games</h4>
            <p className="text-purple-700 text-sm">Try word searches, crossword puzzles, and spelling games for fun practice.</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <h4 className="font-semibold text-orange-800 mb-2">Talk About Stories</h4>
            <p className="text-orange-700 text-sm">Discuss what you read with family and friends to improve comprehension.</p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <h4 className="font-semibold text-red-800 mb-2">Practice Speaking</h4>
            <p className="text-red-700 text-sm">Talk to yourself in the mirror or with friends to build confidence.</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <h4 className="font-semibold text-yellow-800 mb-2">Learn New Words</h4>
            <p className="text-yellow-700 text-sm">Keep a vocabulary notebook and review words weekly.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnglishActivities;
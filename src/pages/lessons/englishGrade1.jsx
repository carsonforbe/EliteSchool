import React, { useState, useEffect, useRef } from "react";
import { Volume2, BookOpen, Pencil, Mic, Play, CheckCircle, Star, Trophy, RotateCcw, Download, Share2, Clock, Award } from "lucide-react";

const EnglishActivitiesLesson = () => {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [storyPlaying, setStoryPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [score, setScore] = useState(0);
  const [completedSections, setCompletedSections] = useState([]);
  const [writingText, setWritingText] = useState("");
  const [speakingPractice, setSpeakingPractice] = useState({});
  const [currentTime, setCurrentTime] = useState(0);
  const [celebrations, setCelebrations] = useState([]);
  const [phonicsProgress, setPhonicsProgress] = useState({});
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

  const storyRef = useRef(null);
  const synthRef = useRef(null);

  // Initialize speech synthesis
  useEffect(() => {
    synthRef.current = window.speechSynthesis;
  }, []);

  // Sample videos for demo (replacing YouTube API)
  useEffect(() => {
    const sampleVideos = [
      {
        id: { videoId: "dQw4w9WgXcQ" },
        snippet: {
          title: "Phonics Fun - Letter Sounds for Kids",
          thumbnails: { default: { url: "" } }
        }
      },
      {
        id: { videoId: "dQw4w9WgXcQ" },
        snippet: {
          title: "Reading Practice for Beginners",
          thumbnails: { default: { url: "" } }
        }
      },
      {
        id: { videoId: "dQw4w9WgXcQ" },
        snippet: {
          title: "English Vocabulary Building",
          thumbnails: { default: { url: "" } }
        }
      }
    ];
    
    setTimeout(() => {
      setVideos(sampleVideos);
      setLoading(false);
    }, 1500);
  }, []);

  // Multiple Stories
  const stories = [
    {
      title: "The Busy Bee",
      text: [
        "Once upon a time, a little bee loved flowers.",
        "Every morning, she flew from flower to flower collecting nectar.",
        "She worked hard and was happy to help make honey for her hive.",
        "One day, it rained and she could not go out.",
        "She waited patiently until the sun came back.",
      ],
      vocab: [
        { word: "Bee", meaning: "A flying insect that makes honey." },
        { word: "Nectar", meaning: "Sweet juice found in flowers." },
        { word: "Hive", meaning: "Home where bees live." },
        { word: "Rain", meaning: "Water falling from the sky." },
      ],
      quiz: [
        { q: "What does the bee collect from flowers?", options: ["Honey", "Nectar", "Pollen"], correct: "Nectar" },
        { q: "Where does the bee live?", options: ["Nest", "Tree", "Hive"], correct: "Hive" },
        { q: "What stopped the bee from going out?", options: ["Sun", "Rain", "Wind"], correct: "Rain" },
      ],
    },
    {
      title: "The Lost Kitten",
      text: [
        "A small kitten named Whiskers got lost in the park.",
        "She meowed loudly, hoping someone would hear her.",
        "A kind girl named Lily followed the sound.",
        "Lily found Whiskers under a big oak tree.",
        "They became best friends and went home together.",
      ],
      vocab: [
        { word: "Kitten", meaning: "A baby cat." },
        { word: "Park", meaning: "A place with grass and trees to play." },
        { word: "Meowed", meaning: "The sound a cat makes." },
        { word: "Oak", meaning: "A type of large tree." },
      ],
      quiz: [
        { q: "What was the kitten's name?", options: ["Whiskers", "Fluffy", "Mittens"], correct: "Whiskers" },
        { q: "Who found the kitten?", options: ["Lily", "Tom", "Mom"], correct: "Lily" },
        { q: "Where was the kitten hiding?", options: ["Under a tree", "In a car", "On a bench"], correct: "Under a tree" },
      ],
    }
  ];

  // Phonics Activities
  const phonicsActivities = [
    {
      letter: "A",
      sound: "/æ/ as in apple",
      words: ["Apple", "Ant", "Alligator", "Arrow"],
      image: "🍎"
    },
    {
      letter: "B", 
      sound: "/b/ as in ball",
      words: ["Ball", "Bear", "Book", "Butterfly"],
      image: "⚽"
    },
    {
      letter: "C",
      sound: "/k/ as in cat",
      words: ["Cat", "Car", "Cake", "Cloud"],
      image: "🐱"
    }
  ];

  // Sight Words
  const sightWords = [
    { word: "the", example: "The sun is bright." },
    { word: "and", example: "I like apples and oranges." },
    { word: "is", example: "My dog is happy." },
    { word: "it", example: "It is raining today." },
    { word: "to", example: "I go to school." },
    { word: "in", example: "The cat is in the box." },
  ];

  // Speaking Practice Sentences
  const speakingSentences = [
    "The bee is busy.",
    "The flowers are beautiful.", 
    "The rain is falling.",
    "The bee makes honey.",
    "I can read stories.",
    "Learning English is fun!",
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
    if (synthRef.current.speaking) {
      synthRef.current.cancel();
    }
    
    setStoryPlaying(true);
    const utterance = new SpeechSynthesisUtterance(currentStory.text.join(" "));
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    
    utterance.onend = () => setStoryPlaying(false);
    utterance.onerror = () => setStoryPlaying(false);
    
    synthRef.current.speak(utterance);
  };

  const speakWord = (word) => {
    if (synthRef.current.speaking) {
      synthRef.current.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.rate = 0.7;
    utterance.pitch = 1.1;
    synthRef.current.speak(utterance);
  };

  const speakSentence = (sentence) => {
    if (synthRef.current.speaking) {
      synthRef.current.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(sentence);
    utterance.rate = 0.8;
    synthRef.current.speak(utterance);
  };

  const checkResults = () => {
    setShowResults(true);
    setCompletedSections(["listening", "vocabulary", "speaking", "quiz", "writing"]);
    
    if (score >= 8) {
      setCelebrations(prev => [...prev, { id: "final", type: "trophy" }]);
    }
  };

  const resetLesson = () => {
    setAnswers({});
    setShowResults(false);
    setScore(0);
    setCompletedSections([]);
    setWritingText("");
    setSpeakingPractice({});
    setPhonicsProgress({});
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

  const markPhonicsComplete = (letter) => {
    setPhonicsProgress(prev => ({ ...prev, [letter]: true }));
  };

  const markSpeakingComplete = (index) => {
    setSpeakingPractice(prev => ({ ...prev, [index]: true }));
  };

  const calculateScore = () => {
    const totalQuestions = currentStory.quiz.length;
    return Math.round((score / totalQuestions) * 100);
  };

  const downloadCertificate = () => {
    alert("Certificate downloaded! Great job learning English!");
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2E2B28] font-sans p-4 sm:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E2C05] flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-[#8C4D26]" /> 
            English Learning Adventure
          </h1>
          <p className="text-[#8C4D26] mt-1">Read, speak, write, and have fun with English!</p>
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
        {["all", "stories", "phonics", "vocabulary", "speaking", "writing", "videos"].map(tab => (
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

      {/* Story Navigation */}
      <div className="flex justify-between items-center mb-4 bg-white p-3 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold text-[#6E2C05]">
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
            className="px-3 py-1 bg-[#6E2C05] text-white rounded disabled:opacity-50"
          >
            Next Story
          </button>
        </div>
      </div>

      {(activeTab === "all" || activeTab === "stories") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md" ref={storyRef}>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Volume2 className="w-6 h-6 text-[#8C4D26]" /> 
            Story Time: "{currentStory.title}"
            {completedSections.includes("listening") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <p className="mb-4 text-[#5A321E]">
                Listen and follow along as the story is read aloud.
              </p>
              <button
                onClick={playStory}
                disabled={storyPlaying}
                className={`mb-6 px-5 py-3 rounded-lg font-semibold text-white flex items-center gap-2 ${
                  storyPlaying ? "bg-[#9CA3AF]" : "bg-[#6E2C05] hover:bg-[#8C4D26]"
                }`}
              >
                {storyPlaying ? (
                  <>🔊 Playing...</>
                ) : (
                  <>▶️ Play Story Audio</>
                )}
              </button>

              <div className="space-y-4 text-[#5A321E] leading-relaxed border-l-4 border-[#FFD36E] pl-4">
                {currentStory.text.map((line, i) => (
                  <p 
                    key={i} 
                    className="text-lg cursor-pointer hover:bg-yellow-50 p-2 rounded transition-colors"
                    onClick={() => speakSentence(line)}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Story Illustration */}
            <div className="sm:w-1/3 bg-[#FFF8E7] p-4 rounded-lg border border-[#FFD36E]">
              <div className="text-6xl text-center mb-4">
                {currentStoryIndex === 0 ? "🐝" : "🐱"}
              </div>
              <h3 className="font-bold text-[#6E2C05] mb-2">Story Illustration</h3>
              <p className="text-sm text-[#5A321E] mb-4">
                {currentStoryIndex === 0 
                  ? "Draw the busy bee collecting nectar from flowers!" 
                  : "Draw the lost kitten being found by Lily!"}
              </p>
              <div className="bg-white p-3 rounded border-2 border-dashed border-gray-300 min-h-[100px] flex items-center justify-center text-gray-400">
                Drawing Area - Use your imagination!
              </div>
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "vocabulary") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-[#8C4D26]" /> 
            Vocabulary Builder
            {completedSections.includes("vocabulary") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          <p className="mb-4 text-[#5A321E]">Learn these new words from the story. Click to hear pronunciation!</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentStory.vocab.map((v, i) => (
              <div
                key={i}
                className="p-4 bg-[#FFF8E7] border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                onClick={() => speakWord(v.word)}
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="font-bold text-[#6E2C05] text-lg">{v.word}</p>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#6E2C05] text-white p-1 rounded">
                    🔊
                  </button>
                </div>
                <p className="text-[#5A321E]">{v.meaning}</p>
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      onClick={(e) => {
                        e.stopPropagation();
                        alert(`Rated ${v.word} ${star} stars!`);
                      }}
                      className="text-yellow-400 text-sm"
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Vocabulary Game */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-3">Vocabulary Match Game</h3>
            <p className="text-blue-700 text-sm mb-3">Match words with their meanings!</p>
            <div className="grid grid-cols-2 gap-2">
              {currentStory.vocab.map((v, i) => (
                <div key={i} className="text-center">
                  <div className="bg-white p-2 rounded border mb-1 font-medium">
                    {v.word}
                  </div>
                  <div className="bg-white p-2 rounded border text-sm h-12 flex items-center justify-center">
                    {v.meaning.split('.')[0]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "phonics") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Award className="w-6 h-6 text-[#8C4D26]" /> 
            Phonics Fun
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {phonicsActivities.map((phonics, i) => (
              <div key={i} className="p-4 bg-[#FFF8E7] rounded-lg border border-[#FFD36E] text-center">
                <div className="text-4xl mb-2">{phonics.image}</div>
                <div className="text-3xl font-bold text-[#6E2C05] mb-2">{phonics.letter}</div>
                <p className="text-sm text-[#5A321E] mb-3">{phonics.sound}</p>
                <div className="space-y-1 mb-4">
                  {phonics.words.map((word, wi) => (
                    <button
                      key={wi}
                      onClick={() => speakWord(word)}
                      className="block w-full p-2 bg-white rounded border hover:bg-[#FFD36E] transition-colors text-sm"
                    >
                      {word}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => markPhonicsComplete(phonics.letter)}
                  className={`w-full py-2 rounded font-semibold ${
                    phonicsProgress[phonics.letter] 
                      ? "bg-green-500 text-white" 
                      : "bg-[#6E2C05] text-white hover:bg-[#8C4D26]"
                  }`}
                >
                  {phonicsProgress[phonics.letter] ? "✓ Completed" : "Mark Complete"}
                </button>
              </div>
            ))}
          </div>

          {/* Sight Words */}
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h3 className="font-semibold text-purple-800 mb-3">Sight Words Practice</h3>
            <p className="text-purple-700 text-sm mb-3">These are words you should recognize instantly!</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {sightWords.map((sw, i) => (
                <div 
                  key={i}
                  className="p-3 bg-white rounded-lg border border-purple-100 cursor-pointer hover:shadow-md transition-shadow text-center"
                  onClick={() => speakWord(sw.word)}
                >
                  <div className="font-bold text-purple-700 text-lg mb-1">{sw.word}</div>
                  <div className="text-xs text-purple-600">{sw.example}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "speaking") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Mic className="w-6 h-6 text-[#8C4D26]" /> 
            Speaking Practice
            {completedSections.includes("speaking") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="mb-4 text-[#5A321E]">
                Practice saying these sentences out loud. Click to hear them first!
              </p>
              <div className="space-y-3">
                {speakingSentences.map((sentence, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-[#FFF8E7] rounded-lg">
                    <button
                      onClick={() => speakSentence(sentence)}
                      className="flex-shrink-0 w-8 h-8 bg-[#6E2C05] text-white rounded-full flex items-center justify-center hover:bg-[#8C4D26]"
                    >
                      🔊
                    </button>
                    <p className="flex-1 text-[#5A321E]">{sentence}</p>
                    <button
                      onClick={() => markSpeakingComplete(i)}
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        speakingPractice[i] 
                          ? "bg-green-500 text-white" 
                          : "bg-gray-200 text-gray-600 hover:bg-green-500 hover:text-white"
                      }`}
                    >
                      ✓
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-800 mb-3">Speaking Tips</h3>
              <ul className="text-green-700 text-sm space-y-2">
                <li>• Speak clearly and slowly</li>
                <li>• Practice each sentence 3 times</li>
                <li>• Record yourself to hear your progress</li>
                <li>• Don't worry about mistakes - keep trying!</li>
                <li>• Have fun with different voices and expressions</li>
              </ul>
              
              <div className="mt-4 p-3 bg-white rounded border">
                <h4 className="font-medium text-green-800 mb-2">Try This Challenge:</h4>
                <p className="text-green-700 text-sm">
                  "Create your own sentence using the word '{currentStory.vocab[0]?.word}'"
                </p>
                <textarea 
                  className="w-full mt-2 p-2 border rounded text-sm"
                  placeholder="Write your sentence here..."
                  rows="2"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "writing") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Pencil className="w-6 h-6 text-[#8C4D26]" /> 
            Writing Practice
            {completedSections.includes("writing") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <p className="mb-4 text-[#5A321E]">
                Write about the story or create your own sentences!
              </p>
              
              <div className="mb-4 p-4 bg-[#FFF8E7] rounded-lg">
                <h3 className="font-semibold text-[#6E2C05] mb-2">Writing Prompts:</h3>
                <ul className="text-[#5A321E] text-sm space-y-1 list-disc list-inside">
                  <li>What did you like about the story?</li>
                  <li>What would you do if you were the bee/kitten?</li>
                  <li>Create a different ending for the story</li>
                  <li>Write about your favorite animal</li>
                </ul>
              </div>

              <textarea
                value={writingText}
                onChange={(e) => setWritingText(e.target.value)}
                className="w-full h-48 border rounded-lg p-4 text-[#5A321E] focus:ring-[#FFD36E] focus:border-[#FFD36E] resize-none"
                placeholder="Start writing here... You can write about the story, create your own sentences, or practice the vocabulary words!"
              />
              
              <div className="flex gap-2 mt-3">
                <button 
                  onClick={() => speakSentence(writingText)}
                  disabled={!writingText.trim()}
                  className="px-4 py-2 bg-[#6E2C05] text-white rounded disabled:opacity-50"
                >
                  🔊 Read Aloud
                </button>
                <button 
                  onClick={() => setWritingText("")}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-3">Writing Tips</h3>
              <ul className="text-blue-700 text-sm space-y-2 mb-4">
                <li>• Start each sentence with a capital letter</li>
                <li>• Use punctuation marks (. ! ?)</li>
                <li>• Leave spaces between words</li>
                <li>• Use describing words (colors, sizes, feelings)</li>
                <li>• Read your writing out loud to check it</li>
              </ul>

              <div className="bg-white p-3 rounded border">
                <h4 className="font-medium text-blue-800 mb-2">Example Sentences:</h4>
                <div className="text-blue-700 text-sm space-y-1">
                  <p>"The little bee worked very hard."</p>
                  <p>"I like the part when the sun came out."</p>
                  <p>"If I were the bee, I would make sweet honey."</p>
                </div>
              </div>

              {writingText.length > 0 && (
                <div className="mt-4 p-3 bg-green-50 rounded border border-green-200">
                  <h4 className="font-medium text-green-800 mb-1">Word Count: {writingText.split(/\s+/).filter(word => word.length > 0).length}</h4>
                  <p className="text-green-700 text-xs">Great job writing! Keep going!</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Comprehension Quiz */}
      {(activeTab === "all" || activeTab === "stories") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-[#8C4D26]" /> 
            Comprehension Check
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentStory.quiz.map((q, i) => (
              <div key={i} className="p-4 bg-[#FFF8E7] rounded-lg border border-gray-100">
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
                          ? "bg-[#FFD36E] border-[#F59E0B] scale-[1.02]"
                          : "bg-white border-gray-200 hover:border-[#FFD36E]"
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
                      : `❌ The correct answer is: ${q.correct}`}
                  </p>
                )}
              </div>
            ))}
          </div>

          {!showResults ? (
            <button
              onClick={checkResults}
              className="mt-6 bg-[#6E2C05] hover:bg-[#8C4D26] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
            >
              <CheckCircle className="w-5 h-5" />
              Check All Answers
            </button>
          ) : (
            <div className="mt-6 text-center">
              <p className="text-green-600 font-semibold text-lg mb-4 flex items-center justify-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                Excellent reading comprehension! 🌟
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={resetLesson}
                  className="bg-[#8C4D26] hover:bg-[#6E2C05] text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Try Again
                </button>
                <button
                  onClick={downloadCertificate}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Get Certificate
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {(activeTab === "all" || activeTab === "videos") && (
        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Play className="w-6 h-6 text-[#8C4D26]" /> 
            Watch & Learn
          </h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6E2C05] mx-auto mb-4"></div>
              <p className="text-[#5A321E]">Loading educational videos...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, i) => (
                <div key={i} className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow border border-gray-200">
                  <div className="bg-gray-200 h-40 flex items-center justify-center text-gray-400">
                    📺 Video {i + 1}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-[#5A321E] mb-2 line-clamp-2">
                      {video.snippet.title}
                    </h3>
                    <button className="w-full bg-[#6E2C05] hover:bg-[#8C4D26] text-white py-2 rounded font-semibold transition-colors">
                      Watch Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
            <h3 className="font-semibold text-orange-800 mb-2">Video Learning Tips</h3>
            <ul className="text-orange-700 text-sm space-y-1 list-disc list-inside">
              <li>Watch with sound so you can hear the pronunciation</li>
              <li>Repeat words and sentences after the video</li>
              <li>Pause and practice difficult words</li>
              <li>Watch the same video multiple times to improve</li>
            </ul>
          </div>
        </section>
      )}

      {/* Progress Summary */}
      {showResults && (
        <div className="mt-8 p-6 bg-white rounded-xl shadow-md">
          <h3 className="text-xl font-semibold text-[#6E2C05] mb-4 text-center">Your English Progress</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Listening", completed: completedSections.includes("listening"), icon: "👂" },
              { name: "Vocabulary", completed: completedSections.includes("vocabulary"), icon: "📚" },
              { name: "Speaking", completed: completedSections.includes("speaking"), icon: "🎤" },
              { name: "Writing", completed: completedSections.includes("writing"), icon: "✏️" }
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

export default EnglishActivitiesLesson;
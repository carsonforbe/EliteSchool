import React, { useState, useEffect, useMemo } from "react";
import { X } from "lucide-react";
import { gameQuestions } from "./gameData"; // Import the questions

// Helper function to shuffle an array
const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

// --- Reusable Game Modal ---
const GameModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-stone-50 rounded-xl p-6 md:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-tan-400">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-800">{title}</h2>
          <button onClick={onClose} className="text-stone-600 hover:text-tan-500 transition-colors">
            <X size={28} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

// --- Reusable Quiz Game Component ---
const QuizGame = ({ questions }) => {
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    // Shuffle questions once when the component mounts or questions prop changes
    setShuffledQuestions(shuffleArray(questions));
  }, [questions]);

  const handleAnswer = (option) => {
    if (showResult) return; // Prevent changing answer after submission
    setSelectedOption(option);
  };
  
  const handleSubmit = () => {
      setShowResult(true);
      if (selectedOption === shuffledQuestions[currentQuestionIndex].answer) {
          setScore(prev => prev + 1);
      }
  }

  const nextQuestion = () => {
    setShowResult(false);
    setSelectedOption(null);
    setCurrentQuestionIndex(prev => prev + 1);
  };

  if (shuffledQuestions.length === 0) {
    return <p className="text-center font-serif text-stone-700">Loading questions...</p>;
  }

  if (currentQuestionIndex >= shuffledQuestions.length) {
    return (
      <div className="text-center font-serif text-stone-800">
        <h3 className="text-2xl mb-4">Quiz Complete!</h3>
        <p className="text-xl">Your Score: {score} / {shuffledQuestions.length}</p>
      </div>
    );
  }

  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  return (
    <div>
      <h3 className="text-lg md:text-xl font-serif mb-6 text-stone-800 leading-relaxed">{currentQuestion.question}</h3>
      <div className="space-y-3">
        {currentQuestion.options.map(option => {
          const isSelected = selectedOption === option;
          const isCorrect = currentQuestion.answer === option;
          
          let buttonClass = 'bg-white hover:bg-tan-100'; // Default
          if(showResult) {
              if(isCorrect) {
                  buttonClass = 'bg-green-200 border-green-500';
              } else if (isSelected && !isCorrect) {
                  buttonClass = 'bg-red-200 border-red-500';
              }
          } else if (isSelected) {
              buttonClass = 'bg-tan-300 border-tan-500';
          }

          return (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              disabled={showResult}
              className={`block w-full text-left p-4 rounded-lg border-2 transition-all font-serif text-stone-800 text-base md:text-lg ${buttonClass}`}
            >
              {option}
            </button>
          );
        })}
      </div>
       <div className="mt-8 flex justify-end">
        {!showResult ? (
          <button 
            onClick={handleSubmit} 
            disabled={!selectedOption}
            className="bg-tan-500 hover:bg-tan-600 text-white font-serif py-3 px-8 rounded-lg transition-colors disabled:bg-stone-300 disabled:cursor-not-allowed"
          >
            Submit
          </button>
        ) : (
          <button onClick={nextQuestion} className="bg-stone-800 hover:bg-stone-700 text-white font-serif py-3 px-8 rounded-lg transition-colors">
            Next
          </button>
        )}
      </div>
    </div>
  );
};

// --- Reusable Matching Game Component ---
const MatchingGame = ({ items }) => {
    const [shuffledItems, setShuffledItems] = useState([]);
    const [shuffledMatches, setShuffledMatches] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [selectedMatch, setSelectedMatch] = useState(null);
    const [correctPairs, setCorrectPairs] = useState([]);
    const [feedback, setFeedback] = useState('');

    useEffect(() => {
        setShuffledItems(shuffleArray(items));
        setShuffledMatches(shuffleArray(items.map(i => i.match)));
    }, [items]);

    useEffect(() => {
        if (selectedItem && selectedMatch) {
            const correctMatch = items.find(i => i.item === selectedItem)?.match === selectedMatch;
            if (correctMatch) {
                setCorrectPairs(prev => [...prev, selectedItem]);
                setFeedback('Correct! 🎉');
            } else {
                setFeedback('Not a match. Try again!');
            }
            // Reset selection after a short delay
            setTimeout(() => {
                setSelectedItem(null);
                setSelectedMatch(null);
                setFeedback('');
            }, 1200);
        }
    }, [selectedItem, selectedMatch, items]);
    
    if (correctPairs.length === items.length) {
        return (
            <div className="text-center font-serif text-stone-800">
                <h3 className="text-2xl mb-4">Congratulations!</h3>
                <p className="text-xl">You've matched all the pairs!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h3 className="font-serif text-xl mb-4 text-center text-stone-700">Items</h3>
                <div className="space-y-3">
                    {shuffledItems.map(({ item }) => (
                        <button
                            key={item}
                            onClick={() => setSelectedItem(item)}
                            disabled={correctPairs.includes(item) || selectedItem === item}
                            className={`block w-full p-3 rounded-lg border-2 transition-colors font-serif text-stone-800 ${selectedItem === item ? 'bg-tan-300' : 'bg-white'} ${correctPairs.includes(item) ? 'bg-green-200 cursor-not-allowed' : 'hover:bg-tan-100'}`}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>
            <div>
                <h3 className="font-serif text-xl mb-4 text-center text-stone-700">Matches</h3>
                <div className="space-y-3">
                    {shuffledMatches.map(match => (
                         <button
                            key={match}
                            onClick={() => setSelectedMatch(match)}
                            disabled={selectedMatch === match || items.some(i => i.match === match && correctPairs.includes(i.item))}
                            className={`block w-full p-3 rounded-lg border-2 transition-colors font-serif text-stone-800 ${selectedMatch === match ? 'bg-tan-300' : 'bg-white'} ${items.some(i => i.match === match && correctPairs.includes(i.item)) ? 'bg-green-200 cursor-not-allowed' : 'hover:bg-tan-100'}`}
                        >
                            {match}
                        </button>
                    ))}
                </div>
            </div>
            <p className="md:col-span-2 text-center text-lg font-serif text-stone-800 h-6">{feedback}</p>
        </div>
    );
};

// --- Main Page Component ---
const ScienceGames = () => {
  const [activeGame, setActiveGame] = useState(null);
  const [selectedGrade, setSelectedGrade] = useState(1);

  // Memoize games to avoid re-calculation on every render
  const availableGames = useMemo(() => {
    const topics = [...new Set(gameQuestions.map(q => q.topic))];
    const games = topics.map(topic => {
      const questionsForTopicAndGrade = gameQuestions.filter(q => q.topic === topic && q.grade === selectedGrade);
      
      const quizQuestions = questionsForTopicAndGrade.filter(q => q.type === 'quiz');
      const matchItems = questionsForTopicAndGrade.filter(q => q.type === 'match');
      
      const gameTypes = [];
      if (quizQuestions.length > 0) {
        gameTypes.push({
            id: `${topic}-quiz-g${selectedGrade}`,
            title: `${topic} Quiz`,
            component: <QuizGame questions={quizQuestions} />,
            hasContent: true,
        });
      }
      if (matchItems.length > 0) {
        gameTypes.push({
            id: `${topic}-match-g${selectedGrade}`,
            title: `${topic} Matching`,
            component: <MatchingGame items={matchItems} />,
            hasContent: true,
        });
      }
      return gameTypes;
    }).flat(); // Flatten the array of arrays
    
    return games;
  }, [selectedGrade]);

  return (
    <div className="min-h-screen bg-[#F5F5DC] text-[#8B4513] font-serif p-4 sm:p-8">
      <header className="max-w-7xl mx-auto mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold">Science Discovery Games</h1>
        <p className="text-lg opacity-80 mt-4">Interactive adventures aligned with the Kenyan CBC curriculum</p>
      </header>
      
      <div className="max-w-xl mx-auto mb-12">
        <label htmlFor="grade-select" className="block text-lg font-bold mb-2 text-center">Select Your Grade Level:</label>
        <select 
          id="grade-select"
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(Number(e.target.value))}
          className="block w-full p-3 bg-white border-2 border-tan-400 rounded-lg text-lg font-serif shadow-sm focus:ring-2 focus:ring-tan-500 focus:border-tan-500"
        >
          {Array.from({ length: 9 }, (_, i) => i + 1).map(grade => (
            <option key={grade} value={grade}>Grade {grade}</option>
          ))}
        </select>
      </div>

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {availableGames.length > 0 ? availableGames.map(game => (
          <div 
            key={game.id} 
            className="bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-[#D2B48C] cursor-pointer group"
            onClick={() => setActiveGame(game)}
          >
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2 group-hover:text-tan-600 transition-colors">{game.title}</h2>
              <p className="text-sm opacity-70">Click to play this game for Grade {selectedGrade}</p>
            </div>
          </div>
        )) : (
          <p className="col-span-full text-center text-xl text-stone-600">No games available for this grade yet. Please select another grade.</p>
        )}
      </main>

      {activeGame && (
        <GameModal isOpen={!!activeGame} onClose={() => setActiveGame(null)} title={activeGame.title}>
          {activeGame.component}
        </GameModal>
      )}
    </div>
  );
};

export default ScienceGames;
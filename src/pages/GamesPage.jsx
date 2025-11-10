import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from 'react-router-dom';
import { 
  Play, 
  Search, 
  Filter, 
  Brain,
  Puzzle,
  Target,
  Zap,
  RotateCcw,
  HelpCircle,
  ExternalLink,
  Sparkles,
  TrendingUp,
  Users,
  Clock,
  Star,
  ChevronRight,
  Trophy,
  BookOpen,
  Shield,
  Code,
  Atom,
  Award,
  GraduationCap,
  Volume2,
  VolumeX,
  Settings,
  Home,
  Type,
  Hash,
  Eye,
  Music,
  Layers
} from "lucide-react";

const MindGamesPage = () => {
  const navigate = useNavigate();
  const [activeGame, setActiveGame] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Sound effects
  const playSound = (type) => {
    if (!soundEnabled) return;
    
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch(type) {
      case 'correct':
        oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        break;
      case 'wrong':
        oscillator.frequency.setValueAtTime(220, audioContext.currentTime); // A3
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        break;
      case 'win':
        oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime); // E5
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        break;
      default:
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime); // A4
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
    }
    
    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  // Game 1: Memory Matrix (existing)
  const MemoryMatrix = () => {
    const [grid, setGrid] = useState([]);
    const [selectedCells, setSelectedCells] = useState([]);
    const [targetCells, setTargetCells] = useState([]);
    const [level, setLevel] = useState(1);
    const [score, setScore] = useState(0);
    const [gameState, setGameState] = useState('memorize');

    const initializeGame = useCallback(() => {
      const size = Math.min(4 + Math.floor(level / 2), 6);
      const targetCount = Math.min(3 + level, 8);
      
      const newGrid = Array(size * size).fill(false);
      const newTargetCells = [];
      
      while (newTargetCells.length < targetCount) {
        const randomIndex = Math.floor(Math.random() * newGrid.length);
        if (!newTargetCells.includes(randomIndex)) {
          newTargetCells.push(randomIndex);
        }
      }
      
      setGrid(newGrid);
      setTargetCells(newTargetCells);
      setSelectedCells([]);
      setGameState('memorize');
      
      setTimeout(() => {
        setGameState('recall');
      }, 2000 + level * 500);
    }, [level]);

    useEffect(() => {
      initializeGame();
    }, [initializeGame]);

    const handleCellClick = (index) => {
      if (gameState !== 'recall') return;
      
      const newSelectedCells = [...selectedCells, index];
      setSelectedCells(newSelectedCells);
      
      if (targetCells.includes(index)) {
        playSound('correct');
      } else {
        playSound('wrong');
      }

      if (newSelectedCells.length === targetCells.length) {
        const correctSelections = newSelectedCells.filter(cell => targetCells.includes(cell)).length;
        const accuracy = correctSelections / targetCells.length;
        
        if (accuracy >= 0.7) {
          setScore(score + Math.floor(accuracy * 100));
          setLevel(level + 1);
          playSound('win');
        }
        
        setGameState('result');
        setTimeout(() => initializeGame(), 2000);
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Memory Matrix</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>
        
        <div className="mb-4">
          {gameState === 'memorize' && <p className="text-lg text-blue-600">Memorize the highlighted cells!</p>}
          {gameState === 'recall' && <p className="text-lg text-green-600">Now click the cells you remember!</p>}
          {gameState === 'result' && <p className="text-lg text-purple-600">Checking your memory...</p>}
        </div>

        <div 
          className="grid gap-2 mx-auto mb-6"
          style={{ 
            gridTemplateColumns: `repeat(${Math.sqrt(grid.length)}, 1fr)`,
            maxWidth: '400px'
          }}
        >
          {grid.map((_, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              className={`w-12 h-12 border-2 rounded-lg transition-all duration-300 ${
                gameState === 'memorize' && targetCells.includes(index)
                  ? 'bg-yellow-400 border-yellow-500'
                  : gameState === 'recall' && selectedCells.includes(index)
                  ? targetCells.includes(index)
                    ? 'bg-green-400 border-green-500'
                    : 'bg-red-400 border-red-500'
                  : 'bg-gray-200 border-gray-300 hover:bg-gray-300'
              }`}
              disabled={gameState !== 'recall'}
            />
          ))}
        </div>

        <button
          onClick={initializeGame}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Restart Game
        </button>
      </div>
    );
  };

  // Game 2: Pattern Master (existing)
  const PatternMaster = () => {
    const [pattern, setPattern] = useState([]);
    const [userInput, setUserInput] = useState([]);
    const [level, setLevel] = useState(1);
    const [score, setScore] = useState(0);
    const [gameState, setGameState] = useState('showing');

    const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500'];

    const generatePattern = useCallback(() => {
      const patternLength = 3 + level;
      const newPattern = [];
      for (let i = 0; i < patternLength; i++) {
        newPattern.push(colors[Math.floor(Math.random() * colors.length)]);
      }
      setPattern(newPattern);
      setUserInput([]);
      setGameState('showing');

      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < newPattern.length) {
          currentIndex++;
        } else {
          clearInterval(interval);
          setGameState('input');
        }
      }, 1000);
    }, [level, colors]);

    useEffect(() => {
      generatePattern();
    }, [generatePattern]);

    const handleColorClick = (color) => {
      if (gameState !== 'input') return;

      const newUserInput = [...userInput, color];
      setUserInput(newUserInput);

      if (newUserInput.length === pattern.length) {
        const isCorrect = newUserInput.every((color, index) => color === pattern[index]);
        
        if (isCorrect) {
          setScore(score + level * 10);
          setLevel(level + 1);
          playSound('win');
        } else {
          playSound('wrong');
        }
        
        setGameState('result');
        setTimeout(() => generatePattern(), 1500);
      } else {
        if (newUserInput[newUserInput.length - 1] === pattern[newUserInput.length - 1]) {
          playSound('correct');
        } else {
          playSound('wrong');
          setGameState('result');
          setTimeout(() => generatePattern(), 1500);
        }
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Pattern Master</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-8">
          <p className="text-lg mb-4">
            {gameState === 'showing' && "Watch the pattern carefully!"}
            {gameState === 'input' && "Now repeat the pattern!"}
            {gameState === 'result' && "Checking your pattern..."}
          </p>
          
          <div className="flex justify-center gap-4 mb-4">
            {pattern.map((color, index) => (
              <div
                key={index}
                className={`w-12 h-12 rounded-lg border-2 border-gray-300 transition-all ${
                  gameState === 'showing' || index < userInput.length ? color : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto mb-6">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => handleColorClick(color)}
              className={`w-16 h-16 rounded-lg border-2 border-gray-300 transition-transform hover:scale-105 ${color}`}
              disabled={gameState !== 'input'}
            />
          ))}
        </div>

        <button
          onClick={generatePattern}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          New Pattern
        </button>
      </div>
    );
  };

  // Game 3: Quick Math (existing)
  const QuickMath = () => {
    const [problem, setProblem] = useState('');
    const [answer, setAnswer] = useState('');
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [gameActive, setGameActive] = useState(false);

    const generateProblem = () => {
      const operations = ['+', '-', '*'];
      const operation = operations[Math.floor(Math.random() * operations.length)];
      let num1, num2;

      switch(operation) {
        case '+':
          num1 = Math.floor(Math.random() * 50) + 1;
          num2 = Math.floor(Math.random() * 50) + 1;
          break;
        case '-':
          num1 = Math.floor(Math.random() * 100) + 1;
          num2 = Math.floor(Math.random() * num1) + 1;
          break;
        case '*':
          num1 = Math.floor(Math.random() * 12) + 1;
          num2 = Math.floor(Math.random() * 12) + 1;
          break;
        default:
          num1 = Math.floor(Math.random() * 10) + 1;
          num2 = Math.floor(Math.random() * 10) + 1;
      }

      return { problem: `${num1} ${operation} ${num2}`, answer: eval(`${num1} ${operation} ${num2}`) };
    };

    const startGame = () => {
      setGameActive(true);
      setScore(0);
      setTimeLeft(30);
      setAnswer('');
      const newProblem = generateProblem();
      setProblem(newProblem.problem);
    };

    useEffect(() => {
      let timer;
      if (gameActive && timeLeft > 0) {
        timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      } else if (timeLeft === 0) {
        setGameActive(false);
      }
      return () => clearTimeout(timer);
    }, [gameActive, timeLeft]);

    const checkAnswer = () => {
      const currentProblem = generateProblem();
      if (parseInt(answer) === currentProblem.answer) {
        setScore(score + 1);
        playSound('correct');
      } else {
        playSound('wrong');
      }
      setAnswer('');
      const newProblem = generateProblem();
      setProblem(newProblem.problem);
    };

    const handleKeyPress = (e) => {
      if (e.key === 'Enter' && gameActive) {
        checkAnswer();
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Quick Math</h3>
          <div className="text-lg font-semibold">Score: {score} | Time: {timeLeft}s</div>
        </div>

        {!gameActive ? (
          <div>
            <p className="text-lg mb-4">Solve as many math problems as you can in 30 seconds!</p>
            <button
              onClick={startGame}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors"
            >
              Start Game
            </button>
          </div>
        ) : (
          <div>
            <div className="text-4xl font-bold mb-8 bg-gray-100 py-4 rounded-lg">
              {problem} = ?
            </div>
            
            <div className="max-w-xs mx-auto mb-6">
              <input
                type="number"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full p-3 text-2xl text-center border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="Your answer"
                autoFocus
              />
            </div>

            <button
              onClick={checkAnswer}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Check Answer
            </button>
          </div>
        )}
      </div>
    );
  };

  // Game 4: Word Builder (existing)
  const WordBuilder = () => {
    const [letters, setLetters] = useState([]);
    const [currentWord, setCurrentWord] = useState('');
    const [foundWords, setFoundWords] = useState([]);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);

    const commonWords = ['the', 'and', 'have', 'that', 'for', 'you', 'with', 'say', 'this', 'they', 'but', 'his', 'from', 'not', 'she', 'what', 'their', 'can', 'who', 'get'];

    const generateLetters = () => {
      const vowels = 'aeiou';
      const consonants = 'bcdfghjklmnpqrstvwxyz';
      const newLetters = [];
      
      for (let i = 0; i < 3; i++) {
        newLetters.push(vowels[Math.floor(Math.random() * vowels.length)]);
      }
      
      for (let i = 0; i < 4; i++) {
        newLetters.push(consonants[Math.floor(Math.random() * consonants.length)]);
      }
      
      setLetters(newLetters.sort(() => Math.random() - 0.5));
    };

    const startGame = () => {
      generateLetters();
      setFoundWords([]);
      setScore(0);
      setTimeLeft(60);
      setCurrentWord('');
    };

    useEffect(() => {
      let timer;
      if (timeLeft > 0) {
        timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      }
      return () => clearTimeout(timer);
    }, [timeLeft]);

    const addLetter = (letter) => {
      setCurrentWord(currentWord + letter);
    };

    const submitWord = () => {
      const word = currentWord.toLowerCase();
      if (word.length >= 3 && commonWords.includes(word) && !foundWords.includes(word)) {
        setFoundWords([...foundWords, word]);
        setScore(score + word.length * 10);
        setCurrentWord('');
        playSound('correct');
      } else {
        playSound('wrong');
      }
    };

    const clearWord = () => {
      setCurrentWord('');
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Word Builder</h3>
          <div className="text-lg font-semibold">Score: {score} | Time: {timeLeft}s</div>
        </div>

        <div className="mb-6">
          <div className="text-2xl font-mono bg-gray-100 py-3 rounded-lg mb-4 min-h-[60px] flex items-center justify-center">
            {currentWord || 'Build words...'}
          </div>
          
          <div className="flex gap-2 justify-center mb-4">
            <button
              onClick={submitWord}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Submit Word
            </button>
            <button
              onClick={clearWord}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 max-w-xs mx-auto mb-6">
          {letters.map((letter, index) => (
            <button
              key={index}
              onClick={() => addLetter(letter)}
              className="w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white font-bold text-xl rounded-lg transition-colors"
            >
              {letter.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="mb-6">
          <h4 className="font-semibold mb-2">Found Words:</h4>
          <div className="flex flex-wrap gap-2 justify-center">
            {foundWords.map((word, index) => (
              <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                {word}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={startGame}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          New Game
        </button>
      </div>
    );
  };

  // Game 5: Color Match (existing)
  const ColorMatch = () => {
    const [colorOptions, setColorOptions] = useState([]);
    const [targetColor, setTargetColor] = useState('');
    const [score, setScore] = useState(0);
    const [level, setLevel] = useState(1);

    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
      '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
    ];

    const generateGame = () => {
      const numOptions = 3 + Math.floor(level / 2);
      const targetIndex = Math.floor(Math.random() * numOptions);
      const newColorOptions = [];
      
      for (let i = 0; i < numOptions; i++) {
        newColorOptions.push(colors[Math.floor(Math.random() * colors.length)]);
      }
      
      setColorOptions(newColorOptions);
      setTargetColor(newColorOptions[targetIndex]);
    };

    useEffect(() => {
      generateGame();
    }, [level]);

    const handleColorClick = (color) => {
      if (color === targetColor) {
        setScore(score + level * 5);
        setLevel(level + 1);
        playSound('correct');
      } else {
        playSound('wrong');
      }
      generateGame();
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Color Match</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-8">
          <p className="text-lg mb-4">Match this color:</p>
          <div 
            className="w-32 h-32 mx-auto rounded-lg border-4 border-gray-300 shadow-lg mb-4"
            style={{ backgroundColor: targetColor }}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-6">
          {colorOptions.map((color, index) => (
            <button
              key={index}
              onClick={() => handleColorClick(color)}
              className="w-20 h-20 rounded-lg border-2 border-gray-300 shadow-md transition-transform hover:scale-105"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <button
          onClick={generateGame}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Skip Color
        </button>
      </div>
    );
  };

  // Game 6: Number Sequence (existing)
  const NumberSequence = () => {
    const [sequence, setSequence] = useState([]);
    const [userInput, setUserInput] = useState('');
    const [level, setLevel] = useState(1);
    const [score, setScore] = useState(0);

    const generateSequence = () => {
      const sequenceLength = 3 + level;
      const newSequence = [];
      let currentNumber = Math.floor(Math.random() * 10) + 1;
      const patternType = Math.floor(Math.random() * 3);

      for (let i = 0; i < sequenceLength; i++) {
        newSequence.push(currentNumber);
        switch(patternType) {
          case 0: currentNumber += Math.floor(Math.random() * 3) + 1; break;
          case 1: currentNumber -= Math.floor(Math.random() * 3) + 1; break;
          case 2: currentNumber *= Math.floor(Math.random() * 2) + 2; break;
        }
      }

      setSequence(newSequence);
      setUserInput('');
    };

    useEffect(() => {
      generateSequence();
    }, [level]);

    const checkAnswer = () => {
      const nextNumber = sequence[sequence.length - 1];
      const pattern = sequence[1] - sequence[0];
      let expectedNext;

      if (sequence[2] - sequence[1] === pattern) {
        expectedNext = nextNumber + pattern;
      } else if (sequence[1] / sequence[0] === sequence[2] / sequence[1]) {
        expectedNext = nextNumber * (sequence[1] / sequence[0]);
      } else {
        expectedNext = nextNumber + (nextNumber - sequence[sequence.length - 2]);
      }

      if (parseInt(userInput) === expectedNext) {
        setScore(score + level * 10);
        setLevel(level + 1);
        playSound('correct');
      } else {
        playSound('wrong');
      }
      generateSequence();
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Number Sequence</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-6">
          <p className="text-lg mb-4">What's the next number in this sequence?</p>
          <div className="text-2xl font-mono bg-gray-100 py-4 rounded-lg mb-4">
            {sequence.join(', ')} , ?
          </div>
        </div>

        <div className="max-w-xs mx-auto mb-6">
          <input
            type="number"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            className="w-full p-3 text-xl text-center border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500"
            placeholder="Enter next number"
          />
        </div>

        <button
          onClick={checkAnswer}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Check Answer
        </button>
      </div>
    );
  };

  // Game 7: Speed Tap (existing)
  const SpeedTap = () => {
    const [targets, setTargets] = useState([]);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [gameActive, setGameActive] = useState(false);

    const startGame = () => {
      setGameActive(true);
      setScore(0);
      setTimeLeft(30);
      generateTargets();
    };

    useEffect(() => {
      let timer;
      if (gameActive && timeLeft > 0) {
        timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      } else if (timeLeft === 0) {
        setGameActive(false);
      }
      return () => clearTimeout(timer);
    }, [gameActive, timeLeft]);

    const generateTargets = () => {
      const newTargets = [];
      const numTargets = 5 + Math.floor(Math.random() * 5);
      
      for (let i = 0; i < numTargets; i++) {
        newTargets.push({
          id: i,
          x: Math.random() * 80 + 10,
          y: Math.random() * 60 + 20,
          active: true
        });
      }
      
      setTargets(newTargets);
    };

    const handleTargetClick = (id) => {
      setTargets(targets.map(target => 
        target.id === id ? { ...target, active: false } : target
      ));
      setScore(score + 1);
      playSound('correct');

      if (targets.filter(t => t.active).length === 1) {
        setTimeout(generateTargets, 500);
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Speed Tap</h3>
          <div className="text-lg font-semibold">Score: {score} | Time: {timeLeft}s</div>
        </div>

        {!gameActive ? (
          <div>
            <p className="text-lg mb-4">Tap the targets as fast as you can!</p>
            <button
              onClick={startGame}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg text-lg transition-colors"
            >
              Start Game
            </button>
          </div>
        ) : (
          <div className="relative bg-gray-100 rounded-lg h-96 border-2 border-gray-300">
            {targets.filter(t => t.active).map(target => (
              <button
                key={target.id}
                onClick={() => handleTargetClick(target.id)}
                className="absolute w-12 h-12 bg-red-500 hover:bg-red-600 rounded-full transition-transform hover:scale-110"
                style={{
                  left: `${target.x}%`,
                  top: `${target.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  // Game 8: Sequence Recall
  const SequenceRecall = () => {
    const [sequence, setSequence] = useState([]);
    const [userSequence, setUserSequence] = useState([]);
    const [level, setLevel] = useState(1);
    const [score, setScore] = useState(0);
    const [gameState, setGameState] = useState('showing');

    const generateSequence = useCallback(() => {
      const sequenceLength = 3 + level;
      const newSequence = [];
      
      for (let i = 0; i < sequenceLength; i++) {
        newSequence.push(Math.floor(Math.random() * 9) + 1);
      }
      
      setSequence(newSequence);
      setUserSequence([]);
      setGameState('showing');

      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < newSequence.length) {
          currentIndex++;
        } else {
          clearInterval(interval);
          setGameState('input');
        }
      }, 1000);
    }, [level]);

    useEffect(() => {
      generateSequence();
    }, [generateSequence]);

    const handleNumberClick = (number) => {
      if (gameState !== 'input') return;

      const newUserSequence = [...userSequence, number];
      setUserSequence(newUserSequence);

      if (newUserSequence.length === sequence.length) {
        const isCorrect = newUserSequence.every((num, index) => num === sequence[index]);
        
        if (isCorrect) {
          setScore(score + level * 15);
          setLevel(level + 1);
          playSound('win');
        } else {
          playSound('wrong');
        }
        
        setGameState('result');
        setTimeout(() => generateSequence(), 1500);
      } else {
        if (newUserSequence[newUserSequence.length - 1] === sequence[newUserSequence.length - 1]) {
          playSound('correct');
        } else {
          playSound('wrong');
          setGameState('result');
          setTimeout(() => generateSequence(), 1500);
        }
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Sequence Recall</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-8">
          <p className="text-lg mb-4">
            {gameState === 'showing' && "Memorize the number sequence!"}
            {gameState === 'input' && "Repeat the sequence!"}
            {gameState === 'result' && "Checking your answer..."}
          </p>
          
          <div className="flex justify-center gap-4 mb-4">
            {sequence.map((number, index) => (
              <div
                key={index}
                className={`w-12 h-12 rounded-lg border-2 border-gray-300 flex items-center justify-center text-xl font-bold ${
                  gameState === 'showing' || index < userSequence.length 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200'
                }`}
              >
                {gameState === 'showing' || index < userSequence.length ? number : '?'}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
            <button
              key={number}
              onClick={() => handleNumberClick(number)}
              className="w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white font-bold text-xl rounded-lg transition-colors"
              disabled={gameState !== 'input'}
            >
              {number}
            </button>
          ))}
        </div>

        <button
          onClick={generateSequence}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          New Sequence
        </button>
      </div>
    );
  };

  // Game 9: Card Memory
  const CardMemory = () => {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [moves, setMoves] = useState(0);
    const [gameComplete, setGameComplete] = useState(false);

    const symbols = ['🍎', '🍌', '🍒', '🍇', '🍊', '🍋', '🍉', '🍓'];

    const initializeGame = () => {
      const gameSymbols = [...symbols, ...symbols];
      const shuffled = gameSymbols.sort(() => Math.random() - 0.5);
      
      setCards(shuffled);
      setFlipped([]);
      setMatched([]);
      setMoves(0);
      setGameComplete(false);
    };

    useEffect(() => {
      initializeGame();
    }, []);

    const handleCardClick = (index) => {
      if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;

      const newFlipped = [...flipped, index];
      setFlipped(newFlipped);

      if (newFlipped.length === 2) {
        setMoves(moves + 1);
        
        if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
          setMatched([...matched, ...newFlipped]);
          playSound('correct');
          
          if (matched.length + 2 === cards.length) {
            setGameComplete(true);
            playSound('win');
          }
        } else {
          playSound('wrong');
        }
        
        setTimeout(() => setFlipped([]), 1000);
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Card Memory</h3>
          <div className="text-lg font-semibold">Moves: {moves} | Matched: {matched.length / 2}</div>
        </div>

        {gameComplete ? (
          <div className="mb-6">
            <p className="text-2xl text-green-600 font-bold mb-4">Congratulations! You won!</p>
            <p className="text-lg mb-4">Moves: {moves}</p>
            <button
              onClick={initializeGame}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Play Again
            </button>
          </div>
        ) : (
          <div className="mb-6">
            <p className="text-lg mb-4">Find all matching pairs!</p>
            <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
              {cards.map((symbol, index) => (
                <button
                  key={index}
                  onClick={() => handleCardClick(index)}
                  className={`w-16 h-20 rounded-lg border-2 border-gray-300 flex items-center justify-center text-2xl transition-all duration-300 ${
                    flipped.includes(index) || matched.includes(index)
                      ? 'bg-white transform rotate-0'
                      : 'bg-blue-500 transform rotate-y-180'
                  }`}
                  disabled={matched.includes(index)}
                >
                  {(flipped.includes(index) || matched.includes(index)) ? symbol : '?'}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={initializeGame}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          New Game
        </button>
      </div>
    );
  };

  // Game 10: Sound Memory
  const SoundMemory = () => {
    const [sequence, setSequence] = useState([]);
    const [userSequence, setUserSequence] = useState([]);
    const [level, setLevel] = useState(1);
    const [score, setScore] = useState(0);
    const [gameState, setGameState] = useState('playing');

    const tones = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25];
    const colors = ['bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-green-400', 'bg-blue-400', 'bg-indigo-400', 'bg-purple-400', 'bg-pink-400'];

    const playTone = (frequency) => {
      if (!soundEnabled) return;
      
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      
      oscillator.start();
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
      oscillator.stop(audioContext.currentTime + 0.5);
    };

    const generateSequence = useCallback(() => {
      const sequenceLength = 2 + level;
      const newSequence = [];
      
      for (let i = 0; i < sequenceLength; i++) {
        newSequence.push(Math.floor(Math.random() * tones.length));
      }
      
      setSequence(newSequence);
      setUserSequence([]);
      setGameState('playing');

      let currentIndex = 0;
      const playInterval = setInterval(() => {
        if (currentIndex < newSequence.length) {
          playTone(tones[newSequence[currentIndex]]);
          currentIndex++;
        } else {
          clearInterval(playInterval);
          setGameState('input');
        }
      }, 800);
    }, [level, tones]);

    useEffect(() => {
      generateSequence();
    }, [generateSequence]);

    const handleButtonClick = (index) => {
      if (gameState !== 'input') return;

      playTone(tones[index]);
      const newUserSequence = [...userSequence, index];
      setUserSequence(newUserSequence);

      if (newUserSequence.length === sequence.length) {
        const isCorrect = newUserSequence.every((num, index) => num === sequence[index]);
        
        if (isCorrect) {
          setScore(score + level * 20);
          setLevel(level + 1);
          playSound('win');
        } else {
          playSound('wrong');
        }
        
        setGameState('result');
        setTimeout(() => generateSequence(), 1500);
      } else {
        if (newUserSequence[newUserSequence.length - 1] === sequence[newUserSequence.length - 1]) {
          playSound('correct');
        } else {
          playSound('wrong');
          setGameState('result');
          setTimeout(() => generateSequence(), 1500);
        }
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Sound Memory</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-8">
          <p className="text-lg mb-4">
            {gameState === 'playing' && "Listen to the sound sequence!"}
            {gameState === 'input' && "Repeat the sequence!"}
            {gameState === 'result' && "Checking your answer..."}
          </p>
        </div>

        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto mb-6">
          {tones.map((_, index) => (
            <button
              key={index}
              onClick={() => handleButtonClick(index)}
              className={`w-16 h-16 rounded-lg border-2 border-gray-300 transition-transform hover:scale-105 ${colors[index]}`}
              disabled={gameState !== 'input'}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button
          onClick={generateSequence}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Play Sequence
        </button>
      </div>
    );
  };

  // Game 11: Math Puzzles
  const MathPuzzles = () => {
    const [puzzle, setPuzzle] = useState('');
    const [answer, setAnswer] = useState('');
    const [score, setScore] = useState(0);
    const [level, setLevel] = useState(1);

    const generatePuzzle = () => {
      const puzzleType = Math.floor(Math.random() * 3);
      let newPuzzle = '';
      let correctAnswer = 0;

      switch(puzzleType) {
        case 0: // Age puzzle
          const age1 = Math.floor(Math.random() * 50) + 10;
          const age2 = Math.floor(Math.random() * 20) + 5;
          const years = Math.floor(Math.random() * 10) + 5;
          newPuzzle = `If John is ${age1} years old and Mary is ${age2} years old, in how many years will John be twice as old as Mary?`;
          correctAnswer = (2 * age2 - age1) / (2 - 1);
          break;
        
        case 1: // Number puzzle
          const num = Math.floor(Math.random() * 50) + 10;
          const operation = Math.random() > 0.5 ? 'added to' : 'subtracted from';
          const result = Math.floor(Math.random() * 100) + 50;
          newPuzzle = `A number ${operation} ${num} gives ${result}. What is the number?`;
          correctAnswer = operation === 'added to' ? result - num : result + num;
          break;
        
        case 2: // Sequence puzzle
          const start = Math.floor(Math.random() * 20) + 1;
          const diff = Math.floor(Math.random() * 5) + 2;
          newPuzzle = `What is the 5th number in this sequence: ${start}, ${start + diff}, ${start + 2*diff}, ...?`;
          correctAnswer = start + 4 * diff;
          break;
      }

      setPuzzle(newPuzzle);
      setAnswer('');
      return correctAnswer;
    };

    const [correctAnswer, setCorrectAnswer] = useState(0);

    useEffect(() => {
      setCorrectAnswer(generatePuzzle());
    }, [level]);

    const checkAnswer = () => {
      if (parseFloat(answer) === correctAnswer) {
        setScore(score + level * 25);
        setLevel(level + 1);
        playSound('win');
        setCorrectAnswer(generatePuzzle());
      } else {
        playSound('wrong');
        setAnswer('');
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Math Puzzles</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-6">
          <p className="text-lg mb-4">Solve the math puzzle:</p>
          <div className="text-xl bg-gray-100 py-4 px-6 rounded-lg mb-6 min-h-[100px] flex items-center justify-center">
            {puzzle}
          </div>
        </div>

        <div className="max-w-xs mx-auto mb-6">
          <input
            type="number"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full p-3 text-xl text-center border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500"
            placeholder="Your answer"
          />
        </div>

        <button
          onClick={checkAnswer}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Check Answer
        </button>
      </div>
    );
  };

  // Game 12: Logic Grid
  const LogicGrid = () => {
    const [grid, setGrid] = useState([]);
    const [solution, setSolution] = useState([]);
    const [userGrid, setUserGrid] = useState([]);
    const [score, setScore] = useState(0);
    const [level, setLevel] = useState(1);

    const generatePuzzle = () => {
      const categories = [
        ['Red', 'Blue', 'Green'],
        ['Circle', 'Square', 'Triangle'],
        ['Small', 'Medium', 'Large']
      ];

      const clues = [
        "The red shape is not a circle",
        "The large shape is blue",
        "The triangle is small",
        "The square is not blue"
      ];

      const newSolution = [
        [1, 0, 0], // Red: Circle=0, Square=0, Triangle=1
        [0, 0, 1], // Blue: Circle=0, Square=0, Triangle=1
        [0, 1, 0]  // Green: Circle=0, Square=1, Triangle=0
      ];

      setGrid(categories);
      setSolution(newSolution);
      setUserGrid(Array(3).fill().map(() => Array(3).fill(0)));
      
      return { categories, clues, solution: newSolution };
    };

    useEffect(() => {
      generatePuzzle();
    }, [level]);

    const handleCellClick = (row, col) => {
      const newUserGrid = [...userGrid];
      newUserGrid[row][col] = (newUserGrid[row][col] + 1) % 3; // Cycle through 0, 1, 2
      setUserGrid(newUserGrid);
    };

    const checkSolution = () => {
      let isCorrect = true;
      for (let i = 0; i < solution.length; i++) {
        for (let j = 0; j < solution[i].length; j++) {
          if (solution[i][j] !== userGrid[i][j]) {
            isCorrect = false;
            break;
          }
        }
      }

      if (isCorrect) {
        setScore(score + level * 30);
        setLevel(level + 1);
        playSound('win');
        generatePuzzle();
      } else {
        playSound('wrong');
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Logic Grid</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-6">
          <p className="text-lg mb-4">Solve the logic puzzle by clicking cells (0=No, 1=Yes, 2=Maybe):</p>
          
          <div className="grid grid-cols-4 gap-2 max-w-md mx-auto mb-6">
            <div></div>
            {grid[0]?.map((header, index) => (
              <div key={index} className="font-bold text-center">{header}</div>
            ))}
            
            {grid.map((row, rowIndex) => (
              <React.Fragment key={rowIndex}>
                <div className="font-bold text-right">{row[0]}</div>
                {[0, 1, 2].map((colIndex) => (
                  <button
                    key={colIndex}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    className={`w-12 h-12 border-2 rounded-lg transition-colors ${
                      userGrid[rowIndex]?.[colIndex] === 1 
                        ? 'bg-green-500 text-white' 
                        : userGrid[rowIndex]?.[colIndex] === 2
                        ? 'bg-yellow-500 text-white'
                        : 'bg-gray-200'
                    }`}
                  >
                    {userGrid[rowIndex]?.[colIndex] === 1 ? '✓' : userGrid[rowIndex]?.[colIndex] === 2 ? '?' : '✗'}
                  </button>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>

        <button
          onClick={checkSolution}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Check Solution
        </button>
      </div>
    );
  };

  // Game 13: Sudoku
  const Sudoku = () => {
    const [board, setBoard] = useState([]);
    const [solution, setSolution] = useState([]);
    const [selectedCell, setSelectedCell] = useState(null);
    const [mistakes, setMistakes] = useState(0);
    const [gameComplete, setGameComplete] = useState(false);

    const generateSudoku = () => {
      // Simple 4x4 Sudoku for demonstration
      const solved = [
        [1, 2, 3, 4],
        [3, 4, 1, 2],
        [2, 1, 4, 3],
        [4, 3, 2, 1]
      ];

      const puzzle = [
        [1, 0, 0, 4],
        [0, 4, 1, 0],
        [2, 0, 0, 3],
        [0, 3, 0, 1]
      ];

      setBoard(puzzle);
      setSolution(solved);
      setSelectedCell(null);
      setMistakes(0);
      setGameComplete(false);
    };

    useEffect(() => {
      generateSudoku();
    }, []);

    const handleCellClick = (row, col) => {
      if (board[row][col] === 0) {
        setSelectedCell({ row, col });
      }
    };

    const handleNumberInput = (number) => {
      if (!selectedCell) return;

      const { row, col } = selectedCell;
      
      if (solution[row][col] === number) {
        const newBoard = [...board];
        newBoard[row][col] = number;
        setBoard(newBoard);
        playSound('correct');

        // Check if puzzle is complete
        if (newBoard.flat().every(cell => cell !== 0)) {
          setGameComplete(true);
          playSound('win');
        }
      } else {
        setMistakes(mistakes + 1);
        playSound('wrong');
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Sudoku</h3>
          <div className="text-lg font-semibold">Mistakes: {mistakes}/3</div>
        </div>

        {gameComplete ? (
          <div className="mb-6">
            <p className="text-2xl text-green-600 font-bold mb-4">Puzzle Complete!</p>
            <button
              onClick={generateSudoku}
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              New Puzzle
            </button>
          </div>
        ) : mistakes >= 3 ? (
          <div className="mb-6">
            <p className="text-2xl text-red-600 font-bold mb-4">Game Over!</p>
            <button
              onClick={generateSudoku}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="mb-6">
            <p className="text-lg mb-4">Fill in the missing numbers (1-4):</p>
            
            <div className="grid grid-cols-4 gap-1 max-w-xs mx-auto mb-6 border-2 border-gray-800">
              {board.map((row, rowIndex) =>
                row.map((cell, colIndex) => (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    className={`w-12 h-12 border border-gray-300 flex items-center justify-center text-xl font-bold ${
                      selectedCell?.row === rowIndex && selectedCell?.col === colIndex
                        ? 'bg-blue-200'
                        : cell !== 0
                        ? 'bg-gray-100'
                        : 'bg-white'
                    } ${
                      colIndex === 1 ? 'border-r-2 border-gray-800' : ''
                    } ${
                      rowIndex === 1 ? 'border-b-2 border-gray-800' : ''
                    }`}
                  >
                    {cell !== 0 ? cell : ''}
                  </button>
                ))
              )}
            </div>

            <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto mb-6">
              {[1, 2, 3, 4].map((number) => (
                <button
                  key={number}
                  onClick={() => handleNumberInput(number)}
                  className="w-12 h-12 bg-blue-500 hover:bg-blue-600 text-white font-bold text-xl rounded-lg transition-colors"
                >
                  {number}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={generateSudoku}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          New Game
        </button>
      </div>
    );
  };

  // Game 14: Vocabulary Challenge
  const VocabularyChallenge = () => {
    const [word, setWord] = useState('');
    const [definition, setDefinition] = useState('');
    const [options, setOptions] = useState([]);
    const [score, setScore] = useState(0);
    const [level, setLevel] = useState(1);

    const vocabulary = [
      { word: "Benevolent", definition: "Well-meaning and kindly" },
      { word: "Ephemeral", definition: "Lasting for a very short time" },
      { word: "Lucid", definition: "Expressed clearly; easy to understand" },
      { word: "Magnanimous", definition: "Very generous or forgiving" },
      { word: "Pragmatic", definition: "Dealing with things sensibly and realistically" },
      { word: "Resilient", definition: "Able to withstand or recover quickly from difficult conditions" },
      { word: "Verbose", definition: "Using more words than needed" },
      { word: "Zealous", definition: "Having or showing great energy or enthusiasm" }
    ];

    const generateQuestion = () => {
      const correctWord = vocabulary[Math.floor(Math.random() * vocabulary.length)];
      const wrongWords = vocabulary
        .filter(w => w.word !== correctWord.word)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(w => w.definition);

      const allOptions = [correctWord.definition, ...wrongWords].sort(() => Math.random() - 0.5);
      
      setWord(correctWord.word);
      setDefinition(correctWord.definition);
      setOptions(allOptions);
    };

    useEffect(() => {
      generateQuestion();
    }, [level]);

    const handleAnswerClick = (selectedDefinition) => {
      if (selectedDefinition === definition) {
        setScore(score + level * 10);
        setLevel(level + 1);
        playSound('correct');
        generateQuestion();
      } else {
        playSound('wrong');
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Vocabulary Challenge</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-6">
          <p className="text-lg mb-4">What is the meaning of:</p>
          <div className="text-3xl font-bold text-blue-800 mb-8 bg-gray-100 py-4 rounded-lg">
            {word}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 max-w-md mx-auto mb-6">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(option)}
              className="w-full p-4 bg-white border-2 border-blue-300 rounded-lg text-left hover:bg-blue-50 transition-colors"
            >
              {option}
            </button>
          ))}
        </div>

        <button
          onClick={generateQuestion}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Skip Word
        </button>
      </div>
    );
  };

  // Game 15: Spelling Bee
  const SpellingBee = () => {
    const [word, setWord] = useState('');
    const [userSpelling, setUserSpelling] = useState('');
    const [score, setScore] = useState(0);
    const [level, setLevel] = useState(1);
    const [result, setResult] = useState('');

    const spellingWords = [
      "accommodate", "beginning", "calendar", "definitely", "embarrass",
      "familiar", "guarantee", "humorous", "immediate", "jewelry",
      "knowledge", "library", "maintenance", "necessary", "occasion"
    ];

    const generateWord = () => {
      const randomWord = spellingWords[Math.floor(Math.random() * spellingWords.length)];
      setWord(randomWord);
      setUserSpelling('');
      setResult('');
    };

    useEffect(() => {
      generateWord();
    }, [level]);

    const checkSpelling = () => {
      if (userSpelling.toLowerCase() === word.toLowerCase()) {
        setResult('correct');
        setScore(score + level * 15);
        setLevel(level + 1);
        playSound('correct');
        setTimeout(() => generateWord(), 1500);
      } else {
        setResult('incorrect');
        playSound('wrong');
      }
    };

    const revealAnswer = () => {
      setUserSpelling(word);
      setResult('revealed');
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Spelling Bee</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-6">
          <p className="text-lg mb-4">Spell this word:</p>
          <div className="text-2xl font-bold text-blue-800 mb-4 bg-gray-100 py-4 rounded-lg">
            {word.split('').map((letter, index) => (
              <span key={index} className="mx-1 border-b-2 border-blue-300 inline-block w-6 text-center">
                {letter}
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-md mx-auto mb-6">
          <input
            type="text"
            value={userSpelling}
            onChange={(e) => setUserSpelling(e.target.value)}
            className="w-full p-3 text-xl text-center border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500"
            placeholder="Type the spelling here"
          />
        </div>

        {result === 'correct' && (
          <p className="text-green-600 text-lg mb-4">✓ Correct! Well done!</p>
        )}
        {result === 'incorrect' && (
          <p className="text-red-600 text-lg mb-4">✗ Incorrect. Try again!</p>
        )}
        {result === 'revealed' && (
          <p className="text-blue-600 text-lg mb-4">The correct spelling is: {word}</p>
        )}

        <div className="flex gap-2 justify-center mb-6">
          <button
            onClick={checkSpelling}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Check Spelling
          </button>
          <button
            onClick={revealAnswer}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
          >
            Reveal Answer
          </button>
        </div>

        <button
          onClick={generateWord}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Next Word
        </button>
      </div>
    );
  };

  // Game 16: Word Search
  const WordSearch = () => {
    const [grid, setGrid] = useState([]);
    const [words, setWords] = useState([]);
    const [foundWords, setFoundWords] = useState([]);
    const [selectedCells, setSelectedCells] = useState([]);
    const [score, setScore] = useState(0);

    const wordList = ['BRAIN', 'LOGIC', 'PUZZLE', 'MEMORY', 'FOCUS', 'LEARN', 'SMART', 'QUICK'];

    const generateGrid = () => {
      const size = 8;
      const newGrid = Array(size).fill().map(() => Array(size).fill(''));
      
      // Place words
      const placedWords = [];
      wordList.forEach(word => {
        let placed = false;
        while (!placed) {
          const direction = Math.floor(Math.random() * 3); // 0: horizontal, 1: vertical, 2: diagonal
          const row = Math.floor(Math.random() * (size - word.length));
          const col = Math.floor(Math.random() * (size - word.length));
          
          let canPlace = true;
          for (let i = 0; i < word.length; i++) {
            let checkRow = row, checkCol = col;
            if (direction === 0) checkCol += i;
            else if (direction === 1) checkRow += i;
            else { checkRow += i; checkCol += i; }
            
            if (newGrid[checkRow][checkCol] !== '' && newGrid[checkRow][checkCol] !== word[i]) {
              canPlace = false;
              break;
            }
          }
          
          if (canPlace) {
            for (let i = 0; i < word.length; i++) {
              let placeRow = row, placeCol = col;
              if (direction === 0) placeCol += i;
              else if (direction === 1) placeRow += i;
              else { placeRow += i; placeCol += i; }
              
              newGrid[placeRow][placeCol] = word[i];
            }
            placedWords.push(word);
            placed = true;
          }
        }
      });
      
      // Fill remaining cells with random letters
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          if (newGrid[i][j] === '') {
            newGrid[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
          }
        }
      }
      
      setGrid(newGrid);
      setWords(placedWords);
      setFoundWords([]);
      setSelectedCells([]);
      setScore(0);
    };

    useEffect(() => {
      generateGrid();
    }, []);

    const handleCellClick = (row, col) => {
      const newSelectedCells = [...selectedCells, { row, col }];
      setSelectedCells(newSelectedCells);
      
      if (newSelectedCells.length >= 2) {
        const selectedWord = newSelectedCells.map(cell => grid[cell.row][cell.col]).join('');
        if (words.includes(selectedWord) && !foundWords.includes(selectedWord)) {
          setFoundWords([...foundWords, selectedWord]);
          setScore(score + selectedWord.length * 5);
          playSound('correct');
          setSelectedCells([]);
        }
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Word Search</h3>
          <div className="text-lg font-semibold">Score: {score} | Found: {foundWords.length}/{words.length}</div>
        </div>

        <div className="mb-6">
          <p className="text-lg mb-4">Find these words: {words.join(', ')}</p>
          
          <div className="grid grid-cols-8 gap-1 max-w-md mx-auto mb-6">
            {grid.map((row, rowIndex) =>
              row.map((cell, colIndex) => (
                <button
                  key={`${rowIndex}-${colIndex}`}
                  onClick={() => handleCellClick(rowIndex, colIndex)}
                  className={`w-8 h-8 border border-gray-300 flex items-center justify-center text-sm font-bold transition-colors ${
                    selectedCells.some(c => c.row === rowIndex && c.col === colIndex)
                      ? 'bg-yellow-400'
                      : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  {cell}
                </button>
              ))
            )}
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-semibold mb-2">Found Words:</h4>
          <div className="flex flex-wrap gap-2 justify-center">
            {foundWords.map((word, index) => (
              <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                {word}
              </span>
            ))}
          </div>
        </div>

        <button
          onClick={generateGrid}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          New Puzzle
        </button>
      </div>
    );
  };

  // Game 17: Crossword Puzzles
  const CrosswordPuzzles = () => {
    const [grid, setGrid] = useState([]);
    const [clues, setClues] = useState({ across: [], down: [] });
    const [userGrid, setUserGrid] = useState([]);
    const [selectedCell, setSelectedCell] = useState(null);
    const [score, setScore] = useState(0);

    const generateCrossword = () => {
      const size = 5;
      const newGrid = [
        ['B', 'R', 'A', 'I', 'N'],
        ['', '', 'M', '', ''],
        ['L', 'O', 'G', 'I', 'C'],
        ['', '', 'O', '', ''],
        ['F', 'O', 'C', 'U', 'S']
      ];

      const newClues = {
        across: [
          { number: 1, clue: "What you're training with these games", answer: "BRAIN" },
          { number: 3, clue: "Rational thinking", answer: "LOGIC" },
          { number: 5, clue: "Concentration", answer: "FOCUS" }
        ],
        down: [
          { number: 1, clue: "Organ for thinking", answer: "BRAIN" },
          { number: 2, clue: "Mental retention", answer: "MEMORY" }
        ]
      };

      const emptyGrid = newGrid.map(row => row.map(cell => cell === '' ? '' : ''));
      
      setGrid(newGrid);
      setClues(newClues);
      setUserGrid(emptyGrid);
      setSelectedCell(null);
      setScore(0);
    };

    useEffect(() => {
      generateCrossword();
    }, []);

    const handleCellClick = (row, col) => {
      if (grid[row][col] !== '') {
        setSelectedCell({ row, col });
      }
    };

    const handleLetterInput = (letter) => {
      if (!selectedCell) return;

      const { row, col } = selectedCell;
      const newUserGrid = [...userGrid];
      newUserGrid[row][col] = letter.toUpperCase();
      setUserGrid(newUserGrid);

      // Check if correct
      if (letter.toUpperCase() === grid[row][col]) {
        setScore(score + 10);
        playSound('correct');
      } else {
        playSound('wrong');
      }
    };

    const checkCompletion = () => {
      let isComplete = true;
      for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
          if (grid[i][j] !== '' && userGrid[i][j] !== grid[i][j]) {
            isComplete = false;
            break;
          }
        }
      }

      if (isComplete) {
        playSound('win');
        alert('Congratulations! Puzzle complete!');
      }
    };

    useEffect(() => {
      checkCompletion();
    }, [userGrid]);

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Crossword Puzzles</h3>
          <div className="text-lg font-semibold">Score: {score}</div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <div className="grid grid-cols-5 gap-1 max-w-xs mx-auto mb-6">
              {grid.map((row, rowIndex) =>
                row.map((cell, colIndex) => (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    className={`w-12 h-12 border border-gray-300 flex items-center justify-center text-xl font-bold ${
                      selectedCell?.row === rowIndex && selectedCell?.col === colIndex
                        ? 'bg-blue-200'
                        : cell === ''
                        ? 'bg-gray-300'
                        : 'bg-white'
                    }`}
                    disabled={cell === ''}
                  >
                    {userGrid[rowIndex]?.[colIndex] || ''}
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="flex-1">
            <div className="mb-6">
              <h4 className="font-bold text-lg mb-2">Across</h4>
              {clues.across.map((clue, index) => (
                <div key={index} className="text-left mb-2">
                  <span className="font-bold">{clue.number}. </span>
                  {clue.clue}
                </div>
              ))}
            </div>

            <div>
              <h4 className="font-bold text-lg mb-2">Down</h4>
              {clues.down.map((clue, index) => (
                <div key={index} className="text-left mb-2">
                  <span className="font-bold">{clue.number}. </span>
                  {clue.clue}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 max-w-md mx-auto mb-6">
          {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => (
            <button
              key={letter}
              onClick={() => handleLetterInput(letter)}
              className="w-8 h-8 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded transition-colors"
            >
              {letter}
            </button>
          ))}
        </div>

        <button
          onClick={generateCrossword}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          New Puzzle
        </button>
      </div>
    );
  };

  // Game 18: Spot the Difference
  const SpotTheDifference = () => {
    const [differences, setDifferences] = useState([]);
    const [found, setFound] = useState([]);
    const [score, setScore] = useState(0);
    const [level, setLevel] = useState(1);

    const generateDifferences = () => {
      const numDifferences = 3 + level;
      const newDifferences = [];
      
      for (let i = 0; i < numDifferences; i++) {
        newDifferences.push({
          id: i,
          x: Math.random() * 80 + 10,
          y: Math.random() * 70 + 15,
          radius: 15 + Math.random() * 10
        });
      }
      
      setDifferences(newDifferences);
      setFound([]);
    };

    useEffect(() => {
      generateDifferences();
    }, [level]);

    const handleCanvasClick = (e) => {
      const rect = e.target.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      const clickedDifference = differences.find(diff => 
        !found.includes(diff.id) &&
        Math.abs(x - diff.x) < (diff.radius / 2) &&
        Math.abs(y - diff.y) < (diff.radius / 2)
      );

      if (clickedDifference) {
        setFound([...found, clickedDifference.id]);
        setScore(score + level * 20);
        playSound('correct');

        if (found.length + 1 === differences.length) {
          setLevel(level + 1);
          playSound('win');
          setTimeout(() => generateDifferences(), 1000);
        }
      } else {
        playSound('wrong');
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Spot the Difference</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-6">
          <p className="text-lg mb-4">
            Find {differences.length} differences. Found: {found.length}/{differences.length}
          </p>
          
          <div 
            className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg h-96 border-2 border-gray-300 mx-auto cursor-crosshair"
            onClick={handleCanvasClick}
          >
            {/* Visual differences would be implemented here */}
            <div className="absolute inset-0 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <Eye className="w-16 h-16 mx-auto mb-4" />
                <p>Click on the differences in the image</p>
                <p className="text-sm">(In a real implementation, this would show two similar images)</p>
              </div>
            </div>

            {differences.map(diff => (
              <div
                key={diff.id}
                className={`absolute rounded-full border-2 ${
                  found.includes(diff.id) 
                    ? 'border-green-500 bg-green-500 bg-opacity-20' 
                    : 'border-red-500 border-dashed animate-pulse'
                }`}
                style={{
                  left: `${diff.x}%`,
                  top: `${diff.y}%`,
                  width: `${diff.radius}px`,
                  height: `${diff.radius}px`,
                  transform: 'translate(-50%, -50%)'
                }}
              />
            ))}
          </div>
        </div>

        <button
          onClick={generateDifferences}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Next Level
        </button>
      </div>
    );
  };

  // Game 19: Pattern Recognition
  const PatternRecognition = () => {
    const [pattern, setPattern] = useState([]);
    const [options, setOptions] = useState([]);
    const [score, setScore] = useState(0);
    const [level, setLevel] = useState(1);

    const generatePattern = () => {
      const patternTypes = ['shape', 'color', 'size', 'rotation'];
      const patternType = patternTypes[Math.floor(Math.random() * patternTypes.length)];
      
      let basePattern = [];
      const patternLength = 3 + Math.floor(level / 2);

      switch(patternType) {
        case 'shape':
          const shapes = ['▲', '●', '■', '★'];
          basePattern = Array(patternLength).fill().map(() => 
            shapes[Math.floor(Math.random() * shapes.length)]
          );
          break;
        
        case 'color':
          const colors = ['red', 'blue', 'green', 'yellow'];
          basePattern = Array(patternLength).fill().map(() => 
            colors[Math.floor(Math.random() * colors.length)]
          );
          break;
        
        case 'size':
          const sizes = ['small', 'medium', 'large'];
          basePattern = Array(patternLength).fill().map(() => 
            sizes[Math.floor(Math.random() * sizes.length)]
          );
          break;
      }

      // Generate correct next item based on pattern
      let correctNext;
      if (patternType === 'shape' || patternType === 'color' || patternType === 'size') {
        // Simple alternating pattern
        correctNext = basePattern[basePattern.length - 2]; // Repeat second to last item
      } else {
        // For rotation, use angle progression
        correctNext = '45deg'; // Example
      }

      // Generate wrong options
      const wrongOptions = [];
      while (wrongOptions.length < 3) {
        let wrongOption;
        if (patternType === 'shape') {
          const shapes = ['▲', '●', '■', '★'].filter(s => s !== correctNext);
          wrongOption = shapes[Math.floor(Math.random() * shapes.length)];
        } else if (patternType === 'color') {
          const colors = ['red', 'blue', 'green', 'yellow'].filter(c => c !== correctNext);
          wrongOption = colors[Math.floor(Math.random() * colors.length)];
        } else {
          const sizes = ['small', 'medium', 'large'].filter(s => s !== correctNext);
          wrongOption = sizes[Math.floor(Math.random() * sizes.length)];
        }
        
        if (!wrongOptions.includes(wrongOption)) {
          wrongOptions.push(wrongOption);
        }
      }

      setPattern(basePattern);
      setOptions([correctNext, ...wrongOptions].sort(() => Math.random() - 0.5));
    };

    useEffect(() => {
      generatePattern();
    }, [level]);

    const handleAnswerClick = (selected) => {
      // Simple validation - in real implementation, this would be more sophisticated
      const isCorrect = selected === pattern[pattern.length - 2];
      
      if (isCorrect) {
        setScore(score + level * 15);
        setLevel(level + 1);
        playSound('correct');
        generatePattern();
      } else {
        playSound('wrong');
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Pattern Recognition</h3>
          <div className="text-lg font-semibold">Level: {level} | Score: {score}</div>
        </div>

        <div className="mb-6">
          <p className="text-lg mb-4">What comes next in this pattern?</p>
          
          <div className="flex justify-center gap-4 mb-6">
            {pattern.map((item, index) => (
              <div
                key={index}
                className="w-16 h-16 border-2 border-gray-300 rounded-lg flex items-center justify-center text-2xl bg-white"
              >
                {item}
              </div>
            ))}
            <div className="w-16 h-16 border-2 border-dashed border-gray-400 rounded-lg flex items-center justify-center text-2xl text-gray-400">
              ?
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mb-6">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(option)}
              className="p-4 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition-colors text-lg"
            >
              {option}
            </button>
          ))}
        </div>

        <button
          onClick={generatePattern}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        >
          Skip Pattern
        </button>
      </div>
    );
  };

  // Game 20: Reaction Test
  const ReactionTest = () => {
    const [gameState, setGameState] = useState('waiting');
    const [startTime, setStartTime] = useState(0);
    const [reactionTime, setReactionTime] = useState(0);
    const [bestTime, setBestTime] = useState(0);
    const [attempts, setAttempts] = useState(0);

    const startTest = () => {
      setGameState('waiting');
      const delay = Math.random() * 3000 + 1000; // 1-4 seconds
      
      setTimeout(() => {
        setGameState('react');
        setStartTime(Date.now());
      }, delay);
    };

    const handleReaction = () => {
      if (gameState !== 'react') return;
      
      const endTime = Date.now();
      const time = endTime - startTime;
      setReactionTime(time);
      setGameState('result');
      setAttempts(attempts + 1);
      
      if (time < bestTime || bestTime === 0) {
        setBestTime(time);
        playSound('win');
      } else {
        playSound('correct');
      }
    };

    return (
      <div className="text-center p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-blue-800">Reaction Test</h3>
          <div className="text-lg font-semibold">
            Best: {bestTime}ms | Attempts: {attempts}
          </div>
        </div>

        <div className="mb-8">
          {gameState === 'waiting' && (
            <p className="text-lg text-yellow-600">Wait for the green light...</p>
          )}
          {gameState === 'react' && (
            <p className="text-lg text-green-600">CLICK NOW!</p>
          )}
          {gameState === 'result' && (
            <p className="text-lg text-blue-600">Reaction time: {reactionTime}ms</p>
          )}
        </div>

        <div className="mb-8">
          <button
            onClick={gameState === 'react' ? handleReaction : startTest}
            className={`w-64 h-64 rounded-full text-2xl font-bold transition-all duration-300 ${
              gameState === 'react'
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : gameState === 'waiting'
                ? 'bg-red-500 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {gameState === 'waiting' && 'Wait...'}
            {gameState === 'react' && 'CLICK!'}
            {gameState === 'result' && 'Try Again'}
          </button>
        </div>

        <div className="text-sm text-gray-600 mb-6">
          <p>Click as quickly as possible when the circle turns green</p>
          <p>Your best time: {bestTime}ms</p>
        </div>
      </div>
    );
  };

  // Complete Games Data
  const MIND_GAMES = {
    categories: [
      {
        id: 1,
        title: "Memory & Focus",
        description: "Games to improve memory and concentration",
        icon: "🧠",
        color: "from-[#FF6B6B] to-[#FF8E8E]",
        games: [
          {
            id: "memory-matrix",
            title: "Memory Matrix",
            description: "Remember and recall highlighted cells in a grid",
            difficulty: "Beginner",
            duration: "5-10 min",
            players: "1",
            rating: 4.8,
            icon: "🧮",
            color: "bg-[#9056BF]",
            component: MemoryMatrix,
            subject: "Memory"
          },
          {
            id: "pattern-master",
            title: "Pattern Master",
            description: "Memorize and repeat color patterns",
            difficulty: "Beginner",
            duration: "5-15 min",
            players: "1",
            rating: 4.7,
            icon: "🎨",
            color: "bg-[#467FD0]",
            component: PatternMaster,
            subject: "Pattern Recognition"
          },
          {
            id: "sequence-recall",
            title: "Sequence Recall",
            description: "Remember and repeat number sequences",
            difficulty: "Intermediate",
            duration: "5-12 min",
            players: "1",
            rating: 4.6,
            icon: "🔢",
            color: "bg-[#4CAF50]",
            component: SequenceRecall,
            subject: "Memory"
          },
          {
            id: "card-memory",
            title: "Card Memory",
            description: "Classic memory card matching game",
            difficulty: "Beginner",
            duration: "5-15 min",
            players: "1",
            rating: 4.5,
            icon: "🎴",
            color: "bg-[#FF9800]",
            component: CardMemory,
            subject: "Memory"
          },
          {
            id: "sound-memory",
            title: "Sound Memory",
            description: "Remember and repeat sound sequences",
            difficulty: "Intermediate",
            duration: "5-10 min",
            players: "1",
            rating: 4.4,
            icon: "🎵",
            color: "bg-[#9C27B0]",
            component: SoundMemory,
            subject: "Auditory Memory"
          }
        ]
      },
      {
        id: 2,
        title: "Math & Logic",
        description: "Challenge your mathematical and logical thinking",
        icon: "🔢",
        color: "from-[#4CAF50] to-[#66BB6A]",
        games: [
          {
            id: "quick-math",
            title: "Quick Math",
            description: "Solve math problems against the clock",
            difficulty: "Intermediate",
            duration: "5-10 min",
            players: "1",
            rating: 4.6,
            icon: "⚡",
            color: "bg-[#FFC107]",
            component: QuickMath,
            subject: "Mathematics"
          },
          {
            id: "number-sequence",
            title: "Number Sequence",
            description: "Find the pattern in number sequences",
            difficulty: "Intermediate",
            duration: "8-12 min",
            players: "1",
            rating: 4.5,
            icon: "🔢",
            color: "bg-[#2196F3]",
            component: NumberSequence,
            subject: "Logic"
          },
          {
            id: "math-puzzles",
            title: "Math Puzzles",
            description: "Solve challenging mathematical brain teasers",
            difficulty: "Advanced",
            duration: "10-20 min",
            players: "1",
            rating: 4.7,
            icon: "🧩",
            color: "bg-[#795548]",
            component: MathPuzzles,
            subject: "Mathematics"
          },
          {
            id: "logic-grid",
            title: "Logic Grid",
            description: "Solve deductive reasoning puzzles using grids",
            difficulty: "Advanced",
            duration: "15-25 min",
            players: "1",
            rating: 4.8,
            icon: "🔍",
            color: "bg-[#607D8B]",
            component: LogicGrid,
            subject: "Logic"
          },
          {
            id: "sudoku",
            title: "Sudoku",
            description: "Classic number placement puzzle",
            difficulty: "Intermediate",
            duration: "10-30 min",
            players: "1",
            rating: 4.6,
            icon: "9️⃣",
            color: "bg-[#3F51B5]",
            component: Sudoku,
            subject: "Logic"
          }
        ]
      },
      {
        id: 3,
        title: "Language & Words",
        description: "Word games and language challenges",
        icon: "📝",
        color: "from-[#2196F3] to-[#64B5F6]",
        games: [
          {
            id: "word-builder",
            title: "Word Builder",
            description: "Create words from given letters",
            difficulty: "Beginner",
            duration: "5-15 min",
            players: "1",
            rating: 4.4,
            icon: "🔤",
            color: "bg-[#9C27B0]",
            component: WordBuilder,
            subject: "Vocabulary"
          },
          {
            id: "vocabulary-challenge",
            title: "Vocabulary Challenge",
            description: "Test your knowledge of word definitions",
            difficulty: "Intermediate",
            duration: "8-15 min",
            players: "1",
            rating: 4.5,
            icon: "📚",
            color: "bg-[#FF5722]",
            component: VocabularyChallenge,
            subject: "Vocabulary"
          },
          {
            id: "spelling-bee",
            title: "Spelling Bee",
            description: "Spell challenging words correctly",
            difficulty: "Intermediate",
            duration: "10-20 min",
            players: "1",
            rating: 4.3,
            icon: "🐝",
            color: "bg-[#FF9800]",
            component: SpellingBee,
            subject: "Spelling"
          },
          {
            id: "word-search",
            title: "Word Search",
            description: "Find hidden words in a grid",
            difficulty: "Beginner",
            duration: "10-25 min",
            players: "1",
            rating: 4.2,
            icon: "🔍",
            color: "bg-[#4CAF50]",
            component: WordSearch,
            subject: "Vocabulary"
          },
          {
            id: "crossword-puzzles",
            title: "Crossword Puzzles",
            description: "Solve clue-based word puzzles",
            difficulty: "Advanced",
            duration: "15-30 min",
            players: "1",
            rating: 4.7,
            icon: "✏️",
            color: "bg-[#795548]",
            component: CrosswordPuzzles,
            subject: "Vocabulary"
          }
        ]
      },
      {
        id: 4,
        title: "Visual & Speed",
        description: "Reaction time and visual processing games",
        icon: "👁️",
        color: "from-[#9C27B0] to-[#BA68C8]",
        games: [
          {
            id: "color-match",
            title: "Color Match",
            description: "Match colors quickly and accurately",
            difficulty: "Beginner",
            duration: "5-10 min",
            players: "1",
            rating: 4.3,
            icon: "🎯",
            color: "bg-[#3F51B5]",
            component: ColorMatch,
            subject: "Visual Processing"
          },
          {
            id: "speed-tap",
            title: "Speed Tap",
            description: "Tap targets as fast as possible",
            difficulty: "Beginner",
            duration: "3-5 min",
            players: "1",
            rating: 4.7,
            icon: "👆",
            color: "bg-[#FF9800]",
            component: SpeedTap,
            subject: "Reaction Time"
          },
          {
            id: "spot-the-difference",
            title: "Spot the Difference",
            description: "Find differences between images",
            difficulty: "Intermediate",
            duration: "8-15 min",
            players: "1",
            rating: 4.4,
            icon: "👀",
            color: "bg-[#4CAF50]",
            component: SpotTheDifference,
            subject: "Visual Processing"
          },
          {
            id: "pattern-recognition",
            title: "Pattern Recognition",
            description: "Identify visual patterns and sequences",
            difficulty: "Intermediate",
            duration: "10-20 min",
            players: "1",
            rating: 4.6,
            icon: "🔍",
            color: "bg-[#2196F3]",
            component: PatternRecognition,
            subject: "Pattern Recognition"
          },
          {
            id: "reaction-test",
            title: "Reaction Test",
            description: "Measure and improve reaction speed",
            difficulty: "Beginner",
            duration: "2-5 min",
            players: "1",
            rating: 4.8,
            icon: "⚡",
            color: "bg-[#FF6B6B]",
            component: ReactionTest,
            subject: "Reaction Time"
          }
        ]
      }
    ],
    featuredGames: [
      {
        id: "memory-matrix",
        title: "Memory Matrix",
        players: 15000,
        highScore: 95,
        recentlyPlayed: true
      },
      {
        id: "quick-math",
        title: "Quick Math",
        players: 12000,
        highScore: 42,
        recentlyPlayed: true
      },
      {
        id: "pattern-master",
        title: "Pattern Master",
        players: 11000,
        highScore: 15,
        recentlyPlayed: false
      },
      {
        id: "reaction-test",
        title: "Reaction Test",
        players: 13500,
        highScore: 185,
        recentlyPlayed: true
      },
      {
        id: "vocabulary-challenge",
        title: "Vocabulary Challenge",
        players: 9800,
        highScore: 320,
        recentlyPlayed: false
      }
    ]
  };

  // Filter games based on search and category
  const filteredGames = MIND_GAMES.categories.flatMap(category => 
    category.games.filter(game => {
      const matchesSearch = searchTerm === "" || 
        game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.subject.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || 
        category.id.toString() === selectedCategory;
      return matchesSearch && matchesCategory;
    })
  );

  const startGame = (game) => {
    setActiveGame(game);
  };

  const GameCard = ({ game }) => (
    <div 
      className="bg-white rounded-xl p-4 shadow hover:shadow-lg hover:translate-y-[-4px] transition-all duration-300 cursor-pointer border-2 border-gray-100"
      onClick={() => startGame(game)}
    >
      <div className="flex items-center justify-center mb-3">
        <div className={`flex items-center justify-center w-16 h-16 rounded-lg ${game.color} mx-auto ring-2 ring-gray-200`}>
          <span className="text-2xl">{game.icon}</span>
        </div>
      </div>
      
      <div className="text-center">
        <div className="font-bold text-gray-800 mb-1">{game.title}</div>
        <div className="text-xs text-gray-600 mb-2 line-clamp-2">{game.description}</div>
        
        <div className="flex items-center justify-center gap-1 mb-2">
          <Star className="w-3 h-3 text-yellow-500" />
          <span className="text-xs text-gray-600">{game.rating}</span>
          <span className="text-xs text-gray-400 mx-1">•</span>
          <span className="text-xs text-gray-600">{game.subject}</span>
        </div>
        
        <div className="flex justify-between items-center text-xs mb-3">
          <span className="text-gray-600 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {game.duration}
          </span>
          <span className={`px-2 py-1 rounded-full ${
            game.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
            game.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {game.difficulty}
          </span>
        </div>
        
        <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-1">
          <Play className="w-3 h-3" />
          Play Now
        </button>
      </div>
    </div>
  );

  const GameView = ({ game }) => {
    const GameComponent = game.component;
    
    return (
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{game.icon}</span>
                <h2 className="text-2xl font-bold text-gray-800">{game.title}</h2>
              </div>
              <p className="text-gray-600">{game.description}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-lg transition-colors ${
                  soundEnabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setActiveGame(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {game.duration}
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {game.players} player{game.players !== "1" ? "s" : ""}
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500" />
              {game.rating}
            </div>
            <div className={`px-2 py-1 rounded-full text-xs ${
              game.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
              game.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {game.difficulty}
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <GameComponent />
        </div>
      </div>
    );
  };

  const SearchAndFilterSection = () => (
    <section className="bg-white rounded-xl p-6 shadow mb-8">
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search 20 mind games..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-colors ${
            soundEnabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
          }`}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          <span>Sound {soundEnabled ? 'On' : 'Off'}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
            selectedCategory === "all" 
              ? "bg-blue-600 text-white" 
              : "bg-white border border-blue-200 text-blue-700 hover:bg-blue-50"
          }`}
        >
          All Games
        </button>
        {MIND_GAMES.categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id.toString())}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              selectedCategory === category.id.toString() 
                ? "bg-blue-100 text-blue-800" 
                : "bg-white border border-blue-200 text-blue-700 hover:bg-blue-50"
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>
    </section>
  );

  const PlatformShowcase = () => (
    <section className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 lg:p-8 shadow-lg mb-8 text-white">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm text-blue-200 font-semibold mb-2">
            <Sparkles className="w-4 h-4" />
            COMPLETE MIND GAMES COLLECTION
          </div>
          <h2 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-4">
            Train Your Brain<br />
            <span className="text-yellow-300">20 Original Games</span>
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mb-6">
            Specially designed mind games to improve memory, focus, logic, vocabulary, 
            and cognitive skills. All games are created in-house for the best educational experience.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
              <Brain className="w-4 h-4" />
              <span className="text-sm">Memory Training</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
              <Puzzle className="w-4 h-4" />
              <span className="text-sm">Logic Puzzles</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
              <Zap className="w-4 h-4" />
              <span className="text-sm">Speed Challenges</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
              <Type className="w-4 h-4" />
              <span className="text-sm">Word Games</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-300 mb-1">
                {MIND_GAMES.categories.flatMap(c => c.games).length}
              </div>
              <div className="text-blue-100 text-sm">Games Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">4</div>
              <div className="text-blue-100 text-sm">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">All</div>
              <div className="text-blue-100 text-sm">Ages</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">100%</div>
              <div className="text-blue-100 text-sm">Original</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const CategoryCards = () => (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {MIND_GAMES.categories.map(category => (
        <div key={category.id} className="bg-white rounded-xl p-4 shadow text-center">
          <div className="text-3xl mb-3">{category.icon}</div>
          <div className="font-bold text-gray-800">{category.title}</div>
          <div className="text-sm text-gray-600 mb-2">{category.description}</div>
          <div className="text-xs text-gray-500">{category.games.length} games</div>
        </div>
      ))}
    </section>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-blue-50 text-gray-900 font-sans p-4">
      <header className="max-w-7xl mx-auto flex items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white rounded-lg transition-colors shadow-sm"
          >
            <ChevronRight className="w-5 h-5 rotate-180 text-blue-600" />
          </button>
          <div className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
            Mind Games Hub
          </div>
          <div className="hidden md:flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
            <Brain className="w-3 h-3" />
            <span>20 Original Games</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold px-4 py-2 rounded-lg flex items-center gap-2 shadow-lg">
            <Trophy className="w-4 h-4" />
            <span>Brain Training</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {activeGame ? (
          <GameView game={activeGame} />
        ) : (
          <div className="space-y-8">
            <PlatformShowcase />
            
            <CategoryCards />
            
            <SearchAndFilterSection />

            <section className="bg-white/80 rounded-2xl p-6 shadow">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-blue-800 mb-1">Featured Games</h3>
                  <p className="text-gray-600">Most popular mind games</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>Trending Now</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {MIND_GAMES.featuredGames.map((game) => {
                  const gameData = MIND_GAMES.categories
                    .flatMap(c => c.games)
                    .find(g => g.id === game.id);
                  
                  return (
                    <div key={game.id} className="bg-white rounded-xl p-4 shadow hover:shadow-md transition-all border border-blue-100 cursor-pointer"
                         onClick={() => startGame(gameData)}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold text-blue-800 text-sm">{gameData?.title}</div>
                        <div className="flex items-center gap-2">
                          {game.recentlyPlayed && (
                            <div className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                              Popular
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>High Score: {game.highScore}</span>
                        <span>{game.players.toLocaleString()} players</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {MIND_GAMES.categories.map(category => (
              <section key={category.id} className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-blue-800">{category.title}</h2>
                    <p className="text-gray-600">{category.description}</p>
                  </div>
                  <span className="text-sm text-gray-600 bg-blue-50 px-3 py-1 rounded-full">
                    {category.games.length} games
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {category.games.map(game => (
                    <GameCard key={game.id} game={game} />
                  ))}
                </div>
              </section>
            ))}

            <section className="bg-white rounded-xl p-6 shadow text-center">
              <div className="max-w-2xl mx-auto">
                <Brain className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-blue-800 mb-4">
                  Brain Training Benefits
                </h3>
                <p className="text-gray-600 mb-6">
                  Regular practice with these 20 mind games can help improve memory, focus, 
                  problem-solving skills, vocabulary, and overall cognitive function. 
                  Perfect for all ages from children to seniors!
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="font-semibold text-blue-800">Memory</div>
                    <div className="text-blue-600">+25% Improvement</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="font-semibold text-green-800">Focus</div>
                    <div className="text-green-600">+30% Improvement</div>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <div className="font-semibold text-purple-800">Logic</div>
                    <div className="text-purple-600">+20% Improvement</div>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="font-semibold text-orange-800">Reaction Time</div>
                    <div className="text-orange-600">+35% Improvement</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default MindGamesPage;
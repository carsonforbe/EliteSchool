import React, { useState, useEffect, useRef } from "react";
import { Volume2, BookOpen, Pencil, Mic, Play, CheckCircle, Star, Trophy, RotateCcw, Download, Share2, Clock, Award, Users, Home, TreePine } from "lucide-react";

const KiswahiliActivitiesLesson = () => {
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
  const [grammarAnswers, setGrammarAnswers] = useState({});
  const [culturalNotes, setCulturalNotes] = useState({});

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
          title: "Kujifunza Kiswahili - Salamu na Mazungumzo",
          thumbnails: { default: { url: "" } }
        }
      },
      {
        id: { videoId: "dQw4w9WgXcQ" },
        snippet: {
          title: "Wimbo wa Herufi - Alfabeti ya Kiswahili",
          thumbnails: { default: { url: "" } }
        }
      },
      {
        id: { videoId: "dQw4w9WgXcQ" },
        snippet: {
          title: "Hadithi za Watoto - Kiswahili",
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
      title: "Binti na Kuku",
      text: [
        "Binti anaishi kijijini na familia yake.",
        "Siku moja aliamka mapema na kwenda kulisha kuku wake.",
        "Kuku mmoja alikuwa ameficha mayai yake chini ya mti.",
        "Binti aliyaona mayai na akafurahi sana.",
        "Alijifunza kuwa mvumilivu kama kuku wake.",
      ],
      vocab: [
        { word: "Kuku", meaning: "Ndege anayefugwa nyumbani kwa ajili ya mayai au nyama.", example: "Kuku wetu analeta mayai kila asubuhi." },
        { word: "Mayai", meaning: "Vitu vidogo vya duara vinavyotolewa na kuku.", example: "Mayai ni chakula kizuri cha asubuhi." },
        { word: "Kijiji", meaning: "Mahali watu wanaishi kwa pamoja vijijini.", example: "Tunaishi kijijini ambako kuna amani." },
        { word: "Mvumilivu", meaning: "Mtu anayesubiri bila hasira au haraka.", example: "Baba yangu ni mvumilivu sana." },
      ],
      quiz: [
        { q: "Binti aliishi wapi?", options: ["Mjinini", "Kijijini", "Shuleni"], correct: "Kijijini" },
        { q: "Kuku alificha nini chini ya mti?", options: ["Chakula", "Mayai", "Majani"], correct: "Mayai" },
        { q: "Binti alijifunza nini kutoka kwa kuku wake?", options: ["Kuimba", "Kucheza", "Kuwa mvumilivu"], correct: "Kuwa mvumilivu" },
      ],
      culturalNote: "Kijijini Kenya na Tanzania, watoto huwasaidia wazazi wao kwa kufuga kuku na kuwalisha."
    },
    {
      title: "Mtoto na Mti",
      text: [
        "Juma alikuwa akicheza uwanjani na rafiki zake.",
        "Aliona mti mrefu na akataka kupanda.",
        "Mama yake alimwambia: 'Wezeshwa, lakini uwe mwangalifu.'",
        "Juma alipanda polepole na kufika juu.",
        "Aliona mandhari nzuri na akashangaa.",
      ],
      vocab: [
        { word: "Mti", meaning: "Kitu kikubwa cha mwituni kina matawi na majani.", example: "Mti huu una matunda mazuri." },
        { word: "Kuwa mwangalifu", meaning: "Kutozingatia na kuepuka hatari.", example: "Wawe mwangalifu unapovuka barabara." },
        { word: "Mandhari", meaning: "Picha ya asili inayoonekana machoni.", example: "Mandhari ya milima ni nzuri." },
        { word: "Kushangaa", meaning: "Kuhisi mshangao au kustaajabu.", example: "Nilishangaa nilipomwona rafiki yangu." },
      ],
      quiz: [
        { q: "Juma alikuwa akienda wapi?", options: ["Uwanjani", "Dukani", "Nyumbani"], correct: "Uwanjani" },
        { q: "Nani alimwambia Juma awe mwangalifu?", options: ["Baba", "Mama", "Rafiki"], correct: "Mama" },
        { q: "Juma aliona nini akiwa juu ya mti?", options: ["Nyumba", "Mandhari nzuri", "Ndege"], correct: "Mandhari nzuri" },
      ],
      culturalNote: "Katika tamaduni nyingi za Kiafrika, watoto hupanda miti kwa ajili ya michezo na kupata matunda."
    }
  ];

  // Phonics/Sauti Activities for Kiswahili
  const sautiActivities = [
    {
      herufi: "M",
      sauti: "/m/ kama mama",
      maneno: ["Mama", "Mti", "Moyo", "Maji"],
      picha: "👩"
    },
    {
      herufi: "K", 
      sauti: "/k/ kama kaka",
      maneno: ["Kaka", "Kuku", "Kitabu", "Kofia"],
      picha: "👦"
    },
    {
      herufi: "B",
      sauti: "/b/ kama baba",
      maneno: ["Baba", "Binti", "Barua", "Baiskeli"],
      picha: "👨"
    }
  ];

  // Common Kiswahili Words
  const manenoYaKawaida = [
    { neno: "Jambo", mfano: "Jambo rafiki yangu!" },
    { neno: "Asante", mfano: "Asante kwa msaada wako." },
    { neno: "Karibu", mfano: "Karibu nyumbani kwangu." },
    { neno: "Habari", mfano: "Habari za asubuhi?" },
    { neno: "Nzuri", mfano: "Nzuri sana, asante." },
    { neno: "Tafadhali", mfano: "Tafadhali nisaidie." },
  ];

  // Mazungumzo (Conversation Practice)
  const mazungumzo = [
    "Habari za asubuhi?",
    "Nzuri sana, asante.",
    "Unaenda wapi?",
    "Naenda shuleni.",
    "Uko na nini?",
    "Nina kitabu na kalamu.",
  ];

  // Sarufi (Grammar) Exercises
  const sarufiMazoezi = [
    {
      swali: "Chagua neno sahihi: Ninapenda ___ (mti/miti)",
      chaguo: ["mti", "miti"],
      jibu: "mti",
      maelezo: "'mti' ni umoja, 'miti' ni wingi"
    },
    {
      swali: "Sentensi sahihi ni:",
      chaguo: ["Mimi naenda shule", "Mimi aenda shule", "Mimi uenda shule"],
      jubu: "Mimi naenda shule",
      maelezo: "'Mimi' huambatana na 'naenda'"
    },
    {
      swali: "Neno sahihi la wingi la 'kiti' ni:",
      chaguo: ["viti", "makiti", "kiti"],
      jibu: "viti",
      maelezo: "Wingi wa 'kiti' ni 'viti'"
    }
  ];

  // Salamu (Greetings) by Time of Day
  const salamu = [
    { wakati: "Asubuhi", salamu: "Habari za asubuhi?" },
    { wakati: "Mchana", salamu: "Habari za mchana?" },
    { wakati: "Jioni", salamu: "Habari za jioni?" },
    { wakati: "Usiku", salamu: "Habari za usiku?" },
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

  const semaNeno = (neno) => {
    if (synthRef.current.speaking) {
      synthRef.current.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(neno);
    utterance.rate = 0.7;
    utterance.pitch = 1.1;
    synthRef.current.speak(utterance);
  };

  const semaSentensi = (sentensi) => {
    if (synthRef.current.speaking) {
      synthRef.current.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(sentensi);
    utterance.rate = 0.8;
    synthRef.current.speak(utterance);
  };

  const checkResults = () => {
    setShowResults(true);
    setCompletedSections(["kusikiliza", "msamiati", "kusema", "ufahamu", "kuandika"]);
    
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
    setGrammarAnswers({});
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

  const markSautiComplete = (herufi) => {
    setPhonicsProgress(prev => ({ ...prev, [herufi]: true }));
  };

  const markKusemaComplete = (index) => {
    setSpeakingPractice(prev => ({ ...prev, [index]: true }));
  };

  const handleGrammarAnswer = (index, answer) => {
    setGrammarAnswers(prev => ({ ...prev, [index]: answer }));
    const correct = sarufiMazoezi[index].jibu;
    if (answer === correct && !showResults) {
      setScore(prev => prev + 1);
    }
  };

  const calculateScore = () => {
    const totalQuestions = currentStory.quiz.length + sarufiMazoezi.length;
    return Math.round((score / totalQuestions) * 100);
  };

  const pakuaCheti = () => {
    alert("Cheti imepakuliwa! Hongera kwa kujifunza Kiswahili!");
  };

  const toggleCulturalNote = (section) => {
    setCulturalNotes(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2E2B28] font-sans p-4 sm:p-8">
      {/* Kichwa */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#6E2C05] flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-[#8C4D26]" /> 
            Shughuli za Kujifunza Kiswahili
          </h1>
          <p className="text-[#8C4D26] mt-1">Jifunze Kiswahili kwa kusoma, kusema, na kucheza!</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-3 rounded-lg shadow-sm">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="font-bold">Pointi: {score}</span>
          </div>
          {showResults && (
            <div className="text-sm px-2 py-1 bg-green-100 text-green-800 rounded">
              {calculateScore()}%
            </div>
          )}
        </div>
      </div>

      {/* Matab ya Urambazaji */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["all", "hadithi", "sauti", "msamiati", "kusema", "kuandika", "sarufi", "video"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg capitalize font-medium transition-colors ${
              activeTab === tab 
                ? "bg-[#6E2C05] text-white" 
                : "bg-white text-[#5A321E] hover:bg-[#FFD36E]"
            }`}
          >
            {tab === "all" ? "Shughuli Zote" : 
             tab === "hadithi" ? "Hadithi" :
             tab === "sauti" ? "Sauti" :
             tab === "msamiati" ? "Msamiati" :
             tab === "kusema" ? "Kuzungumza" :
             tab === "kuandika" ? "Kuandika" :
             tab === "sarufi" ? "Sarufi" :
             tab === "video" ? "Video" : tab}
          </button>
        ))}
      </div>

      {/* Sherehe */}
      {celebrations.map(celebration => (
        <div 
          key={celebration.id}
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl z-50 animate-bounce"
        >
          {celebration.type === "trophy" ? "🏆" : "🎉"}
        </div>
      ))}

      {/* Urambazaji wa Hadithi */}
      <div className="flex justify-between items-center mb-4 bg-white p-3 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold text-[#6E2C05]">
          Hadithi: {currentStory.title}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentStoryIndex(prev => Math.max(0, prev - 1))}
            disabled={currentStoryIndex === 0}
            className="px-3 py-1 bg-gray-100 rounded disabled:opacity-50"
          >
            Iliyopita
          </button>
          <button
            onClick={nextStory}
            disabled={currentStoryIndex === stories.length - 1}
            className="px-3 py-1 bg-[#6E2C05] text-white rounded disabled:opacity-50"
          >
            Hadithi Inayofuata
          </button>
        </div>
      </div>

      {(activeTab === "all" || activeTab === "hadithi") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md" ref={storyRef}>
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Volume2 className="w-6 h-6 text-[#8C4D26]" /> 
            Wakati wa Hadithi: "{currentStory.title}"
            {completedSections.includes("kusikiliza") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <p className="mb-4 text-[#5A321E]">
                Sikiliza hadithi hii na usome maneno kwa makini.
              </p>
              <button
                onClick={playStory}
                disabled={storyPlaying}
                className={`mb-6 px-5 py-3 rounded-lg font-semibold text-white flex items-center gap-2 ${
                  storyPlaying ? "bg-[#9CA3AF]" : "bg-[#6E2C05] hover:bg-[#8C4D26]"
                }`}
              >
                {storyPlaying ? (
                  <>🔊 Inasomwa...</>
                ) : (
                  <>▶️ Soma Hadithi</>
                )}
              </button>

              <div className="space-y-4 text-[#5A321E] leading-relaxed border-l-4 border-[#FFD36E] pl-4">
                {currentStory.text.map((line, i) => (
                  <p 
                    key={i} 
                    className="text-lg cursor-pointer hover:bg-yellow-50 p-2 rounded transition-colors"
                    onClick={() => semaSentensi(line)}
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Maelezo ya Kitamaduni */}
              <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                <button
                  onClick={() => toggleCulturalNote("story")}
                  className="flex items-center gap-2 text-orange-800 font-semibold mb-2"
                >
                  <Users className="w-4 h-4" />
                  Maelezo ya Kitamaduni
                  {culturalNotes.story ? " ▲" : " ▼"}
                </button>
                {culturalNotes.story && (
                  <p className="text-orange-700 text-sm">{currentStory.culturalNote}</p>
                )}
              </div>
            </div>

            {/* Picha ya Hadithi */}
            <div className="sm:w-1/3 bg-[#FFF8E7] p-4 rounded-lg border border-[#FFD36E]">
              <div className="text-6xl text-center mb-4">
                {currentStoryIndex === 0 ? "🐔" : "🌳"}
              </div>
              <h3 className="font-bold text-[#6E2C05] mb-2">Chora Hadithi</h3>
              <p className="text-sm text-[#5A321E] mb-4">
                {currentStoryIndex === 0 
                  ? "Chora Binti na kuku wake chini ya mti!" 
                  : "Chora Juma akiwa amepanda mti na kuona mandhari!"}
              </p>
              <div className="bg-white p-3 rounded border-2 border-dashed border-gray-300 min-h-[100px] flex items-center justify-center text-gray-400">
                Eneo la Kuchorea - Tumia ubunifu wako!
              </div>
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "msamiati") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-[#8C4D26]" /> 
            Msamiati Mpya
            {completedSections.includes("msamiati") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          <p className="mb-4 text-[#5A321E]">Jifunze maneno mapya kutoka kwa hadithi hii. Bofya kusikiliza matamshi!</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentStory.vocab.map((v, i) => (
              <div
                key={i}
                className="p-4 bg-[#FFF8E7] border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                onClick={() => semaNeno(v.word)}
              >
                <div className="flex justify-between items-start mb-2">
                  <p className="font-bold text-[#6E2C05] text-lg">{v.word}</p>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#6E2C05] text-white p-1 rounded">
                    🔊
                  </button>
                </div>
                <p className="text-[#5A321E] mb-2">{v.meaning}</p>
                <p className="text-[#8C4D26] text-sm italic">Mfano: {v.example}</p>
              </div>
            ))}
          </div>

          {/* Mchezo wa Msamiati */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-3">Mchezo wa Kukariri Msamiati</h3>
            <p className="text-blue-700 text-sm mb-3">Weka maneno kwenye sentensi sahihi!</p>
            <div className="grid grid-cols-2 gap-4">
              {currentStory.vocab.map((v, i) => (
                <div key={i} className="bg-white p-3 rounded border">
                  <p className="font-medium mb-2">Sentensi: ______ {v.example.split(v.word)[1]}</p>
                  <div className="flex gap-2">
                    {[v.word, currentStory.vocab[(i+1)%currentStory.vocab.length].word].map((neno, wi) => (
                      <button
                        key={wi}
                        className="px-3 py-1 bg-gray-100 rounded hover:bg-[#FFD36E] text-sm"
                      >
                        {neno}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "sauti") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Award className="w-6 h-6 text-[#8C4D26]" /> 
            Sauti za Kiswahili
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {sautiActivities.map((sauti, i) => (
              <div key={i} className="p-4 bg-[#FFF8E7] rounded-lg border border-[#FFD36E] text-center">
                <div className="text-4xl mb-2">{sauti.picha}</div>
                <div className="text-3xl font-bold text-[#6E2C05] mb-2">{sauti.herufi}</div>
                <p className="text-sm text-[#5A321E] mb-3">{sauti.sauti}</p>
                <div className="space-y-1 mb-4">
                  {sauti.maneno.map((neno, wi) => (
                    <button
                      key={wi}
                      onClick={() => semaNeno(neno)}
                      className="block w-full p-2 bg-white rounded border hover:bg-[#FFD36E] transition-colors text-sm"
                    >
                      {neno}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => markSautiComplete(sauti.herufi)}
                  className={`w-full py-2 rounded font-semibold ${
                    phonicsProgress[sauti.herufi] 
                      ? "bg-green-500 text-white" 
                      : "bg-[#6E2C05] text-white hover:bg-[#8C4D26]"
                  }`}
                >
                  {phonicsProgress[sauti.herufi] ? "✓ Imemalizika" : "Weka Imemalizika"}
                </button>
              </div>
            ))}
          </div>

          {/* Maneno ya Kawaida */}
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h3 className="font-semibold text-purple-800 mb-3">Maneno ya Kila Siku</h3>
            <p className="text-purple-700 text-sm mb-3">Haya ni maneno muhimu unayohitaji kuyajua!</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {manenoYaKawaida.map((neno, i) => (
                <div 
                  key={i}
                  className="p-3 bg-white rounded-lg border border-purple-100 cursor-pointer hover:shadow-md transition-shadow text-center"
                  onClick={() => semaNeno(neno.neno)}
                >
                  <div className="font-bold text-purple-700 text-lg mb-1">{neno.neno}</div>
                  <div className="text-xs text-purple-600">{neno.mfano}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "kusema") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Mic className="w-6 h-6 text-[#8C4D26]" /> 
            Mazoezi ya Kuzungumza
            {completedSections.includes("kusema") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <p className="mb-4 text-[#5A321E]">
                Jaribu kusema sentensi hizi kwa sauti. Bofya kwanza kusikiliza!
              </p>
              <div className="space-y-3">
                {mazungumzo.map((sentensi, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-[#FFF8E7] rounded-lg">
                    <button
                      onClick={() => semaSentensi(sentensi)}
                      className="flex-shrink-0 w-8 h-8 bg-[#6E2C05] text-white rounded-full flex items-center justify-center hover:bg-[#8C4D26]"
                    >
                      🔊
                    </button>
                    <p className="flex-1 text-[#5A321E]">{sentensi}</p>
                    <button
                      onClick={() => markKusemaComplete(i)}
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
              <h3 className="font-semibold text-green-800 mb-3">Salamu kwa Wakati</h3>
              <p className="text-green-700 text-sm mb-3">Jifunze kusalimu kwa Kiswahili:</p>
              <div className="space-y-2 mb-4">
                {salamu.map((sal, i) => (
                  <div key={i} className="flex justify-between items-center p-2 bg-white rounded">
                    <span className="font-medium">{sal.wakati}:</span>
                    <span className="text-[#6E2C05]">{sal.salamu}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 p-3 bg-white rounded border">
                <h4 className="font-medium text-green-800 mb-2">Jaribu Hili:</h4>
                <p className="text-green-700 text-sm">
                  "Tengeneza sentensi yako mwenyewe kwa kutumia neno '{currentStory.vocab[0]?.word}'"
                </p>
                <textarea 
                  className="w-full mt-2 p-2 border rounded text-sm"
                  placeholder="Andika sentensi yako hapa..."
                  rows="2"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "sarufi") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#8C4D26]" /> 
            Mazoezi ya Sarufi
          </h2>
          
          <div className="space-y-6">
            {sarufiMazoezi.map((mazoezi, i) => (
              <div key={i} className="p-4 bg-[#FFF8E7] rounded-lg border border-gray-100">
                <p className="font-semibold text-[#5A321E] mb-3 text-lg">
                  {i + 1}. {mazoezi.swali}
                </p>
                <div className="flex flex-wrap gap-3 mb-3">
                  {mazoezi.chaguo.map((chaguo) => (
                    <button
                      key={chaguo}
                      onClick={() => handleGrammarAnswer(i, chaguo)}
                      className={`px-4 py-2 rounded-lg border ${
                        grammarAnswers[i] === chaguo
                          ? "bg-[#FFD36E] border-[#F59E0B]"
                          : "bg-white border-gray-200 hover:border-[#FFD36E]"
                      }`}
                    >
                      {chaguo}
                    </button>
                  ))}
                </div>
                {showResults && (
                  <div>
                    <p className={`text-sm font-medium ${
                      grammarAnswers[i] === mazoezi.jibu ? "text-green-600" : "text-red-500"
                    }`}>
                      {grammarAnswers[i] === mazoezi.jibu
                        ? "✅ Sahihi!"
                        : `❌ Jibu sahihi: ${mazoezi.jibu}`}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">{mazoezi.maelezo}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {(activeTab === "all" || activeTab === "kuandika") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Pencil className="w-6 h-6 text-[#8C4D26]" /> 
            Mazoezi ya Kuandika
            {completedSections.includes("kuandika") && <CheckCircle className="w-5 h-5 text-green-500" />}
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <p className="mb-4 text-[#5A321E]">
                Andika kuhusu hadithi hii au tengeneza sentensi zako mwenyewe!
              </p>
              
              <div className="mb-4 p-4 bg-[#FFF8E7] rounded-lg">
                <h3 className="font-semibold text-[#6E2C05] mb-2">Maelekezo ya Kuandika:</h3>
                <ul className="text-[#5A321E] text-sm space-y-1 list-disc list-inside">
                  <li>Unafikiri nini kuhusu hadithi hii?</li>
                  <li>Ungelifanya nini ukiwa Binti/Juma?</li>
                  <li>Tengeneza mwisho tofauti wa hadithi</li>
                  <li>Andika kuhusu mnyama au mti wako wa kupenda</li>
                </ul>
              </div>

              <textarea
                value={writingText}
                onChange={(e) => setWritingText(e.target.value)}
                className="w-full h-48 border rounded-lg p-4 text-[#5A321E] focus:ring-[#FFD36E] focus:border-[#FFD36E] resize-none"
                placeholder="Anza kuandika hapa... Unaweza kuandika kuhusu hadithi, kutengeneza sentensi zako, au kuzoeza maneno ya msamiati!"
              />
              
              <div className="flex gap-2 mt-3">
                <button 
                  onClick={() => semaSentensi(writingText)}
                  disabled={!writingText.trim()}
                  className="px-4 py-2 bg-[#6E2C05] text-white rounded disabled:opacity-50"
                >
                  🔊 Soma Kwa Sauti
                </button>
                <button 
                  onClick={() => setWritingText("")}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded"
                >
                  Futa
                </button>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-3">Vidokezo vya Kuandika</h3>
              <ul className="text-blue-700 text-sm space-y-2 mb-4">
                <li>• Anza sentensi zote kwa herufi kubwa</li>
                <li>• Tumia alama za uakifishi (. ! ?)</li>
                <li>• Weka nafasi kati ya maneno</li>
                <li>• Tumia maneno ya kuelezea (rangi, ukubwa, hisia)</li>
                <li>• Somesha kile ulichoandika kwa sauti</li>
              </ul>

              <div className="bg-white p-3 rounded border">
                <h4 className="font-medium text-blue-800 mb-2">Mifano ya Sentensi:</h4>
                <div className="text-blue-700 text-sm space-y-1">
                  <p>"Binti mdogo alifanya kazi kwa bidii."</p>
                  <p>"Nilipenda sehemu ile jua liliporudi."</p>
                  <p>"Kama ningekuwa Binti, ningewalisha kuku wote."</p>
                </div>
              </div>

              {writingText.length > 0 && (
                <div className="mt-4 p-3 bg-green-50 rounded border border-green-200">
                  <h4 className="font-medium text-green-800 mb-1">Idadi ya Maneno: {writingText.split(/\s+/).filter(word => word.length > 0).length}</h4>
                  <p className="text-green-700 text-xs">Kazi nzuri kuandika! Endelea!</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Maswali ya Ufahamu */}
      {(activeTab === "all" || activeTab === "hadithi") && (
        <section className="mb-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="w-6 h-6 text-[#8C4D26]" /> 
            Maswali ya Ufahamu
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
                      onClick={() => handleAnswer("ufahamu", i, option, q.correct)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        answers.ufahamu?.[i] === option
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
                    answers.ufahamu?.[i] === q.correct ? "text-green-600" : "text-red-500"
                  }`}>
                    {answers.ufahamu?.[i] === q.correct
                      ? "✅ Sahihi! Umeelewa vizuri!"
                      : `❌ Jibu sahihi: ${q.correct}`}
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
              Angalia Majibu Yote
            </button>
          ) : (
            <div className="mt-6 text-center">
              <p className="text-green-600 font-semibold text-lg mb-4 flex items-center justify-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                Kazi nzuri! Umefahamu hadithi vizuri. 🌟
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={resetLesson}
                  className="bg-[#8C4D26] hover:bg-[#6E2C05] text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Jaribu Tena
                </button>
                <button
                  onClick={pakuaCheti}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Pakua Cheti
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {(activeTab === "all" || activeTab === "video") && (
        <section className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Play className="w-6 h-6 text-[#8C4D26]" /> 
            Tazama na Ujifunze
          </h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6E2C05] mx-auto mb-4"></div>
              <p className="text-[#5A321E]">Inapakia video za kielimu...</p>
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
                  Tazama Sasa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
            <h3 className="font-semibold text-orange-800 mb-2">Vidokezo vya Kujifunza kwa Video</h3>
            <ul className="text-orange-700 text-sm space-y-1 list-disc list-inside">
              <li>Tazama kwa sauti ili usikilize matamshi</li>
              <li>Rudia maneno na sentensi baada ya video</li>
              <li>Simamisha na kurudia sehemu ngumu</li>
              <li>Tazama video moja mara kadhaa kuboresha ufahamu</li>
            </ul>
          </div>
        </section>
      )}

      {/* Muhtasari wa Maendeleo */}
      {showResults && (
        <div className="mt-8 p-6 bg-white rounded-xl shadow-md">
          <h3 className="text-xl font-semibold text-[#6E2C05] mb-4 text-center">Maendeleo Yako ya Kiswahili</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { jina: "Kusikiliza", imekamilika: completedSections.includes("kusikiliza"), ishara: "👂" },
              { jina: "Msamiati", imekamilika: completedSections.includes("msamiati"), ishara: "📚" },
              { jina: "Kuzungumza", imekamilika: completedSections.includes("kusema"), ishara: "🎤" },
              { jina: "Kuandika", imekamilika: completedSections.includes("kuandika"), ishara: "✏️" }
            ].map((sehemu, i) => (
              <div key={i} className="text-center p-4 bg-gray-50 rounded-lg border">
                <div className="text-2xl mb-2">{sehemu.ishara}</div>
                <div className={`w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center ${
                  sehemu.imekamilika ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-500"
                }`}>
                  {sehemu.imekamilika ? "✓" : "..."}
                </div>
                <p className="text-sm font-medium">{sehemu.jina}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default KiswahiliActivitiesLesson;
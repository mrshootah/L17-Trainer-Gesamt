import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronRight, 
  Menu, 
  X, 
  GraduationCap, 
  Info,
  Search,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  BrainCircuit,
  Sword,
  Scroll,
  Landmark,
  Shield,
  Crown
} from 'lucide-react';
import { grammarData, GrammarSection, GrammarTable, Example, Exercise } from './data/grammar';

// --- Roman Themed Components ---

const RomanColumn = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col items-center opacity-10 pointer-events-none ${className}`}>
    <div className="w-12 h-2 bg-roman-stone rounded-t-sm" />
    <div className="w-10 h-1 bg-roman-stone" />
    <div className="w-8 flex-1 column-fill border-x border-roman-stone/20" />
    <div className="w-10 h-1 bg-roman-stone" />
    <div className="w-12 h-4 bg-roman-stone rounded-b-sm" />
  </div>
);

const RomanLaurel = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`fill-roman-gold opacity-20 ${className}`}>
    <path d="M50,10 C60,20 70,25 80,25 C85,25 90,22 95,20 C90,40 85,60 50,90 C15,60 10,40 5,20 C10,22 15,25 20,25 C30,25 40,20 50,10" />
  </svg>
);

// --- Types ---
type TitleTag = 'h2' | 'h3';
type ViewMode = 'learn' | 'trainer';

// --- Components ---

const Table: React.FC<{ table: GrammarTable }> = ({ table }) => (
  <div className="roman-card my-8">
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-roman-stone/5 text-roman-stone font-serif border-b border-roman-gold/20">
          <tr>
            {table.headers.map((header, i) => (
              <th key={i} className="px-6 py-4 font-bold italic uppercase tracking-widest text-[10px]">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-roman-gold/10">
          {table.rows.map((row, i) => (
            <tr key={i} className="hover:bg-roman-gold/5 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className="px-6 py-4 font-serif text-roman-stone text-base">
                  {cell.split('-').map((part, k) => (
                    <span key={k} className={k % 2 === 1 ? "text-roman-red font-bold underline decoration-roman-gold/30" : ""}>
                      {part}
                    </span>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ExampleBox: React.FC<{ example: Example }> = ({ example }) => (
  <div className="group p-5 bg-white border-l-4 border-roman-gold rounded-r-xl shadow-sm hover:shadow-md transition-all duration-300 mb-4 marble-bg">
    <div className="flex justify-between items-start mb-2">
      <p className="font-serif italic text-xl text-roman-red group-hover:scale-[1.01] transition-transform origin-left">
        {example.latin}
      </p>
      {example.note && (
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-roman-gold bg-roman-gold/10 px-2 py-1 rounded">
          {example.note}
        </span>
      )}
    </div>
    <p className="text-roman-stone/80 font-medium text-sm leading-relaxed border-t border-roman-gold/10 pt-2 mt-2">
      {example.german}
    </p>
  </div>
);

const ExerciseCard: React.FC<{ exercise: Exercise; onComplete: (correct: boolean) => void }> = ({ exercise, onComplete }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [clozeValue, setClozeValue] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleSubmit = () => {
    let correct = false;
    if (exercise.type === 'cloze') {
      correct = clozeValue.trim().toLowerCase() === exercise.correctAnswer.toLowerCase();
    } else {
      correct = selectedOption === exercise.correctAnswer;
    }
    setIsCorrect(correct);
    setIsSubmitted(true);
    onComplete(correct);
  };

  const handleReset = () => {
    setSelectedOption(null);
    setClozeValue('');
    setIsSubmitted(false);
    setIsCorrect(null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="roman-card my-8 p-8 relative overflow-hidden"
    >
      <div className="absolute -right-8 -top-8 w-24 h-24 bg-roman-gold/5 rounded-full blur-2xl" />
      
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-roman-red/10 text-roman-red rounded-full shadow-inner">
          <Sword size={24} />
        </div>
        <h4 className="font-serif text-xl font-bold italic text-roman-stone">Auscultā! (Hör zu!)</h4>
      </div>

      <p className="text-lg text-roman-stone mb-6 font-medium leading-relaxed">{exercise.question}</p>
      
      {exercise.latin && (
        <div className="relative mb-8 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-roman-gold/20 to-roman-red/20 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative p-6 bg-white rounded-xl border border-roman-gold/20 text-center">
            <p className="text-2xl font-serif italic text-roman-red tracking-wide">
              {exercise.latin}
            </p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {exercise.type === 'multiple-choice' || exercise.type === 'dropdown' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exercise.options?.map((option, i) => (
              <button
                key={i}
                disabled={isSubmitted}
                onClick={() => setSelectedOption(option)}
                className={`text-left p-5 rounded-xl border-2 transition-all min-h-[64px] flex items-center justify-between group ${
                  selectedOption === option 
                    ? 'border-roman-red bg-roman-red/5 text-roman-red font-bold shadow-md' 
                    : 'border-roman-gold/20 hover:border-roman-gold hover:bg-roman-gold/5 text-roman-stone/70'
                } ${isSubmitted && option === exercise.correctAnswer ? 'border-emerald-500 bg-emerald-50 text-emerald-700 font-bold' : ''}
                  ${isSubmitted && selectedOption === option && option !== exercise.correctAnswer ? 'border-red-500 bg-red-50 text-red-700' : ''}
                `}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 flex items-center justify-center rounded-full border border-current text-[10px] font-bold ${selectedOption === option ? 'bg-roman-red text-white' : ''}`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                  <span className="text-base">{option}</span>
                </div>
                {isSubmitted && option === exercise.correctAnswer && <CheckCircle2 size={24} className="text-emerald-500 shrink-0" />}
                {isSubmitted && selectedOption === option && option !== exercise.correctAnswer && <XCircle size={24} className="text-red-500 shrink-0" />}
              </button>
            ))}
          </div>
        ) : (
          <div className="relative">
            <input
              type="text"
              disabled={isSubmitted}
              value={clozeValue}
              onChange={(e) => setClozeValue(e.target.value)}
              placeholder="Scribe responsum... (Schreibe die Antwort...)"
              className={`w-full p-5 rounded-xl border-2 outline-none transition-all text-lg font-serif italic ${
                isSubmitted 
                  ? isCorrect ? 'border-emerald-500 bg-emerald-50' : 'border-red-500 bg-red-50'
                  : 'border-roman-gold/30 focus:border-roman-red focus:ring-4 focus:ring-roman-red/10'
              }`}
            />
            {isSubmitted && (
              <div className="absolute right-5 top-1/2 -translate-y-1/2">
                {isCorrect ? <CheckCircle2 size={28} className="text-emerald-500" /> : <XCircle size={28} className="text-red-500" />}
              </div>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isSubmitted && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 bg-roman-marble rounded-xl border border-roman-gold/20"
          >
            <div className="flex items-start gap-4">
              <div className={`mt-1 p-2 rounded-lg ${isCorrect ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                {isCorrect ? <Trophy size={20} /> : <Info size={20} />}
              </div>
              <div>
                <p className={`font-serif text-lg font-bold mb-1 ${isCorrect ? 'text-emerald-800' : 'text-red-800'}`}>
                  {isCorrect ? 'Optimē! (Hervorragend!)' : `Eheu! (Ojeh!) Richtig: ${exercise.correctAnswer}`}
                </p>
                {exercise.explanation && (
                  <p className="text-roman-stone/70 leading-relaxed text-sm italic">
                    {exercise.explanation}
                  </p>
                )}
                <button 
                  onClick={handleReset}
                  className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-roman-red hover:text-roman-stone transition-colors"
                >
                  <RotateCcw size={16} /> Iterum temptā (Nochmal versuchen)
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isSubmitted && (
        <button
          disabled={exercise.type === 'cloze' ? !clozeValue : !selectedOption}
          onClick={handleSubmit}
          className="mt-8 w-full py-5 bg-roman-red text-white rounded-xl font-serif text-xl italic font-bold hover:bg-roman-red/90 disabled:opacity-30 disabled:grayscale transition-all shadow-xl active:scale-[0.98]"
        >
          Probā! (Prüfen!)
        </button>
      )}
    </motion.div>
  );
};

const Section: React.FC<{ section: GrammarSection; level?: number }> = ({ section, level = 0 }) => {
  const TitleTag = (level === 0 ? 'h2' : 'h3') as TitleTag;
  const titleClasses = level === 0 
    ? "text-5xl font-serif font-black text-roman-red mb-8 tracking-tight leading-tight flex items-center gap-4" 
    : "text-2xl font-serif font-bold text-roman-stone mb-4 mt-12 pb-2 border-b-2 border-roman-gold/20 flex items-center gap-3";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="mb-16 relative"
    >
      {level === 0 && <div className="absolute -left-12 top-0 bottom-0 w-1 bg-roman-gold/20 hidden lg:block" />}
      
      <TitleTag className={titleClasses}>
        {level === 0 && <Crown className="text-roman-gold" size={48} />}
        {section.title}
      </TitleTag>
      
      {section.subtitle && (
        <p className="text-roman-gold font-serif italic text-xl mb-6 -mt-4 pl-12">{section.subtitle}</p>
      )}
      
      <div className="space-y-6 text-lg text-roman-stone leading-relaxed">
        {section.content.map((p, i) => (
          <p key={i} className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-roman-red first-letter:mr-1">
            {p}
          </p>
        ))}
      </div>

      {section.tables?.map((table, i) => (
        <Table key={i} table={table} />
      ))}

      {section.examples && section.examples.length > 0 && (
        <div className="mt-12 bg-white/50 p-8 rounded-2xl border border-roman-gold/10">
          <h4 className="text-xs font-bold text-roman-gold uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
            <Scroll className="text-roman-gold" size={18} /> Exempla (Beispiele)
          </h4>
          <div className="grid gap-4 md:grid-cols-2">
            {section.examples.map((ex, i) => (
              <ExampleBox key={i} example={ex} />
            ))}
          </div>
        </div>
      )}

      {section.exercises && section.exercises.length > 0 && (
        <div className="mt-16 pt-12 border-t-2 border-roman-gold/20">
          <h4 className="text-sm font-black text-roman-red uppercase tracking-[0.4em] mb-8 flex items-center gap-3">
            <Landmark size={20} /> Exercitia (Übungen)
          </h4>
          {section.exercises.map((ex) => (
            <ExerciseCard key={ex.id} exercise={ex} onComplete={() => {}} />
          ))}
        </div>
      )}

      {section.subsections?.map((sub, i) => (
        <Section key={i} section={sub} level={level + 1} />
      ))}
    </motion.div>
  );
};

const Trainer: React.FC<{ sections: GrammarSection[] }> = ({ sections }) => {
  const allExercises = useMemo(() => {
    const exercises: Exercise[] = [];
    const extract = (s: GrammarSection) => {
      if (s.exercises) exercises.push(...s.exercises);
      s.subsections?.forEach(extract);
    };
    sections.forEach(extract);
    return exercises;
  }, [sections]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [incorrectCount, setIncorrectCount] = useState(0);
  const [failedExercises, setFailedExercises] = useState<Exercise[]>([]);
  const [phase, setPhase] = useState<'main' | 'review'>('main');
  const [completed, setCompleted] = useState(false);

  const currentList = phase === 'main' ? allExercises : failedExercises;
  const currentExercise = currentList[currentIndex];

  const handleComplete = (correct: boolean) => {
    if (phase === 'main') {
      if (correct) {
        setCorrectCount(s => s + 1);
      } else {
        setIncorrectCount(s => s + 1);
        setFailedExercises(prev => [...prev, currentExercise]);
      }
    }
  };

  const nextExercise = () => {
    if (currentIndex < currentList.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      if (phase === 'main' && failedExercises.length > 0) {
        setPhase('review');
        setCurrentIndex(0);
      } else {
        setCompleted(true);
      }
    }
  };

  const resetTrainer = () => {
    setCurrentIndex(0);
    setCorrectCount(0);
    setIncorrectCount(0);
    setFailedExercises([]);
    setPhase('main');
    setCompleted(false);
  };

  if (allExercises.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="p-10 bg-roman-marble rounded-full text-roman-gold mb-8 shadow-inner">
          <Landmark size={64} />
        </div>
        <h3 className="text-3xl font-serif font-bold text-roman-stone">Nihil hīc est (Nichts hier)</h3>
        <p className="text-roman-gold italic mt-4 text-xl">Wähle eine andere Lektion aus.</p>
      </div>
    );
  }

  if (completed) {
    return (
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center relative"
      >
        <RomanLaurel className="absolute w-96 h-96 -z-10" />
        <div className="p-12 bg-roman-gold text-white rounded-full mb-8 shadow-2xl shadow-roman-gold/30">
          <Trophy size={80} />
        </div>
        <h2 className="text-5xl font-serif font-black text-roman-red mb-4">Victōria!</h2>
        <p className="text-2xl font-serif italic text-roman-gold mb-8">Du hast den Trainer abgeschlossen.</p>
        
        <div className="flex gap-12 mb-12">
          <div className="text-center group">
            <p className="text-[10px] font-bold text-roman-stone uppercase tracking-widest mb-2 opacity-50">Probātum (Bestanden)</p>
            <p className="text-6xl font-serif font-black text-emerald-600 transition-transform group-hover:scale-110">{correctCount}</p>
          </div>
          <div className="text-center group">
            <p className="text-[10px] font-bold text-roman-stone uppercase tracking-widest mb-2 opacity-50">Errātum (Fehler)</p>
            <p className="text-6xl font-serif font-black text-roman-red transition-transform group-hover:scale-110">{incorrectCount}</p>
          </div>
        </div>
        
        <button 
          onClick={resetTrainer}
          className="roman-button-primary scale-125 mt-8 flex items-center gap-3"
        >
          <RotateCcw size={24} /> Iterum (Nochmal)
        </button>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 relative">
      <div className="absolute right-0 top-20 opacity-10 pointer-events-none hidden xl:block">
        <RomanColumn />
      </div>

      <div className="flex items-center justify-between mb-12 border-b-4 border-roman-gold/30 pb-8">
        <div>
          <h2 className="text-4xl font-serif font-black text-roman-red">
            {phase === 'review' ? 'Repetītiō' : 'Grammaticus'}
          </h2>
          <p className="text-roman-gold font-serif italic text-xl">
            {phase === 'review' 
              ? `Wiederholung der Fehler (${currentIndex + 1}/${failedExercises.length})`
              : `Lernpfad: ${currentIndex + 1} von ${allExercises.length}`
            }
          </p>
        </div>
        <div className="flex gap-8">
          <div className="text-right">
            <p className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest flex items-center justify-end gap-1"><CheckCircle2 size={10}/> Richtig</p>
            <p className="text-3xl font-serif font-bold text-emerald-600">{correctCount}</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] font-bold text-roman-red uppercase tracking-widest flex items-center justify-end gap-1"><XCircle size={10}/> Falsch</p>
            <p className="text-3xl font-serif font-bold text-roman-red">{incorrectCount}</p>
          </div>
        </div>
      </div>

      <div className="w-full bg-roman-gold/10 h-3 rounded-full mb-16 overflow-hidden border border-roman-gold/20 p-0.5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${((currentIndex + 1) / currentList.length) * 100}%` }}
          className={`h-full rounded-full ${phase === 'review' ? "bg-amber-500" : "bg-roman-red"} shadow-[0_0_10px_rgba(139,0,0,0.3)]`}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${phase}-${currentExercise.id}`}
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -30, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="relative"
        >
          <ExerciseCard 
            key={`${phase}-${currentExercise.id}`}
            exercise={currentExercise} 
            onComplete={handleComplete} 
          />
          
          <div className="mt-12 flex justify-end">
            <button
              onClick={nextExercise}
              className="roman-button-primary flex items-center gap-3 px-10 py-5 text-xl"
            >
              {currentIndex < currentList.length - 1 ? 'Deinde (Nächste)' : 'Fīnīre (Abschließen)'} <ChevronRight size={24} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [activeId, setActiveId] = useState(grammarData[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('learn');

  const activeSection = useMemo(() => {
    const findSection = (sections: GrammarSection[]): GrammarSection | undefined => {
      for (const section of sections) {
        if (section.id === activeId) return section;
        if (section.subsections) {
          const found = findSection(section.subsections);
          if (found) return found;
        }
      }
      return undefined;
    };
    return findSection(grammarData) || grammarData[0];
  }, [activeId]);

  const filteredData = useMemo(() => {
    if (!searchQuery) return grammarData;
    return grammarData.filter(s => 
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.content.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeId, viewMode]);

  const handleSectionSelect = useCallback((id: string) => {
    setActiveId(id);
    setIsSidebarOpen(false);
  }, []);

  return (
    <div className="min-h-screen marble-bg text-roman-stone font-sans selection:bg-roman-gold/30">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-20 bg-white/90 backdrop-blur-xl border-b-2 border-roman-gold/20 z-50 px-6 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-roman-red rounded-lg flex items-center justify-center text-white shadow-lg">
            <Shield size={24} />
          </div>
          <span className="font-serif font-black text-xl text-roman-red tracking-tight italic">Rōma Master</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-3 bg-roman-marble rounded-xl border border-roman-gold/20 text-roman-stone transition-all active:scale-90"
        >
          {isSidebarOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-80 bg-white border-r-2 border-roman-gold/10 z-40 transform transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
        lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        shadow-2xl lg:shadow-none
      `}>
        <div className="h-full flex flex-col relative">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none transform -rotate-12 translate-x-12">
            <RomanColumn className="h-[800px]" />
          </div>

          <div className="p-8 border-b border-roman-gold/10 relative">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-roman-red rounded-2xl flex items-center justify-center text-white shadow-[0_10px_25px_rgba(139,0,0,0.3)] transform -rotate-3 hover:rotate-0 transition-transform cursor-pointer">
                <Crown size={32} />
              </div>
              <div>
                <h1 className="font-serif font-black text-2xl leading-none text-roman-red italic tracking-tighter">Rōma Master</h1>
                <p className="text-[10px] text-roman-gold font-black uppercase tracking-[0.3em] mt-2">Institutum Latinum</p>
              </div>
            </div>

            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-roman-gold transition-colors group-focus-within:text-roman-red" size={18} />
              <input 
                type="text"
                placeholder="Quaere... (Suchen...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-roman-marble border-2 border-roman-gold/10 rounded-2xl text-sm font-serif italic focus:outline-none focus:border-roman-red/50 transition-all shadow-inner"
              />
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-6 space-y-2">
            {filteredData.map((section) => (
              <div key={section.id} className="relative overflow-hidden rounded-2xl">
                <button
                  onClick={() => handleSectionSelect(section.id)}
                  className={`
                    w-full text-left px-5 py-4 rounded-2xl flex items-center justify-between transition-all duration-300 group relative z-10
                    ${activeId === section.id 
                      ? 'bg-roman-red text-white font-serif italic text-lg font-bold shadow-lg shadow-roman-red/20' 
                      : 'text-roman-stone/60 hover:bg-roman-marble hover:text-roman-stone'}
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className={`
                      w-2 h-6 rounded-full transition-all duration-500
                      ${activeId === section.id ? 'bg-roman-gold h-8' : 'bg-roman-gold/20 group-hover:bg-roman-gold/50'}
                    `} />
                    <span className="leading-tight">{section.title}</span>
                  </div>
                  <ChevronRight size={18} className={`transition-transform duration-500 ${activeId === section.id ? 'rotate-90' : 'opacity-30'}`} />
                </button>
                
                <AnimatePresence>
                  {section.subsections && activeId.startsWith(section.id.split('-')[0]) && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="ml-8 mt-2 space-y-1 border-l-2 border-roman-gold/20 pl-4 mb-4"
                    >
                      {section.subsections.map(sub => (
                        <button
                          key={sub.id}
                          onClick={() => handleSectionSelect(sub.id)}
                          className={`w-full text-left px-4 py-3 rounded-xl text-sm font-serif italic transition-all ${
                            activeId === sub.id 
                              ? 'text-roman-red font-bold underline decoration-roman-gold/50 underline-offset-4' 
                              : 'text-roman-stone/40 hover:text-roman-stone'
                          }`}
                        >
                          {sub.title}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <footer className="p-8 border-t border-roman-gold/10 bg-roman-marble/30 backdrop-blur-md">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-roman-gold group cursor-help">
                <div className="p-2 rounded-lg bg-roman-gold/10 transition-colors group-hover:bg-roman-gold/20">
                  <Info size={16} />
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] font-black opacity-60">Lehrwerk Prima</p>
                  <p className="text-xs font-serif font-bold italic group-hover:text-roman-red transition-colors">Lektion 17 Master</p>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-80 pt-28 lg:pt-0 flex-1 flex flex-col min-h-screen relative overflow-x-hidden">
        {/* Subtle Decorative Elements */}
        <RomanLaurel className="absolute -right-40 -top-40 w-[600px] h-[600px] pointer-events-none opacity-[0.03] rotate-12" />
        <RomanLaurel className="absolute -left-40 bottom-0 w-[500px] h-[500px] pointer-events-none opacity-[0.03] -rotate-12" />

        <header className="sticky top-0 lg:static bg-white/5 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none border-b lg:border-none border-roman-gold/10 z-30 px-8 py-6 flex items-center justify-between">
          <div className="hidden lg:flex items-center gap-4 text-sm">
            <span className="font-serif font-bold text-roman-stone italic opacity-40">Grammatica</span>
            <ChevronRight size={14} className="text-roman-gold" />
            <span className="font-serif font-black text-roman-red italic text-xl tracking-tighter">
              {activeSection?.title}
            </span>
          </div>
          
          <div className="flex bg-roman-stone/5 p-1.5 rounded-[1.2rem] border border-roman-gold/10 shadow-inner ml-auto">
            <button 
              onClick={() => setViewMode('learn')}
              className={`px-8 py-3 rounded-[1rem] text-sm font-serif font-black italic tracking-widest transition-all duration-300 flex items-center gap-2 ${
                viewMode === 'learn' ? 'bg-white text-roman-red shadow-xl ring-1 ring-roman-gold/10 translate-y-[-2px]' : 'text-roman-stone/40 hover:text-roman-stone'
              }`}
            >
              <Scroll size={18} /> DISCERE
            </button>
            <button 
              onClick={() => setViewMode('trainer')}
              className={`px-8 py-3 rounded-[1rem] text-sm font-serif font-black italic tracking-widest transition-all duration-300 flex items-center gap-2 ${
                viewMode === 'trainer' ? 'bg-white text-roman-red shadow-xl ring-1 ring-roman-gold/10 translate-y-[-2px]' : 'text-roman-stone/40 hover:text-roman-stone'
              }`}
            >
              <Sword size={18} /> PROBĀRE
            </button>
          </div>
        </header>

        <article className="flex-1 p-8 lg:p-20 max-w-5xl mx-auto w-full relative">
          <AnimatePresence mode="wait">
            {viewMode === 'learn' ? (
              <Section key={`learn-${activeSection.id}`} section={activeSection} />
            ) : (
              <Trainer key={`trainer-${activeSection.id}`} sections={[activeSection]} />
            )}
          </AnimatePresence>
        </article>

        <footer className="mt-auto py-12 px-8 border-t border-roman-gold/10 bg-white/50 backdrop-blur-sm">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
            <p className="font-serif italic text-sm">© MMXXIV Rōma Master · Institutum Latinum</p>
            <div className="flex gap-12">
              <RomanColumn className="h-10 rotate-180" />
              <div className="w-10 h-10 border-4 border-roman-gold rounded-full flex items-center justify-center font-serif text-lg font-black italic">R</div>
              <RomanColumn className="h-10" />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.5em]">SPQR</p>
          </div>
        </footer>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-roman-stone/40 backdrop-blur-md z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}

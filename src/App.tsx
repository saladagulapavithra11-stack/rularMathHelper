/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Home,
  BookOpen,
  BarChart2,
  User,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Trophy,
  Clock,
  Zap,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Screen = 'home' | 'chapters' | 'lesson' | 'quiz' | 'results' | 'progress' | 'profile';

interface ClassInfo {
  id: number;
  name: string;
  tagline: string;
  gradient: string;
  color: string;
}

interface Chapter {
  id: number;
  name: string;
  icon: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  progress: string;
  done: number;
  total: number;
  color: string;
}

interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

// --- Constants ---
const CLASSES: ClassInfo[] = [
  { id: 3, name: 'Class 3', tagline: 'Numbers & Shapes', gradient: 'from-orange-100 to-orange-200', color: '#F97316' },
  { id: 4, name: 'Class 4', tagline: 'Multiplication Fun', gradient: 'from-teal-100 to-teal-200', color: '#14B8A6' },
  { id: 5, name: 'Class 5', tagline: 'Fractions & More', gradient: 'from-indigo-100 to-indigo-200', color: '#6366F1' },
  { id: 6, name: 'Class 6', tagline: 'Ratio & Algebra', gradient: 'from-rose-100 to-rose-200', color: '#F43F5E' },
  { id: 7, name: 'Class 7', tagline: 'Integers & Powers', gradient: 'from-emerald-100 to-emerald-200', color: '#10B981' },
  { id: 8, name: 'Class 8', tagline: 'Squares & Roots', gradient: 'from-violet-100 to-violet-200', color: '#8B5CF6' },
];

const CHAPTERS: Chapter[] = [
  { id: 1, name: 'Fractions', icon: '🔢', difficulty: 'Easy', progress: '2/8 done', done: 2, total: 8, color: '#4F46E5' },
  { id: 2, name: 'Decimals', icon: '➗', difficulty: 'Easy', progress: '0/8 done', done: 0, total: 8, color: '#06B6D4' },
  { id: 3, name: 'Geometry', icon: '📐', difficulty: 'Medium', progress: '5/10 done', done: 5, total: 10, color: '#10B981' },
  { id: 4, name: 'Data Handling', icon: '📊', difficulty: 'Medium', progress: '0/6 done', done: 0, total: 6, color: '#F59E0B' },
  { id: 5, name: 'Patterns', icon: '🔷', difficulty: 'Easy', progress: '1/5 done', done: 1, total: 5, color: '#EC4899' },
  { id: 6, name: 'Basic Algebra', icon: '🧮', difficulty: 'Hard', progress: '0/8 done', done: 0, total: 8, color: '#8B5CF6' },
];

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "What is 1/2 + 1/4?",
    options: ["1/6", "3/4", "2/4", "1/4"],
    correctIndex: 1
  },
  {
    id: 2,
    text: "Which fraction is equivalent to 2/3?",
    options: ["4/6", "3/4", "1/2", "5/9"],
    correctIndex: 0
  },
  {
    id: 3,
    text: "What is 3/4 of 20?",
    options: ["10", "12", "15", "18"],
    correctIndex: 2
  }
];

// --- Components ---

const ScreenWrapper = ({ children, className = "", maxWidth = "max-w-7xl" }: { children: React.ReactNode, className?: string, maxWidth?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
    className={`flex flex-col h-full pb-24 md:pb-8 pt-6 md:pt-10 px-5 md:px-8 mx-auto w-full ${maxWidth} ${className}`}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedClass, setSelectedClass] = useState<ClassInfo | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<(number | null)[]>([]);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);

  // Navigation handlers
  const goToHome = () => setCurrentScreen('home');
  const goToChapters = (cls: ClassInfo) => {
    setSelectedClass(cls);
    setCurrentScreen('chapters');
  };
  const goToLesson = (chapter: Chapter) => {
    setSelectedChapter(chapter);
    setCurrentScreen('lesson');
  };
  const startQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setScore(0);
    setIsAnswered(false);
    setCurrentScreen('quiz');
  };
  const goToProgress = () => setCurrentScreen('progress');
  const goToProfile = () => setCurrentScreen('profile');

  // Quiz logic
  const handleAnswer = (index: number) => {
    if (isAnswered) return;

    const newAnswers = [...quizAnswers];
    newAnswers[quizStep] = index;
    setQuizAnswers(newAnswers);
    setIsAnswered(true);

    if (index === QUIZ_QUESTIONS[quizStep].correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(prev => prev + 1);
      setIsAnswered(false);
    } else {
      setCurrentScreen('results');
    }
  };

  // --- Components ---

  const NavItems = [
    { id: 'home', icon: <Home size={22} />, label: 'Home' },
    { id: 'chapters', icon: <BookOpen size={22} />, label: 'Learn' },
    { id: 'progress', icon: <BarChart2 size={22} />, label: 'Stats' },
    { id: 'profile', icon: <User size={22} />, label: 'Me' },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'chapters') {
      if (selectedClass) setCurrentScreen('chapters');
      else goToChapters(CLASSES[2]);
    } else {
      setCurrentScreen(id as Screen);
    }
  };

  const isTabActive = (id: string) => {
    return currentScreen === id ||
      (id === 'chapters' && ['chapters', 'lesson', 'quiz', 'results'].includes(currentScreen));
  };

  // --- Render Screens ---

  const renderHome = () => (
    <ScreenWrapper>
      <div className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold text-app-text-primary">Hey, ready to learn? 👋</h1>
          <p className="text-app-text-secondary md:text-lg">Pick your class to begin</p>
        </div>
        <div className="w-12 h-12 md:w-16 md:h-16 bg-app-primary/10 rounded-full flex items-center justify-center border-2 border-app-primary/20">
          <span className="text-app-primary font-bold md:text-xl">JD</span>
        </div>
      </div>

      {/* Continue Banner */}
      <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={() => goToChapters(CLASSES[2])}
        className="mt-6 p-4 md:p-6 bg-app-primary rounded-2xl text-white shadow-lg shadow-app-primary/20 flex items-center justify-between cursor-pointer max-w-2xl"
      >
        <div className="flex items-center gap-3 md:gap-5">
          <div className="w-10 h-10 md:w-14 md:h-14 bg-white/20 rounded-xl flex items-center justify-center">
            <Clock size={20} className="md:w-7 md:h-7" />
          </div>
          <div>
            <p className="text-xs md:text-sm text-white/80 font-medium">CONTINUE LEARNING</p>
            <p className="font-bold md:text-xl">Class 5 · Fractions</p>
          </div>
        </div>
        <ChevronRight size={20} className="md:w-6 md:h-6" />
      </motion.div>

      {/* Class Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-8">
        {CLASSES.map((cls, idx) => (
          <motion.div
            key={cls.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => goToChapters(cls)}
            className={`p-5 md:p-8 rounded-2xl bg-gradient-to-br ${cls.gradient} border border-white/50 shadow-sm cursor-pointer flex flex-col items-start h-36 md:h-48 justify-between`}
          >
            <div className="w-10 h-10 md:w-14 md:h-14 bg-white/40 rounded-xl flex items-center justify-center text-xl md:text-3xl">
              {idx === 0 ? '🍎' : idx === 1 ? '🚀' : idx === 2 ? '🧩' : idx === 3 ? '🎨' : idx === 4 ? '🌱' : '🔮'}
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-extrabold text-app-text-primary leading-tight">{cls.name}</h3>
              <p className="text-xs md:text-sm text-app-text-primary/70 font-medium">{cls.tagline}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </ScreenWrapper>
  );

  const renderChapters = () => (
    <ScreenWrapper>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={goToHome} className="p-2 bg-white rounded-xl shadow-sm border border-app-border">
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl md:text-3xl font-bold">{selectedClass?.name} · Mathematics</h2>
        </div>

        <div className="bg-white p-4 md:p-6 rounded-2xl border border-app-border shadow-sm max-w-md">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm md:text-base font-bold text-app-text-primary">Overall Progress</span>
            <span className="text-sm md:text-base font-bold text-app-primary">40%</span>
          </div>
          <div className="w-full h-2 md:h-3 bg-app-bg rounded-full overflow-hidden">
            <div className="h-full bg-app-primary w-[40%] rounded-full" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {CHAPTERS.map((chapter, idx) => (
          <motion.div
            key={chapter.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.06 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => goToLesson(chapter)}
            className="bg-white p-4 md:p-6 rounded-2xl border border-app-border shadow-sm flex items-center gap-4 relative overflow-hidden cursor-pointer group"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: chapter.color }} />
            <div className="w-12 h-12 md:w-16 md:h-16 bg-app-bg rounded-xl flex items-center justify-center text-2xl md:text-3xl">
              {chapter.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold md:text-xl text-app-text-primary">{chapter.name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${chapter.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-600' :
                    chapter.difficulty === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-rose-100 text-rose-600'
                  }`}>
                  {chapter.difficulty}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 md:h-2 bg-app-bg rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: chapter.color,
                      width: `${(chapter.done / chapter.total) * 100}%`
                    }}
                  />
                </div>
                <span className="text-xs font-bold text-app-text-secondary">{chapter.progress}</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-app-border group-hover:text-app-primary transition-colors" />
          </motion.div>
        ))}
      </div>
    </ScreenWrapper>
  );

  const renderLesson = () => (
    <ScreenWrapper maxWidth="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => setCurrentScreen('chapters')} className="p-2 bg-white rounded-xl shadow-sm border border-app-border">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl md:text-2xl font-bold">{selectedChapter?.name} {selectedChapter?.icon}</h2>
      </div>

      <div className="inline-block px-3 py-1 bg-app-primary/10 text-app-primary rounded-full text-xs font-bold mb-4">
        Lesson 1 of 5
      </div>

      <h1 className="text-3xl md:text-4xl font-extrabold text-app-text-primary mb-6 leading-tight">What is a Fraction?</h1>

      <div className="bg-white p-6 md:p-8 rounded-2xl border border-app-border shadow-sm mb-6">
        <p className="text-app-text-secondary md:text-lg leading-relaxed mb-6">
          A fraction represents a <span className="text-app-text-primary font-bold">part of a whole</span>.
          When we divide something into equal parts, each part is a fraction of the entire thing.
        </p>

        <div className="bg-app-bg p-6 md:p-10 rounded-2xl border border-dashed border-app-border flex flex-col items-center">
          <div className="flex items-center gap-8 mb-4">
            <div className="text-center">
              <div className="text-2xl md:text-4xl font-bold border-b-2 border-app-text-primary pb-1">1</div>
              <div className="text-2xl md:text-4xl font-bold pt-1">2</div>
            </div>
            <div className="text-2xl md:text-4xl font-bold text-app-text-secondary">=</div>
            <div className="w-32 h-12 md:w-48 md:h-16 border-2 border-app-text-primary rounded-lg flex overflow-hidden">
              <div className="w-1/2 h-full bg-app-primary" />
              <div className="w-1/2 h-full bg-white" />
            </div>
          </div>
          <p className="text-xs md:text-sm font-bold text-app-text-secondary uppercase tracking-widest">One part out of two equal parts</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg md:text-xl">Key Points</h3>
        {[
          "The top number is the Numerator (how many parts we have).",
          "The bottom number is the Denominator (total equal parts).",
          "The line between them is called the Vinculum."
        ].map((point, i) => (
          <div key={i} className="flex gap-3 items-start">
            <div className="w-2 h-2 rounded-full bg-app-primary mt-2 flex-shrink-0" />
            <p className="text-app-text-secondary md:text-lg font-medium">{point}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={startQuiz}
          className="w-full py-4 bg-app-primary text-white rounded-2xl font-bold shadow-lg shadow-app-primary/20 flex items-center justify-center gap-2 md:text-lg"
        >
          Try a Question <ChevronRight size={20} />
        </motion.button>
      </div>
    </ScreenWrapper>
  );

  const renderQuiz = () => {
    const question = QUIZ_QUESTIONS[quizStep];
    const selectedOption = quizAnswers[quizStep];

    return (
      <ScreenWrapper maxWidth="max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <div className="flex-1 mr-4">
            <div className="flex justify-between text-xs md:text-sm font-bold text-app-text-secondary mb-2">
              <span>Question {quizStep + 1} of {QUIZ_QUESTIONS.length}</span>
              <span>{selectedChapter?.name}</span>
            </div>
            <div className="w-full h-2 md:h-3 bg-app-border rounded-full overflow-hidden">
              <div
                className="h-full bg-app-primary transition-all duration-300"
                style={{ width: `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>
          <button onClick={() => setCurrentScreen('lesson')} className="p-2 text-app-text-secondary">
            <XCircle size={24} />
          </button>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl border border-app-border shadow-sm mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-app-text-primary text-center leading-tight">
            {question.text}
          </h2>
        </div>

        <div className="space-y-4">
          {question.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === question.correctIndex;
            const showResult = isAnswered;

            let cardStyle = "bg-white border-app-border";
            let circleStyle = "bg-app-primary/10 text-app-primary";
            let icon = null;

            if (showResult) {
              if (isCorrect) {
                cardStyle = "bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500";
                circleStyle = "bg-emerald-500 text-white";
                icon = <CheckCircle2 size={20} className="text-emerald-500" />;
              } else if (isSelected && !isCorrect) {
                cardStyle = "bg-rose-50 border-rose-500 ring-1 ring-rose-500 animate-shake";
                circleStyle = "bg-rose-500 text-white";
                icon = <XCircle size={20} className="text-rose-500" />;
              }
            } else if (isSelected) {
              cardStyle = "bg-app-primary/5 border-app-primary ring-1 ring-app-primary";
              circleStyle = "bg-app-primary text-white";
            }

            return (
              <motion.button
                key={idx}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswered}
                className={`w-full p-4 md:p-6 rounded-2xl border flex items-center gap-4 transition-all duration-200 ${cardStyle}`}
              >
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-sm md:text-base ${circleStyle}`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="flex-1 text-left font-bold text-app-text-primary md:text-lg">{option}</span>
                {icon}
              </motion.button>
            );
          })}
        </div>

        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <button
              onClick={nextQuestion}
              className="w-full py-4 md:py-5 bg-app-text-primary text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 md:text-lg"
            >
              {quizStep < QUIZ_QUESTIONS.length - 1 ? "Next Question" : "Finish Quiz"} <ChevronRight size={20} />
            </button>
          </motion.div>
        )}
      </ScreenWrapper>
    );
  };

  const renderResults = () => {
    const percentage = (score / QUIZ_QUESTIONS.length) * 100;

    return (
      <ScreenWrapper maxWidth="max-w-2xl" className="items-center text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 12 }}
          className="text-7xl md:text-9xl mb-6"
        >
          🎉
        </motion.div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-app-text-primary mb-2">Chapter Complete!</h1>
        <p className="text-app-text-secondary md:text-xl mb-10">You've mastered the basics of Fractions.</p>

        <div className="relative w-48 h-48 md:w-64 md:h-64 mb-10">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="38%"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-app-bg"
            />
            <circle
              cx="50%"
              cy="50%"
              r="38%"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray="240%"
              strokeDashoffset={`${240 - (240 * percentage) / 100}%`}
              strokeLinecap="round"
              className="text-app-primary transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl md:text-6xl font-black text-app-text-primary">{score}/{QUIZ_QUESTIONS.length}</span>
            <span className="text-xs md:text-sm font-bold text-app-text-secondary uppercase tracking-widest">Correct</span>
          </div>
        </div>

        <div className="bg-white p-4 md:p-6 rounded-2xl border border-app-border shadow-sm mb-10 w-full">
          <p className="font-bold text-app-text-primary md:text-xl italic">
            {score === 3 ? "Perfect score! You're a math genius! 🌟" :
              score === 2 ? "Great job! Almost there! 💪" :
                "Keep practicing, you'll get it! 🔄"}
          </p>
        </div>

        <div className="w-full space-y-4">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => goToChapters(selectedClass!)}
            className="w-full py-4 md:py-5 bg-app-primary text-white rounded-2xl font-bold shadow-lg shadow-app-primary/20 md:text-lg"
          >
            Next Chapter
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={startQuiz}
            className="w-full py-4 md:py-5 bg-white text-app-primary border-2 border-app-primary rounded-2xl font-bold md:text-lg"
          >
            Try Again
          </motion.button>
        </div>

        <button
          onClick={goToHome}
          className="mt-8 text-app-text-secondary font-bold hover:text-app-primary transition-colors md:text-lg"
        >
          Back to Home
        </button>
      </ScreenWrapper>
    );
  };

  const renderProgress = () => (
    <ScreenWrapper>
      <h1 className="text-3xl md:text-5xl font-extrabold text-app-text-primary mb-6">Your Progress</h1>

      <div className="grid grid-cols-3 gap-3 md:gap-6 mb-8 max-w-3xl">
        {[
          { label: 'Chapters', value: '4', icon: <BookOpen size={16} />, color: 'bg-indigo-500' },
          { label: 'Questions', value: '28', icon: <Zap size={16} />, color: 'bg-amber-500' },
          { label: 'Streak', value: '3d', icon: <Star size={16} />, color: 'bg-rose-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-3 md:p-6 rounded-2xl border border-app-border shadow-sm flex flex-col items-center text-center">
            <div className={`w-8 h-8 md:w-12 md:h-12 ${stat.color} text-white rounded-lg flex items-center justify-center mb-2`}>
              {stat.icon}
            </div>
            <span className="text-lg md:text-3xl font-black text-app-text-primary leading-none">{stat.value}</span>
            <span className="text-xs font-bold text-app-text-secondary uppercase mt-1">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="font-bold text-lg md:text-2xl">Class Performance</h3>
          <div className="space-y-4">
            {[
              { name: 'Class 5', progress: 40, color: 'bg-indigo-500' },
              { name: 'Class 4', progress: 100, color: 'bg-emerald-500' },
              { name: 'Class 3', progress: 100, color: 'bg-emerald-500' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-4 md:p-6 rounded-2xl border border-app-border shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold md:text-lg text-app-text-primary">{item.name}</span>
                  <span className="text-xs md:text-sm font-bold text-app-text-secondary">{item.progress}%</span>
                </div>
                <div className="w-full h-2 md:h-3 bg-app-bg rounded-full overflow-hidden">
                  <div className={`h-full ${item.color}`} style={{ width: `${item.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-bold text-lg md:text-2xl">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { title: 'Fractions Quiz', time: '2 hours ago', icon: '🔢' },
              { title: 'Geometry Lesson', time: 'Yesterday', icon: '📐' },
              { title: 'Class 4 Final', time: '3 days ago', icon: '🏆' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-4 p-3 md:p-5 bg-white rounded-2xl border border-app-border">
                <div className="w-10 h-10 md:w-14 md:h-14 bg-app-bg rounded-xl flex items-center justify-center text-xl md:text-3xl">
                  {activity.icon}
                </div>
                <div>
                  <p className="font-bold text-app-text-primary text-sm md:text-lg">{activity.title}</p>
                  <p className="text-xs md:text-sm text-app-text-secondary">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScreenWrapper>
  );

  const renderProfile = () => (
    <ScreenWrapper className="items-center">
      <div className="w-24 h-24 md:w-32 md:h-32 bg-app-primary/10 rounded-3xl border-4 border-white shadow-xl flex items-center justify-center mb-4 relative">
        <span className="text-3xl md:text-5xl font-black text-app-primary">JD</span>
        <div className="absolute -bottom-2 -right-2 w-8 h-8 md:w-10 md:h-10 bg-app-success rounded-full border-4 border-app-bg flex items-center justify-center">
          <CheckCircle2 size={14} className="text-white" />
        </div>
      </div>
      <h2 className="text-2xl md:text-4xl font-extrabold text-app-text-primary">Jane Doe</h2>
      <p className="text-app-text-secondary md:text-xl font-medium mb-8">Class 5 Student</p>

      <div className="w-full max-w-md space-y-3">
        {[
          { label: 'Account Settings', icon: <User size={18} /> },
          { label: 'Learning Preferences', icon: <BookOpen size={18} /> },
          { label: 'Achievements', icon: <Trophy size={18} /> },
          { label: 'Help & Support', icon: <BarChart2 size={18} /> },
        ].map((item, i) => (
          <button key={i} className="w-full p-4 bg-white rounded-2xl border border-app-border flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <div className="text-app-text-secondary group-hover:text-app-primary transition-colors">
                {item.icon}
              </div>
              <span className="font-bold text-app-text-primary md:text-lg">{item.label}</span>
            </div>
            <ChevronRight size={18} className="text-app-border" />
          </button>
        ))}
      </div>

      <button className="mt-12 text-rose-500 font-bold md:text-lg">Sign Out</button>
    </ScreenWrapper>
  );

  return (
    <div className="min-h-screen bg-app-bg flex flex-col">
      {/* Desktop Top Nav */}
      <nav className="hidden md:flex sticky top-0 bg-white/80 backdrop-blur-lg border-b border-app-border z-50 px-8 py-4 justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={goToHome}>
          <div className="w-10 h-10 bg-app-primary rounded-xl flex items-center justify-center text-white font-black text-xl">R</div>
          <span className="text-2xl font-black text-app-text-primary tracking-tight">RuralMathHelper</span>
        </div>
        <div className="flex gap-8">
          {NavItems.map((tab) => {
            const isActive = isTabActive(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => handleNavClick(tab.id)}
                className={`flex items-center gap-2 font-bold transition-all duration-200 ${isActive ? 'text-app-primary' : 'text-app-text-secondary hover:text-app-text-primary'}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-4 left-0 right-0 h-1 bg-app-primary rounded-full"
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-bold text-app-text-primary">Jane Doe</p>
            <p className="text-xs text-app-text-secondary">Class 5</p>
          </div>
          <div className="w-10 h-10 bg-app-primary/10 rounded-full flex items-center justify-center border border-app-primary/20">
            <span className="text-app-primary font-bold text-sm">JD</span>
          </div>
        </div>
      </nav>

      {/* Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && renderHome()}
          {currentScreen === 'chapters' && renderChapters()}
          {currentScreen === 'lesson' && renderLesson()}
          {currentScreen === 'quiz' && renderQuiz()}
          {currentScreen === 'results' && renderResults()}
          {currentScreen === 'progress' && renderProgress()}
          {currentScreen === 'profile' && renderProfile()}
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-app-border px-6 py-4 pb-8 flex justify-between items-center z-50">
        {NavItems.map((tab) => {
          const isActive = isTabActive(tab.id);
          return (
            <button
              key={tab.id}
              onClick={() => handleNavClick(tab.id)}
              className={`flex flex-col items-center gap-1 transition-all duration-200 ${isActive ? 'text-app-primary' : 'text-app-text-secondary'}`}
            >
              <div className="relative">
                {tab.icon}
                {isActive && (
                  <motion.div
                    layoutId="nav-dot"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-app-primary rounded-full"
                  />
                )}
              </div>
              <span className="text-xs font-bold uppercase tracking-wider">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

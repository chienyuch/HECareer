import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ChevronRight, 
  RotateCcw, 
  Briefcase, 
  GraduationCap, 
  Lightbulb,
  Loader2,
  Rocket
} from 'lucide-react';
import { questions } from './constants';
import { generateCareerAdvice, CareerAdvice } from './services/geminiService';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [step, setStep] = useState<'welcome' | 'quiz' | 'loading' | 'result'>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [mbtiResult, setMbtiResult] = useState('');
  const [careerAdvice, setCareerAdvice] = useState<CareerAdvice | null>(null);

  const startQuiz = () => {
    setStep('quiz');
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = async (finalAnswers: string[]) => {
    setStep('loading');
    
    // Count occurrences of each dimension
    const counts: Record<string, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    finalAnswers.forEach(ans => counts[ans]++);

    const type = [
      counts.E >= counts.I ? 'E' : 'I',
      counts.S >= counts.N ? 'S' : 'N',
      counts.T >= counts.F ? 'T' : 'F',
      counts.J >= counts.P ? 'J' : 'P'
    ].join('');

    setMbtiResult(type);
    
    try {
      const advice = await generateCareerAdvice(type);
      setCareerAdvice(advice);
      setStep('result');
    } catch (error) {
      console.error("Career advice generation failed:", error);
      // Fallback advice to prevent blank screen
      setCareerAdvice({
        suitableJobs: ["專業顧問", "管理人員", "研發工程師"],
        suitableMajors: ["商務管理", "工程學科", "社會科學"],
        otherSuggestions: "抱歉，AI 暫時無法生成詳細建議，但根據您的類型，您在專業領域中具有極佳的適應力。"
      });
      setStep('result');
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-bold-magenta selection:text-white">
      {/* Header */}
      <header className="p-6 flex justify-between items-center border-b-4 border-hua-eng-blue bg-white sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-hua-eng-blue rounded-xl border-4 border-charcoal flex items-center justify-center rotate-3">
            <span className="text-white font-black text-2xl">HE</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-xl tracking-tighter text-hua-eng-blue">華榮電線電纜</span>
            <span className="font-bold text-[10px] text-charcoal/60 uppercase">Hua Eng Wire & Cable</span>
          </div>
        </div>
        <div className="hidden sm:flex gap-6 font-bold text-charcoal/60">
          <a 
            href="https://www.hegroup.com.tw/index.php?option=module&lang=cht&task=pageinfo&id=1&index=1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-hua-eng-blue cursor-pointer transition-colors"
          >
            關於我們
          </a>
          <a 
            href="https://www.hegroup.com.tw/index.php?option=module&lang=cht&task=pageinfo&id=41&index=7" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-hua-eng-blue cursor-pointer transition-colors"
          >
            職缺機會
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-4 sm:p-8">
        <AnimatePresence mode="wait">
          {step === 'welcome' && (
            <motion.div 
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl w-full text-center space-y-8"
            >
              <div className="inline-block p-4 bg-white rounded-full border-4 border-hua-eng-blue shadow-[4px_4px_0px_0px_rgba(13,71,161,0.2)] mb-4">
                <Sparkles className="w-12 h-12 text-hua-eng-blue animate-pulse" />
              </div>
              <h1 className="text-5xl sm:text-7xl font-black text-charcoal leading-none tracking-tighter">
                探索你的<br />
                <span className="text-hua-eng-blue">職涯超能力</span>
              </h1>
              <p className="text-xl font-bold text-charcoal/70 max-w-lg mx-auto">
                只需 8 個問題，讓 AI 為你量身打造最適合的人格職涯建議。
              </p>
              <button 
                onClick={startQuiz}
                className="neo-button text-2xl group"
              >
                立即開始測驗
                <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {step === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-xl w-full glass-card p-8 sm:p-12"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="px-4 py-1 bg-accent-blue text-white font-bold rounded-full border-2 border-charcoal text-sm">
                  問題 {currentQuestionIndex + 1} / {questions.length}
                </span>
                <div className="w-32 h-4 bg-charcoal/10 rounded-full border-2 border-charcoal overflow-hidden">
                  <motion.div 
                    className="h-full bg-hua-eng-blue"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <h2 className="text-3xl font-black text-charcoal mb-10 leading-tight">
                {questions[currentQuestionIndex].text}
              </h2>

              <div className="grid gap-4">
                {questions[currentQuestionIndex].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(opt.value)}
                    className="w-full text-left p-6 bg-white border-4 border-charcoal rounded-2xl font-bold text-xl hover:bg-cool-teal hover:text-white transition-all group relative overflow-hidden"
                  >
                    <span className="relative z-10">{opt.text}</span>
                    <div className="absolute inset-0 bg-charcoal opacity-0 group-active:opacity-10 transition-opacity" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'loading' && (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-6"
            >
              <div className="relative inline-block">
                <Loader2 className="w-20 h-20 text-hua-eng-blue animate-spin" />
                <Rocket className="w-10 h-10 text-accent-blue absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <h2 className="text-3xl font-black text-charcoal">AI 正在分析你的靈魂...</h2>
              <p className="font-bold text-charcoal/60">這將會非常精準，請稍候。</p>
            </motion.div>
          )}

          {step === 'result' && careerAdvice && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-3xl w-full glass-card p-8 sm:p-12 space-y-10"
            >
              <div className="text-center space-y-4">
                <div className="inline-block px-6 py-2 bg-charcoal text-white font-black text-2xl rounded-full mb-2">
                  {mbtiResult}
                </div>
                <h2 className="text-4xl sm:text-5xl font-black text-charcoal">你的職涯性向報告</h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-hua-eng-blue">
                    <Briefcase className="w-6 h-6" />
                    <h3 className="text-xl font-black uppercase tracking-wider">適合的工作類型</h3>
                  </div>
                  <ul className="space-y-2">
                    {careerAdvice.suitableJobs.map((job, i) => (
                      <li key={i} className="flex items-center gap-2 font-bold text-lg text-charcoal/80">
                        <div className="w-2 h-2 bg-accent-blue rounded-full" />
                        {job}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-accent-blue">
                    <GraduationCap className="w-6 h-6" />
                    <h3 className="text-xl font-black uppercase tracking-wider">適合的專業</h3>
                  </div>
                  <ul className="space-y-2">
                    {careerAdvice.suitableMajors.map((major, i) => (
                      <li key={i} className="flex items-center gap-2 font-bold text-lg text-charcoal/80">
                        <div className="w-2 h-2 bg-hua-eng-blue rounded-full" />
                        {major}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 bg-light-blue/50 border-4 border-dashed border-hua-eng-blue rounded-2xl space-y-3">
                <div className="flex items-center gap-2 text-charcoal">
                  <Lightbulb className="w-6 h-6" />
                  <h3 className="text-xl font-black">其他建議</h3>
                </div>
                <p className="font-bold text-lg leading-relaxed text-charcoal/80">
                  {careerAdvice.otherSuggestions}
                </p>
              </div>

              <div className="text-center pt-8 border-t-4 border-charcoal space-y-6">
                <h3 className="text-3xl sm:text-5xl font-black text-hua-eng-blue tracking-tighter">
                  歡迎加入 華榮電線電纜
                </h3>
                <p className="font-bold text-charcoal/60">HUA ENG WIRE & CABLE CO., LTD.</p>
                <button 
                  onClick={startQuiz}
                  className="neo-button-teal group"
                >
                  <RotateCcw className="inline-block mr-2 group-hover:rotate-180 transition-transform duration-500" />
                  重新測驗
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-8 border-t-4 border-charcoal bg-white flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3 grayscale opacity-50">
          <div className="w-8 h-8 bg-hua-eng-blue rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-sm">HE</span>
          </div>
          <span className="font-black text-lg tracking-tighter text-charcoal uppercase">Hua Eng</span>
        </div>
        <p className="font-bold text-charcoal/40 text-sm text-center">
          © 2026 華榮電線電纜股份有限公司. All rights reserved.<br />
          HUA ENG WIRE & CABLE CO., LTD.
        </p>
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-charcoal flex items-center justify-center hover:bg-sunny-yellow transition-colors cursor-pointer">
            <span className="font-black">f</span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-charcoal flex items-center justify-center hover:bg-sunny-yellow transition-colors cursor-pointer">
            <span className="font-black">in</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState } from 'react';
import { AppState, Message, RecommendationResult } from './types';
import { startInterview, getNextQuestion, analyzeAndRecommend } from './services/geminiService';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import { Loader2 } from 'lucide-react';

// Total questions to ask before analyzing
const TOTAL_QUESTIONS = 5;

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [history, setHistory] = useState<Message[]>([]);
  const [results, setResults] = useState<RecommendationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = async () => {
    setIsLoading(true);
    try {
      const firstQuestion = await startInterview();
      setHistory([{ role: 'model', text: firstQuestion }]);
      setAppState(AppState.QUIZ);
    } catch (error) {
      console.error("Failed to start", error);
      alert("Something went wrong initializing the AI. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = async (answer: string) => {
    // 1. Update history with user answer
    const newHistory: Message[] = [...history, { role: 'user', text: answer }];
    setHistory(newHistory);
    
    // Calculate how many user answers we have
    const userAnswersCount = newHistory.filter(m => m.role === 'user').length;

    setIsLoading(true);

    try {
      if (userAnswersCount >= TOTAL_QUESTIONS) {
        // 2. If we have enough answers, move to analysis
        setAppState(AppState.ANALYZING);
        const recommendation = await analyzeAndRecommend(newHistory);
        setResults(recommendation);
        setAppState(AppState.RESULTS);
      } else {
        // 3. Otherwise, get the next question
        const nextQuestion = await getNextQuestion(newHistory);
        setHistory([...newHistory, { role: 'model', text: nextQuestion }]);
      }
    } catch (error) {
      console.error("Error in flow", error);
      alert("The AI had a hiccup. Please try answering again.");
      // Rollback last user message if error to allow retry
      setHistory(prev => prev.slice(0, -1)); 
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestart = () => {
    setHistory([]);
    setResults(null);
    setAppState(AppState.WELCOME);
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed transition-all duration-500"
      style={{ 
        backgroundImage: `url('https://images.unsplash.com/photo-1614850523060-8da1d56ae167?q=80&w=2070&auto=format&fit=crop')`,
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="min-h-screen bg-white/30 backdrop-blur-sm overflow-y-auto">
        <div className="container mx-auto px-4 py-8">
          {/* Simple Navbar */}
          <header className="flex items-center justify-between mb-8 md:mb-12">
            <div className="flex items-center gap-2 cursor-pointer bg-white/80 px-4 py-2 rounded-full shadow-sm backdrop-blur-md" onClick={handleRestart}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">U</span>
              </div>
              <span className="text-lg font-bold text-gray-800 tracking-tight">UniPath AI</span>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="transition-all duration-500 ease-in-out">
            {appState === AppState.WELCOME && (
              <WelcomeScreen onStart={handleStart} isLoading={isLoading} />
            )}

            {appState === AppState.QUIZ && (
              <QuizScreen 
                history={history} 
                onAnswer={handleAnswer} 
                isThinking={isLoading}
                questionCount={history.filter(m => m.role === 'user').length}
                totalQuestions={TOTAL_QUESTIONS}
              />
            )}

            {appState === AppState.ANALYZING && (
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                  <div className="bg-white/80 backdrop-blur-md p-12 rounded-3xl shadow-xl">
                    <div className="relative inline-block">
                      <div className="w-24 h-24 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Loader2 className="w-10 h-10 text-indigo-600 animate-pulse" />
                      </div>
                    </div>
                    <h2 className="mt-8 text-2xl font-bold text-gray-900">Analyzing your profile...</h2>
                    <p className="mt-2 text-gray-600 font-medium animate-pulse">Connecting your interests to university data...</p>
                  </div>
              </div>
            )}

            {appState === AppState.RESULTS && results && (
              <ResultsScreen results={results} onRestart={handleRestart} />
            )}
          </main>

          <footer className="mt-20 text-center text-gray-600 font-medium text-sm pb-8">
            <p className="bg-white/50 inline-block px-4 py-1 rounded-full backdrop-blur-sm">
              © {new Date().getFullYear()} UniPath AI. Powered by Gemini.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default App;

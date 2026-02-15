import React from 'react';
import { GraduationCap, ArrowRight, Sparkles } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
  isLoading: boolean;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, isLoading }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 max-w-5xl mx-auto">
      
      {/* Main Glass Card */}
      <div className="bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl border border-white/50 w-full">
        
        <div className="mb-8 relative inline-block">
          <div className="absolute -inset-4 bg-indigo-500/30 rounded-full blur-xl animate-pulse"></div>
          <div className="bg-white p-5 rounded-2xl shadow-lg relative ring-4 ring-indigo-50">
            <GraduationCap className="w-16 h-16 text-indigo-600" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 tracking-tight leading-tight">
          Discover Your Perfect <br />
          <span className="relative inline-block mt-2 md:mt-4 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
            <span className="absolute inset-0 bg-purple-600 rounded-lg shadow-lg transform translate-y-1 translate-x-1 opacity-20"></span>
            <span className="relative z-10 bg-purple-600 text-white px-6 py-1 rounded-lg shadow-xl block">
              University Path
            </span>
          </span>
        </h1>
        
        <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
          Not sure what to study? Chat with our AI counselor. We'll ask you a few simple questions about what you love and hate, then match you with the ideal degree programs.
        </p>

        <button
          onClick={onStart}
          disabled={isLoading}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-gray-900 rounded-full hover:bg-purple-700 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/30"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 animate-spin" />
              Initializing...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Find My Program <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          )}
        </button>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🎯', title: 'Personalized', desc: 'Tailored specifically to your unique interests and personality.', color: 'bg-blue-50 hover:bg-blue-100 text-blue-600' },
            { icon: '⚡', title: 'Quick & Easy', desc: 'Just answer 5 simple questions. No long forms.', color: 'bg-amber-50 hover:bg-amber-100 text-amber-600' },
            { icon: '🧠', title: 'AI Powered', desc: 'Uses advanced Gemini reasoning to find deep connections.', color: 'bg-purple-50 hover:bg-purple-100 text-purple-600' }
          ].map((item, idx) => (
            <div key={idx} className={`${item.color} p-6 rounded-2xl border border-transparent transition-all duration-300 transform hover:-translate-y-1`}>
              <div className="text-3xl mb-3 bg-white w-12 h-12 flex items-center justify-center rounded-xl shadow-sm">{item.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1 text-lg">{item.title}</h3>
              <p className="text-sm text-gray-700 font-medium leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;

import React from 'react';
import { RecommendationResult } from '../types';
import { BookOpen, CheckCircle, Briefcase, RefreshCw, Star } from 'lucide-react';

interface ResultsScreenProps {
  results: RecommendationResult;
  onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ results, onRestart }) => {
  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full text-green-600 mb-6">
          <Star className="w-8 h-8 fill-current" />
        </div>
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Your Perfect Path Found!</h2>
        <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-indigo-100 shadow-sm max-w-3xl mx-auto">
           <p className="text-lg text-gray-700 leading-relaxed italic">
            "{results.summary}"
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
        {results.programs.map((program, idx) => (
          <div 
            key={idx} 
            className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
          >
            <div className={`h-3 w-full ${idx === 0 ? 'bg-indigo-500' : idx === 1 ? 'bg-purple-500' : 'bg-pink-500'}`} />
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-gray-50 rounded-xl">
                  <BookOpen className="w-6 h-6 text-gray-700" />
                </div>
                {idx === 0 && (
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wide rounded-full">
                    Top Match
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                {program.description}
              </p>

              <div className="space-y-4 mb-8 flex-1">
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Why it fits you</h4>
                  <div className="flex items-start gap-2 text-sm text-gray-700 bg-indigo-50/50 p-3 rounded-lg border border-indigo-50">
                    <CheckCircle className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                    <span>{program.matchReason}</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Career Paths</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.potentialCareers.map((career, cIdx) => (
                      <span key={cIdx} className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-md">
                        <Briefcase className="w-3 h-3" />
                        {career}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600 rounded-full font-semibold shadow-sm hover:shadow-md transition-all"
        >
          <RefreshCw className="w-5 h-5" />
          Start Over
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;

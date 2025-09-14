import React, { useEffect, useState } from 'react';
import { Sparkles, Calendar, Heart, Smile } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (section: string) => void;
  streakCount: number;
}

const motivationalQuotes = [
  "Every day is a new beginning. Take a deep breath, smile, and start again.",
  "You are capable of amazing things. Believe in yourself.",
  "Progress, not perfection. You're doing better than you think.",
  "Your mental health matters. Take care of yourself today.",
  "Small steps every day lead to big changes over time."
];

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, streakCount }) => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % motivationalQuotes.length);
    }, 5000);

    const welcomeTimer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(welcomeTimer);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative">
      {/* Welcome Animation */}
      {showWelcome && (
        <div className="fixed inset-0 z-50 bg-gradient-to-br from-orange-400 via-pink-400 to-purple-400 flex items-center justify-center">
          <div className="text-center animate-pulse">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6 mx-auto backdrop-blur-sm">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">MoodVibe Journal</h1>
            <p className="text-white/90 text-lg">Welcome back! ✨</p>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="text-center max-w-4xl px-6">
        {/* Logo */}
        <div className="w-32 h-32 bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 rounded-full flex items-center justify-center mb-8 mx-auto shadow-2xl animate-bounce">
          <span className="text-4xl">🌻</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
          MoodVibe Journal
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          Your beautiful space for daily reflection, mood tracking, and personal growth. 
          Let's create something magical together! ✨
        </p>

        {/* Streak Display */}
        <div className="bg-gradient-to-r from-orange-100 to-pink-100 rounded-2xl p-6 mb-8 border border-orange-200/50">
          <div className="flex items-center justify-center space-x-3">
            <span className="text-3xl">🔥</span>
            <div>
              <p className="text-2xl font-bold text-orange-600">{streakCount} Day Streak!</p>
              <p className="text-gray-600">Keep up the amazing work!</p>
            </div>
          </div>
        </div>

        {/* Rotating Quote */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-white/50 shadow-lg">
          <p className="text-gray-700 text-lg italic font-medium leading-relaxed">
            "{motivationalQuotes[currentQuote]}"
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <button
            onClick={() => onNavigate('mood')}
            className="bg-gradient-to-br from-yellow-400 to-orange-400 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <Smile className="w-8 h-8 mx-auto mb-2" />
            <span className="font-semibold">Track Mood</span>
          </button>
          
          <button
            onClick={() => onNavigate('mood-heatmap')}
            className="bg-gradient-to-br from-green-400 to-blue-400 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <Calendar className="w-8 h-8 mx-auto mb-2" />
            <span className="font-semibold">View Progress</span>
          </button>
          
          <button
            onClick={() => onNavigate('health')}
            className="bg-gradient-to-br from-pink-400 to-red-400 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <Heart className="w-8 h-8 mx-auto mb-2" />
            <span className="font-semibold">Health Log</span>
          </button>
          
          <button
            onClick={() => onNavigate('journal')}
            className="bg-gradient-to-br from-purple-400 to-indigo-400 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <span className="text-2xl mb-2 block">📝</span>
            <span className="font-semibold">Journal</span>
          </button>
        </div>

        {/* Start Button */}
        <button
          onClick={() => onNavigate('mood')}
          className="bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xl font-semibold px-12 py-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:from-orange-600 hover:to-pink-600"
        >
          Start Your Day ✨
        </button>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 text-4xl animate-pulse opacity-60">🌸</div>
      <div className="absolute top-32 right-16 text-3xl animate-bounce opacity-60" style={{ animationDelay: '1s' }}>🦋</div>
      <div className="absolute bottom-20 left-20 text-5xl animate-pulse opacity-60" style={{ animationDelay: '2s' }}>🌿</div>
      <div className="absolute bottom-32 right-10 text-4xl animate-bounce opacity-60" style={{ animationDelay: '0.5s' }}>✨</div>
    </div>
  );
};

export default LandingPage;
import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, Calendar, Award, RefreshCw } from 'lucide-react';

const challenges = [
  { day: 1, task: 'Clean the bed sheets', emoji: '🛏️', category: 'home' },
  { day: 2, task: 'Listen to music from your younger years', emoji: '🎵', category: 'nostalgia' },
  { day: 3, task: 'Meditate', emoji: '🧘‍♀️', category: 'wellness' },
  { day: 4, task: 'Treat yourself to some flowers', emoji: '🌸', category: 'self-care' },
  { day: 5, task: 'Compliment someone & yourself', emoji: '💖', category: 'kindness' },
  { day: 6, task: 'Dance like no one is watching', emoji: '💃', category: 'fun' },
  { day: 7, task: 'Take yourself out for lunch', emoji: '🍽️', category: 'self-care' },
  { day: 8, task: 'Do something creative', emoji: '🎨', category: 'creativity' },
  { day: 9, task: 'Take a relaxing hot bath or shower', emoji: '🛁', category: 'wellness' },
  { day: 10, task: 'Create a pinterest board full of things you love', emoji: '📌', category: 'creativity' },
  { day: 11, task: 'Bake a cake', emoji: '🍰', category: 'creativity' },
  { day: 12, task: 'Go for a walk', emoji: '🚶‍♀️', category: 'health' },
  { day: 13, task: 'Call a friend', emoji: '📞', category: 'social' },
  { day: 14, task: 'Read a book', emoji: '📚', category: 'learning' },
  { day: 15, task: 'Learn something new', emoji: '🌟', category: 'learning' },
  { day: 16, task: 'Try something new', emoji: '🆕', category: 'adventure' },
  { day: 17, task: 'Help someone', emoji: '🤝', category: 'kindness' },
  { day: 18, task: 'Start a journal', emoji: '📝', category: 'wellness' },
  { day: 19, task: 'Yoga', emoji: '🧘‍♂️', category: 'health' },
  { day: 20, task: 'Up-level something', emoji: '⬆️', category: 'growth' },
  { day: 21, task: 'Celebrate every win', emoji: '🎉', category: 'mindset' },
  { day: 22, task: 'Exercise', emoji: '💪', category: 'health' },
  { day: 23, task: 'Cook from scratch', emoji: '👩‍🍳', category: 'creativity' },
  { day: 24, task: 'Make a fancy breakfast', emoji: '🍳', category: 'self-care' },
  { day: 25, task: 'Listen to the birds', emoji: '🐦', category: 'mindfulness' },
  { day: 26, task: 'Tidy a room in your home', emoji: '🧹', category: 'home' },
  { day: 27, task: 'Visit somewhere new', emoji: '🗺️', category: 'adventure' },
  { day: 28, task: 'Watch the sunrise', emoji: '🌅', category: 'mindfulness' },
  { day: 29, task: 'Eat healthily', emoji: '🥗', category: 'health' },
  { day: 30, task: 'Have a PJ day', emoji: '👔', category: 'self-care' }
];

const categoryColors = {
  home: 'from-blue-400 to-cyan-400',
  nostalgia: 'from-purple-400 to-pink-400',
  wellness: 'from-green-400 to-emerald-400',
  'self-care': 'from-pink-400 to-rose-400',
  kindness: 'from-red-400 to-pink-400',
  fun: 'from-yellow-400 to-orange-400',
  creativity: 'from-purple-400 to-indigo-400',
  health: 'from-green-400 to-lime-400',
  social: 'from-blue-400 to-indigo-400',
  learning: 'from-indigo-400 to-purple-400',
  adventure: 'from-orange-400 to-red-400',
  growth: 'from-emerald-400 to-teal-400',
  mindset: 'from-yellow-400 to-amber-400',
  mindfulness: 'from-teal-400 to-cyan-400'
};

const HappinessChallenge: React.FC = () => {
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [currentDay, setCurrentDay] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('moodvibe_happiness_challenge');
    if (saved) {
      const data = JSON.parse(saved);
      setCompletedDays(data.completed || []);
      setCurrentDay(data.currentDay || 1);
    }
  }, []);

  const saveProgress = (completed: number[], day: number) => {
    const data = { completed, currentDay: day };
    localStorage.setItem('moodvibe_happiness_challenge', JSON.stringify(data));
    setCompletedDays(completed);
    setCurrentDay(day);
  };

  const toggleDay = (day: number) => {
    let newCompleted;
    if (completedDays.includes(day)) {
      newCompleted = completedDays.filter(d => d !== day);
    } else {
      newCompleted = [...completedDays, day];
      // Show confetti effect
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
    
    saveProgress(newCompleted, Math.max(currentDay, day));
  };

  const resetChallenge = () => {
    saveProgress([], 1);
    setShowConfetti(false);
  };

  const getProgress = () => {
    const completed = completedDays.length;
    const total = challenges.length;
    const percentage = Math.round((completed / total) * 100);
    return { completed, total, percentage };
  };

  const { completed, total, percentage } = getProgress();

  const getStreakInfo = () => {
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    const sortedDays = [...completedDays].sort((a, b) => a - b);
    
    for (let i = 1; i <= 30; i++) {
      if (sortedDays.includes(i)) {
        tempStreak++;
        if (i === sortedDays[sortedDays.length - 1] && tempStreak > currentStreak) {
          currentStreak = tempStreak;
        }
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 0;
      }
    }
    
    longestStreak = Math.max(longestStreak, tempStreak);
    
    return { currentStreak, longestStreak };
  };

  const { currentStreak, longestStreak } = getStreakInfo();

  const getTodaySuggestion = () => {
    const today = new Date().getDate();
    const suggestionIndex = (today - 1) % challenges.length;
    return challenges[suggestionIndex];
  };

  const todaysSuggestion = getTodaySuggestion();

  return (
    <div className="max-w-6xl mx-auto relative">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            >
              {['🎉', '✨', '🌟', '💫', '🎊'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">30 Day Happiness Challenge</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Small daily actions that bring joy and positivity to your life ✨
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100">Progress</p>
              <p className="text-2xl font-bold">{percentage}%</p>
            </div>
            <Star className="w-8 h-8" />
          </div>
          <div className="mt-3 bg-white/20 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-400 to-emerald-400 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Completed</p>
              <p className="text-2xl font-bold">{completed}/{total}</p>
            </div>
            <CheckCircle className="w-8 h-8" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-400 to-indigo-400 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Current Streak</p>
              <p className="text-2xl font-bold">{currentStreak} days</p>
            </div>
            <Award className="w-8 h-8" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-100">Best Streak</p>
              <p className="text-2xl font-bold">{longestStreak} days</p>
            </div>
            <Calendar className="w-8 h-8" />
          </div>
        </div>
      </div>

      {/* Today's Suggestion */}
      <div className="bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 rounded-2xl p-6 mb-8 border border-blue-200">
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-2">🌟 Today's Happiness Task</h3>
          <div className="flex items-center justify-center space-x-3">
            <span className="text-3xl">{todaysSuggestion.emoji}</span>
            <p className="text-lg text-gray-700 font-medium">{todaysSuggestion.task}</p>
          </div>
          <button
            onClick={() => toggleDay(todaysSuggestion.day)}
            className={`mt-4 px-6 py-2 rounded-full transition-all duration-200 ${
              completedDays.includes(todaysSuggestion.day)
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            {completedDays.includes(todaysSuggestion.day) ? 'Completed! 🎉' : 'Mark as Done'}
          </button>
        </div>
      </div>

      {/* Challenge Grid */}
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">All Challenges</h3>
          <button
            onClick={resetChallenge}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {challenges.map(challenge => {
            const isCompleted = completedDays.includes(challenge.day);
            const colorClass = categoryColors[challenge.category as keyof typeof categoryColors];
            
            return (
              <div
                key={challenge.day}
                onClick={() => toggleDay(challenge.day)}
                className={`cursor-pointer transition-all duration-200 hover:scale-105 rounded-2xl p-4 text-center relative ${
                  isCompleted 
                    ? `bg-gradient-to-br ${colorClass} text-white shadow-lg` 
                    : 'bg-white hover:bg-gray-50 text-gray-700 shadow-md border border-gray-200'
                }`}
              >
                {/* Completed indicator */}
                {isCompleted && (
                  <div className="absolute -top-2 -right-2 bg-yellow-400 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    ✓
                  </div>
                )}

                {/* Day number */}
                <div className={`text-sm font-bold mb-2 ${isCompleted ? 'text-white' : 'text-gray-500'}`}>
                  Day {challenge.day}
                </div>

                {/* Emoji */}
                <div className="text-3xl mb-2">{challenge.emoji}</div>

                {/* Task */}
                <p className={`text-sm font-medium leading-tight ${isCompleted ? 'text-white' : 'text-gray-700'}`}>
                  {challenge.task}
                </p>

                {/* Category badge */}
                <div className={`mt-2 text-xs px-2 py-1 rounded-full ${
                  isCompleted ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {challenge.category}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Motivational Message */}
      <div className="bg-gradient-to-r from-rose-100 via-pink-100 to-purple-100 rounded-2xl p-6 border border-rose-200 text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-xl font-bold text-gray-800 mb-4">💝 Remember</h3>
          <p className="text-gray-700 leading-relaxed">
            Happiness is not a destination, it's a journey made of small, meaningful moments. 
            Each task you complete is a step towards building a more joyful and fulfilling life. 
            Be proud of every small victory! 🌈
          </p>
          {completed === total && (
            <div className="mt-6 p-4 bg-yellow-100 rounded-xl border border-yellow-200">
              <p className="text-yellow-800 font-bold text-lg">
                🎉 Congratulations! You've completed the 30-day happiness challenge! 🎉
              </p>
              <p className="text-yellow-700 mt-2">
                You're officially a happiness champion! Consider starting a new round or creating your own challenges.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HappinessChallenge;
import React, { useState, useEffect } from 'react';
import { Calendar, TrendingUp } from 'lucide-react';

const moodColors = {
  'Joyful': 'bg-yellow-400',
  'Peaceful': 'bg-green-400',
  'Sad': 'bg-blue-400',
  'Angry': 'bg-red-400',
  'Anxious': 'bg-purple-400',
  'Tired': 'bg-gray-400',
  'Confident': 'bg-orange-400',
  'Grateful': 'bg-pink-400'
};

const moodEmojis = {
  'Joyful': '😄',
  'Peaceful': '😌',
  'Sad': '😔',
  'Angry': '😠',
  'Anxious': '😰',
  'Tired': '😴',
  'Confident': '😎',
  'Grateful': '🤗'
};

const MoodHeatmap: React.FC = () => {
  const [moodData, setMoodData] = useState<Record<string, any>>({});
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [rainEmojis, setRainEmojis] = useState<{emoji: string, key: number}[]>([]);

  useEffect(() => {
    const savedMoods = localStorage.getItem('moodvibe_moods');
    if (savedMoods) {
      setMoodData(JSON.parse(savedMoods));
    }
  }, []);

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const formatDate = (day: number) => {
    return `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
  
  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
  };

  const getMoodStats = () => {
    const stats: Record<string, number> = {};
    Object.values(moodData).forEach((entry: any) => {
      if (entry.mood) {
        stats[entry.mood] = (stats[entry.mood] || 0) + 1;
      }
    });
    return stats;
  };

  const stats = getMoodStats();
  const mostCommonMood = Object.keys(stats).reduce((a, b) => stats[a] > stats[b] ? a : b, '');

  // Helper to trigger rain
  const triggerRain = (emoji: string) => {
    // Generate 30 falling emojis with random horizontal positions
    const newRain = Array.from({length: 30}, (_, i) => ({
      emoji,
      key: Date.now() + i + Math.random()
    }));
    setRainEmojis(newRain);
    // Remove after animation (2.5s)
    setTimeout(() => setRainEmojis([]), 2500);
  };

  return (
    <div className="max-w-6xl mx-auto relative mood-heatmap-bg">
      {/* Decorative Floating Particles */}
      <div className="absolute inset-0 opacity-80 pointer-events-none z-0">
        <div className="absolute top-4 left-4">
          <svg width="100" height="100" viewBox="0 0 100 100" className="text-orange-700">
            <circle cx="20" cy="20" r="3" fill="currentColor" />
            <circle cx="80" cy="80" r="2" fill="currentColor" />
            <circle cx="60" cy="30" r="2.5" fill="currentColor" />
            <circle cx="40" cy="70" r="1.5" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute bottom-4 right-4">
          <svg width="80" height="80" viewBox="0 0 80 80" className="text-pink-700">
            <circle cx="20" cy="60" r="2" fill="currentColor" />
            <circle cx="60" cy="20" r="2.5" fill="currentColor" />
            <circle cx="40" cy="40" r="1.5" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute top-1/2 left-1/2">
          <svg width="60" height="60" viewBox="0 0 60 60" className="text-yellow-700">
            <circle cx="30" cy="30" r="2" fill="currentColor" />
            <circle cx="10" cy="50" r="1.5" fill="currentColor" />
            <circle cx="50" cy="10" r="1.5" fill="currentColor" />
          </svg>
        </div>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-white mb-4">Your Mood Calendar</h2>
        <p className="text-lg text-white">
          Track your emotional journey through colors and patterns ✨
        </p>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-8 bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
        <button
          onClick={() => navigateMonth('prev')}
          className="px-4 py-2 bg-gradient-to-r from-black to-gray-500 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          ← Previous
        </button>
        
        <h3 className="text-2xl font-bold text-white">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        
        <button
          onClick={() => navigateMonth('next')}
          className="px-4 py-2 bg-gradient-to-r from-gray-500 to-black  text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          Next →
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-transparent rounded-2xl p-6 shadow-lg">
            {/*"bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">}
            {/* Days of week header */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center font-semibold text-white py-2">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-2">
              {days.map((day, index) => {
                if (day === null) {
                  return <div key={index} className="aspect-square" />;
                }
                
                const dateString = formatDate(day);
                const dayMood = moodData[dateString];
                const isToday = dateString === new Date().toISOString().split('T')[0];
                const isSelected = selectedDate === dateString;
                
                return (
                  <button
                    key={day}
                    onClick={() => { setSelectedDate(isSelected ? null : dateString); if (dayMood) triggerRain(moodEmojis[dayMood.mood]); }}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all duration-200 hover:scale-105 ${
                      dayMood 
                        ? `${moodColors[dayMood.mood as keyof typeof moodColors]} text-white shadow-lg` 
                        : 'bg-white/10 hover:bg-gray-200 text-white'
                    } ${isToday ? 'ring-2 ring-orange-400' : ''} ${isSelected ? 'ring-2 ring-purple-400' : ''}`}
                  >
                    <span className="text-xs">{day}</span>
                    {dayMood && (
                      <span className="text-lg">{moodEmojis[dayMood.mood as keyof typeof moodEmojis]}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Mood Legend */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-black mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-orange-500" />
              Mood Legend
            </h4>
            <div className="space-y-2">
              {Object.entries(moodColors).map(([mood, colorClass]) => (
                <div key={mood} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 ${colorClass} rounded`} />
                  <span className="text-sm text-black">{moodEmojis[mood as keyof typeof moodEmojis]} {mood}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Date Info */}
          {selectedDate && moodData[selectedDate] && (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <h4 className="font-semibold text-black mb-4">
                {new Date(selectedDate).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h4>
              <div className="text-center">
                <div className="text-4xl mb-2">
                  {moodEmojis[moodData[selectedDate].mood as keyof typeof moodEmojis]}
                </div>
                <p className="text-lg font-medium text-black">
                  {moodData[selectedDate].mood}
                </p>
                <p className="text-sm text-black mt-2">
                  Logged at {new Date(moodData[selectedDate].timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-black mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
              Your Stats
            </h4>
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-sm text-black">Total Entries</p>
                <p className="text-2xl font-bold text-orange-600">{Object.keys(moodData).length}</p>
              </div>
              {mostCommonMood && (
                <div className="text-center">
                  <p className="text-sm text-black">Most Common Mood</p>
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-2xl">{moodEmojis[mostCommonMood as keyof typeof moodEmojis]}</span>
                    <span className="font-bold text-black">{mostCommonMood}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none fixed inset-0 z-50">
        {rainEmojis.map(({emoji, key}) => (
          <span
            key={key}
            className="emoji-rain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${1.8 + Math.random()}s`,
              fontSize: `${24 + Math.random() * 24}px`,
              position: 'absolute',
              top: '-2em',
              pointerEvents: 'none'
            }}
          >
            {emoji}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MoodHeatmap;
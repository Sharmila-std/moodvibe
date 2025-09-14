import React, { useState, useEffect } from 'react';
import { Brain, TrendingDown, Shield } from 'lucide-react';

const anxietyLevels = [
  { name: 'None', color: 'bg-green-400', emoji: '😌', intensity: 0 },
  { name: 'Low', color: 'bg-yellow-400', emoji: '😐', intensity: 1 },
  { name: 'Medium', color: 'bg-orange-400', emoji: '😟', intensity: 2 },
  { name: 'High', color: 'bg-red-400', emoji: '😰', intensity: 3 },
  { name: 'Severe', color: 'bg-purple-400', emoji: '😱', intensity: 4 }
];

const AnxietyLog: React.FC = () => {
  const [anxietyData, setAnxietyData] = useState<Record<string, any>>({});
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    const savedAnxiety = localStorage.getItem('moodvibe_anxiety');
    if (savedAnxiety) {
      setAnxietyData(JSON.parse(savedAnxiety));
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

  const handleAnxietySelect = (day: number, level: string) => {
    const dateString = formatDate(day);
    const newAnxietyData = { ...anxietyData };
    
    if (newAnxietyData[dateString]?.level === level) {
      delete newAnxietyData[dateString];
    } else {
      newAnxietyData[dateString] = {
        level,
        timestamp: new Date().toISOString(),
        intensity: anxietyLevels.find(l => l.name === level)?.intensity || 0
      };
    }
    
    setAnxietyData(newAnxietyData);
    localStorage.setItem('moodvibe_anxiety', JSON.stringify(newAnxietyData));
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

  const getAnxietyStats = () => {
    const stats: Record<string, number> = {};
    const totalEntries = Object.keys(anxietyData).length;
    let totalIntensity = 0;

    Object.values(anxietyData).forEach((entry: any) => {
      if (entry.level) {
        stats[entry.level] = (stats[entry.level] || 0) + 1;
        totalIntensity += entry.intensity || 0;
      }
    });

    const averageIntensity = totalEntries > 0 ? (totalIntensity / totalEntries).toFixed(1) : 0;
    
    return { stats, totalEntries, averageIntensity };
  };

  const { stats, totalEntries, averageIntensity } = getAnxietyStats();
  const lowAnxietyDays = (stats['None'] || 0) + (stats['Low'] || 0);
  const calmPercentage = totalEntries > 0 ? Math.round((lowAnxietyDays / totalEntries) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Anxiety Tracker</h2>
        <p className="text-lg text-gray-600">
          Monitor your anxiety levels and find patterns 🧠
        </p>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-8 bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
        <button
          onClick={() => navigateMonth('prev')}
          className="px-4 py-2 bg-gradient-to-r from-purple-400 to-indigo-400 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          ← Previous
        </button>
        
        <h3 className="text-2xl font-bold text-gray-800">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        
        <button
          onClick={() => navigateMonth('next')}
          className="px-4 py-2 bg-gradient-to-r from-purple-400 to-indigo-400 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          Next →
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            {/* Anxiety level options */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-4">Select anxiety level:</h4>
              <div className="grid grid-cols-5 gap-2">
                {anxietyLevels.map(level => (
                  <div
                    key={level.name}
                    className={`${level.color} text-white rounded-lg p-3 text-center cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105`}
                  >
                    <div className="text-2xl mb-1">{level.emoji}</div>
                    <div className="text-xs font-medium">{level.name}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-2">
                💡 Click on a day below, then click on an anxiety level to log it
              </p>
            </div>

            {/* Days of week header */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center font-semibold text-gray-600 py-2">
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
                const dayAnxiety = anxietyData[dateString];
                const isToday = dateString === new Date().toISOString().split('T')[0];
                const isSelected = selectedDate === dateString;
                
                const anxietyLevel = dayAnxiety ? anxietyLevels.find(l => l.name === dayAnxiety.level) : null;
                
                return (
                  <div
                    key={day}
                    onClick={() => setSelectedDate(isSelected ? null : dateString)}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all duration-200 hover:scale-105 cursor-pointer ${
                      anxietyLevel 
                        ? `${anxietyLevel.color} text-white shadow-lg` 
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                    } ${isToday ? 'ring-2 ring-purple-400' : ''} ${isSelected ? 'ring-2 ring-blue-400' : ''}`}
                  >
                    <span className="text-xs mb-1">{day}</span>
                    {anxietyLevel && (
                      <span className="text-lg">{anxietyLevel.emoji}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selected date anxiety options */}
            {selectedDate && (
              <div className="mt-6 p-4 bg-purple-50 rounded-xl border border-purple-200">
                <h4 className="font-semibold text-gray-800 mb-3">
                  Anxiety level for {new Date(selectedDate).toLocaleDateString()}:
                </h4>
                <div className="grid grid-cols-5 gap-2">
                  {anxietyLevels.map(level => {
                    const isSelected = anxietyData[selectedDate]?.level === level.name;
                    return (
                      <button
                        key={level.name}
                        onClick={() => handleAnxietySelect(parseInt(selectedDate.split('-')[2]), level.name)}
                        className={`${
                          isSelected ? level.color + ' text-white shadow-lg scale-105' : 'bg-white text-gray-700 hover:bg-gray-50'
                        } rounded-lg p-3 text-center transition-all duration-200 hover:scale-105 border-2 ${
                          isSelected ? 'border-transparent' : 'border-gray-200'
                        }`}
                      >
                        <div className="text-xl mb-1">{level.emoji}</div>
                        <div className="text-xs font-medium">{level.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Anxiety Legend */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
              <Brain className="w-5 h-5 mr-2 text-purple-500" />
              Anxiety Levels
            </h4>
            <div className="space-y-2">
              {anxietyLevels.map(level => (
                <div key={level.name} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 ${level.color} rounded`} />
                  <span className="text-sm text-gray-700">{level.emoji} {level.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Date Info */}
          {selectedDate && anxietyData[selectedDate] && (
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <h4 className="font-semibold text-gray-800 mb-4">
                {new Date(selectedDate).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h4>
              <div className="text-center">
                <div className="text-4xl mb-2">
                  {anxietyLevels.find(l => l.name === anxietyData[selectedDate].level)?.emoji}
                </div>
                <p className="text-lg font-medium text-gray-800">
                  {anxietyData[selectedDate].level} Anxiety
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Logged at {new Date(anxietyData[selectedDate].timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
              <TrendingDown className="w-5 h-5 mr-2 text-green-500" />
              Anxiety Stats
            </h4>
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-sm text-gray-600">Days Tracked</p>
                <p className="text-2xl font-bold text-purple-600">{totalEntries}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Calm Days</p>
                <p className="text-2xl font-bold text-green-600">{lowAnxietyDays}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Calm Rate</p>
                <p className="text-2xl font-bold text-blue-600">{calmPercentage}%</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Avg. Intensity</p>
                <p className="text-2xl font-bold text-orange-600">{averageIntensity}/4</p>
              </div>
            </div>
          </div>

          {/* Coping Tip */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-200">
            <div className="flex items-center mb-3">
              <Shield className="w-5 h-5 mr-2 text-blue-600" />
              <h4 className="font-semibold text-blue-800">Coping Tip</h4>
            </div>
            <p className="text-blue-700 text-sm">
              Try the 4-7-8 breathing technique: Inhale for 4, hold for 7, exhale for 8. 
              This can help reduce anxiety in the moment. 💙
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnxietyLog;
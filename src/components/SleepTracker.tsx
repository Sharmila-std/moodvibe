import React, { useState, useEffect } from 'react';
import { Moon, Clock, TrendingUp } from 'lucide-react';

const sleepColors = {
  0: 'bg-gray-300',
  1: 'bg-red-300',
  2: 'bg-red-400',
  3: 'bg-orange-300',
  4: 'bg-orange-400',
  5: 'bg-yellow-300',
  6: 'bg-yellow-400',
  7: 'bg-green-300',
  8: 'bg-green-400',
  9: 'bg-blue-300',
  10: 'bg-blue-400',
  11: 'bg-purple-300',
  12: 'bg-purple-400'
};

const SleepTracker: React.FC = () => {
  const [sleepData, setSleepData] = useState<Record<string, number>>({});
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [sleepHours, setSleepHours] = useState(8);

  useEffect(() => {
    const savedSleep = localStorage.getItem('moodvibe_sleep');
    if (savedSleep) {
      setSleepData(JSON.parse(savedSleep));
    }
  }, []);

  useEffect(() => {
    if (selectedDate && sleepData[selectedDate]) {
      setSleepHours(sleepData[selectedDate]);
    } else {
      setSleepHours(8);
    }
  }, [selectedDate, sleepData]);

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const formatDate = (day: number) => {
    return `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const handleSleepUpdate = (hours: number) => {
    if (!selectedDate) return;
    
    const newSleepData = { ...sleepData };
    if (hours === 0) {
      delete newSleepData[selectedDate];
    } else {
      newSleepData[selectedDate] = hours;
    }
    
    setSleepData(newSleepData);
    localStorage.setItem('moodvibe_sleep', JSON.stringify(newSleepData));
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

  const getSleepStats = () => {
    const sleepHours = Object.values(sleepData);
    const totalEntries = sleepHours.length;
    
    if (totalEntries === 0) return { totalEntries: 0, averageSleep: 0, optimalDays: 0 };
    
    const averageSleep = (sleepHours.reduce((a, b) => a + b, 0) / totalEntries).toFixed(1);
    const optimalDays = sleepHours.filter(hours => hours >= 7 && hours <= 9).length;
    
    return { totalEntries, averageSleep, optimalDays };
  };

  const { totalEntries, averageSleep, optimalDays } = getSleepStats();
  const optimalPercentage = totalEntries > 0 ? Math.round((optimalDays / totalEntries) * 100) : 0;

  const getSleepQuality = (hours: number) => {
    if (hours < 5) return { quality: 'Poor', emoji: '😴', color: 'text-red-600' };
    if (hours < 6) return { quality: 'Low', emoji: '😪', color: 'text-orange-600' };
    if (hours < 7) return { quality: 'Fair', emoji: '😐', color: 'text-yellow-600' };
    if (hours <= 9) return { quality: 'Good', emoji: '😌', color: 'text-green-600' };
    if (hours <= 10) return { quality: 'Great', emoji: '😊', color: 'text-blue-600' };
    return { quality: 'Too Much', emoji: '😵', color: 'text-purple-600' };
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Sleep Tracker</h2>
        <p className="text-lg text-gray-600">
          Monitor your sleep patterns for better rest 💤
        </p>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-8 bg-gradient-to-r from-blue-100 to-indigo-100 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-blue-200">
        <button
          onClick={() => navigateMonth('prev')}
          className="px-4 py-2 bg-gradient-to-r from-blue-400 to-indigo-400 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          ← Previous
        </button>
        
        <h3 className="text-2xl font-bold text-gray-800">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        
        <button
          onClick={() => navigateMonth('next')}
          className="px-4 py-2 bg-gradient-to-r from-blue-400 to-indigo-400 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          Next →
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            {/* Sleep hours color legend */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-4">Sleep Duration Legend:</h4>
              <div className="grid grid-cols-6 md:grid-cols-13 gap-1 mb-4">
                {Array.from({ length: 13 }, (_, i) => (
                  <div key={i} className="text-center">
                    <div className={`w-8 h-8 ${sleepColors[i as keyof typeof sleepColors]} rounded mb-1 mx-auto`} />
                    <span className="text-xs text-gray-600">{i}h</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600">
                💡 Click on a day to log sleep hours. Optimal sleep: 7-9 hours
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
                const hours = sleepData[dateString] || 0;
                const isToday = dateString === new Date().toISOString().split('T')[0];
                const isSelected = selectedDate === dateString;
                
                return (
                  <div
                    key={day}
                    onClick={() => setSelectedDate(isSelected ? null : dateString)}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all duration-200 hover:scale-105 cursor-pointer ${
                      hours > 0 
                        ? `${sleepColors[Math.min(hours, 12) as keyof typeof sleepColors]} text-white shadow-lg` 
                        : 'bg-gradient-to-br from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-600'
                    } ${isToday ? 'ring-2 ring-blue-400' : ''} ${isSelected ? 'ring-2 ring-purple-400' : ''}`}
                  >
                    <span className="text-xs mb-1">{day}</span>
                    {hours > 0 && (
                      <span className="text-xs font-bold">{hours}h</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Sleep input for selected date */}
            {selectedDate && (
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <h4 className="font-semibold text-gray-800 mb-4">
                  Sleep for {new Date(selectedDate).toLocaleDateString()}:
                </h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hours of Sleep: {sleepHours}h
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="12"
                      step="0.5"
                      value={sleepHours}
                      onChange={(e) => setSleepHours(parseFloat(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>0h</span>
                      <span>6h</span>
                      <span>12h</span>
                    </div>
                  </div>
                  
                  {sleepHours > 0 && (
                    <div className="text-center">
                      <div className="text-3xl mb-2">{getSleepQuality(sleepHours).emoji}</div>
                      <p className={`text-lg font-semibold ${getSleepQuality(sleepHours).color}`}>
                        {getSleepQuality(sleepHours).quality} Sleep
                      </p>
                    </div>
                  )}
                  
                  <button
                    onClick={() => handleSleepUpdate(sleepHours)}
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-2 rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all duration-200"
                  >
                    Save Sleep Hours
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Sleep Quality Guide */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
              <Moon className="w-5 h-5 mr-2 text-blue-500" />
              Sleep Quality
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-red-600">Poor (0-4h)</span>
                <span>😴</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-orange-600">Low (5-6h)</span>
                <span>😪</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-yellow-600">Fair (6-7h)</span>
                <span>😐</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-600">Good (7-9h)</span>
                <span>😌</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-600">Great (9-10h)</span>
                <span>😊</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-purple-600">Too Much (10h+)</span>
                <span>😵</span>
              </div>
            </div>
          </div>

          {/* Selected Date Info */}
          {selectedDate && sleepData[selectedDate] && (
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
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
                  {getSleepQuality(sleepData[selectedDate]).emoji}
                </div>
                <p className="text-lg font-medium text-gray-800">
                  {sleepData[selectedDate]} hours
                </p>
                <p className={`text-sm font-semibold mt-2 ${getSleepQuality(sleepData[selectedDate]).color}`}>
                  {getSleepQuality(sleepData[selectedDate]).quality} Quality
                </p>
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
              Sleep Stats
            </h4>
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-sm text-gray-600">Days Tracked</p>
                <p className="text-2xl font-bold text-blue-600">{totalEntries}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Avg. Sleep</p>
                <p className="text-2xl font-bold text-purple-600">{averageSleep}h</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Optimal Nights</p>
                <p className="text-2xl font-bold text-green-600">{optimalDays}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Optimal Rate</p>
                <p className="text-2xl font-bold text-orange-600">{optimalPercentage}%</p>
              </div>
            </div>
          </div>

          {/* Sleep Tip */}
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border border-indigo-200">
            <div className="flex items-center mb-3">
              <Clock className="w-5 h-5 mr-2 text-indigo-600" />
              <h4 className="font-semibold text-indigo-800">Sleep Tip</h4>
            </div>
            <p className="text-indigo-700 text-sm">
              Try to maintain a consistent sleep schedule. Going to bed and waking up at 
              the same time helps regulate your circadian rhythm! 🌙
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SleepTracker;
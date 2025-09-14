import React, { useState, useEffect } from 'react';
import { Heart, Activity, Thermometer } from 'lucide-react';

const healthOptions = [
  { name: 'Well', color: 'bg-green-400', emoji: '😊' },
  { name: 'Cold/Cough', color: 'bg-blue-400', emoji: '🤧' },
  { name: 'Headache', color: 'bg-red-400', emoji: '🤕' },
  { name: 'Stomach Pain', color: 'bg-yellow-400', emoji: '🤢' },
  { name: 'Hangover', color: 'bg-purple-400', emoji: '😵' },
  { name: 'Body Pain', color: 'bg-orange-400', emoji: '😣' },
  { name: 'Other', color: 'bg-gray-400', emoji: '🩹' }
];

const HealthLog: React.FC = () => {
  const [healthData, setHealthData] = useState<Record<string, any>>({});
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    const savedHealth = localStorage.getItem('moodvibe_health');
    if (savedHealth) {
      setHealthData(JSON.parse(savedHealth));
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

  const handleHealthSelect = (day: number, health: string) => {
    const dateString = formatDate(day);
    const newHealthData = { ...healthData };
    
    if (!newHealthData[dateString]) {
      newHealthData[dateString] = [];
    }
    
    if (newHealthData[dateString].includes(health)) {
      newHealthData[dateString] = newHealthData[dateString].filter((h: string) => h !== health);
    } else {
      newHealthData[dateString].push(health);
    }
    
    if (newHealthData[dateString].length === 0) {
      delete newHealthData[dateString];
    }
    
    setHealthData(newHealthData);
    localStorage.setItem('moodvibe_health', JSON.stringify(newHealthData));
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

  const getHealthStats = () => {
    const stats: Record<string, number> = {};
    Object.values(healthData).forEach((entries: any) => {
      if (Array.isArray(entries)) {
        entries.forEach(health => {
          stats[health] = (stats[health] || 0) + 1;
        });
      }
    });
    return stats;
  };

  const stats = getHealthStats();
  const totalEntries = Object.keys(healthData).length;
  const wellDays = stats['Well'] || 0;
  const healthPercentage = totalEntries > 0 ? Math.round((wellDays / totalEntries) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Health Tracker</h2>
        <p className="text-lg text-gray-600">
          Monitor your physical wellbeing day by day 🏥
        </p>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-8 bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
        <button
          onClick={() => navigateMonth('prev')}
          className="px-4 py-2 bg-gradient-to-r from-pink-400 to-red-400 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          ← Previous
        </button>
        
        <h3 className="text-2xl font-bold text-gray-800">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        
        <button
          onClick={() => navigateMonth('next')}
          className="px-4 py-2 bg-gradient-to-r from-pink-400 to-red-400 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          Next →
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            {/* Health options */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-4">Select health status:</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {healthOptions.map(option => (
                  <div
                    key={option.name}
                    className={`${option.color} text-white rounded-lg p-3 text-center cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105`}
                  >
                    <div className="text-2xl mb-1">{option.emoji}</div>
                    <div className="text-sm font-medium">{option.name}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-2">
                💡 Click on a day below, then click on symptoms to log them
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
                const dayHealth = healthData[dateString] || [];
                const isToday = dateString === new Date().toISOString().split('T')[0];
                const isSelected = selectedDate === dateString;
                
                return (
                  <div
                    key={day}
                    onClick={() => setSelectedDate(isSelected ? null : dateString)}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all duration-200 hover:scale-105 cursor-pointer relative ${
                      dayHealth.length > 0 ? 'bg-gradient-to-br from-pink-200 to-red-200' : 'bg-gray-100 hover:bg-gray-200'
                    } ${isToday ? 'ring-2 ring-pink-400' : ''} ${isSelected ? 'ring-2 ring-purple-400' : ''}`}
                  >
                    <span className="text-xs mb-1">{day}</span>
                    {dayHealth.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {dayHealth.slice(0, 2).map((health: string, i: number) => {
                          const option = healthOptions.find(opt => opt.name === health);
                          return (
                            <span key={i} className="text-xs">
                              {option?.emoji}
                            </span>
                          );
                        })}
                        {dayHealth.length > 2 && <span className="text-xs">+{dayHealth.length - 2}</span>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selected date health options */}
            {selectedDate && (
              <div className="mt-6 p-4 bg-pink-50 rounded-xl border border-pink-200">
                <h4 className="font-semibold text-gray-800 mb-3">
                  Health for {new Date(selectedDate).toLocaleDateString()}:
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {healthOptions.map(option => {
                    const isSelected = healthData[selectedDate]?.includes(option.name);
                    return (
                      <button
                        key={option.name}
                        onClick={() => handleHealthSelect(parseInt(selectedDate.split('-')[2]), option.name)}
                        className={`${
                          isSelected ? option.color + ' text-white shadow-lg' : 'bg-white text-gray-700 hover:bg-gray-50'
                        } rounded-lg p-2 text-center transition-all duration-200 hover:scale-105 border-2 ${
                          isSelected ? 'border-transparent' : 'border-gray-200'
                        }`}
                      >
                        <div className="text-lg mb-1">{option.emoji}</div>
                        <div className="text-xs font-medium">{option.name}</div>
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
          {/* Health Legend */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
              <Heart className="w-5 h-5 mr-2 text-pink-500" />
              Health Legend
            </h4>
            <div className="space-y-2">
              {healthOptions.map(option => (
                <div key={option.name} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 ${option.color} rounded`} />
                  <span className="text-sm text-gray-700">{option.emoji} {option.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Date Info */}
          {selectedDate && healthData[selectedDate] && (
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <h4 className="font-semibold text-gray-800 mb-4">
                {new Date(selectedDate).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h4>
              <div className="space-y-2">
                {healthData[selectedDate].map((health: string, index: number) => {
                  const option = healthOptions.find(opt => opt.name === health);
                  return (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="text-lg">{option?.emoji}</span>
                      <span className="text-sm text-gray-700">{health}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-green-500" />
              Health Stats
            </h4>
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-sm text-gray-600">Days Logged</p>
                <p className="text-2xl font-bold text-pink-600">{totalEntries}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Healthy Days</p>
                <p className="text-2xl font-bold text-green-600">{wellDays}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Health Rate</p>
                <p className="text-2xl font-bold text-blue-600">{healthPercentage}%</p>
              </div>
            </div>
          </div>

          {/* Health Tip */}
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 border border-green-200">
            <div className="flex items-center mb-3">
              <Thermometer className="w-5 h-5 mr-2 text-green-600" />
              <h4 className="font-semibold text-green-800">Health Tip</h4>
            </div>
            <p className="text-green-700 text-sm">
              Regular tracking helps identify patterns in your health. 
              Remember to stay hydrated, get enough sleep, and listen to your body! 💚
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthLog;
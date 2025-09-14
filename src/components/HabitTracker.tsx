import React, { useState, useEffect } from 'react';
import { CheckCircle, Target, Award, Calendar } from 'lucide-react';

const habits = [
  { id: 'moisturizer', name: 'Used moisturizer', emoji: '🧴', color: 'from-blue-400 to-cyan-400' },
  { id: 'exercise', name: 'Did yoga or exercise', emoji: '🧘‍♀️', color: 'from-green-400 to-emerald-400' },
  { id: 'meditate', name: 'Meditated', emoji: '🧘‍♂️', color: 'from-purple-400 to-violet-400' },
  { id: 'walk', name: 'Went for a walk', emoji: '🚶‍♀️', color: 'from-orange-400 to-amber-400' },
  { id: 'family', name: 'Had family time', emoji: '👨‍👩‍👧‍👦', color: 'from-pink-400 to-rose-400' },
  { id: 'healthy_food', name: 'Ate healthy (vegetable + protein)', emoji: '🥗', color: 'from-lime-400 to-green-400' }
];

const HabitTracker: React.FC = () => {
  const [habitData, setHabitData] = useState<Record<string, string[]>>({});
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    const savedHabits = localStorage.getItem('moodvibe_habits');
    if (savedHabits) {
      setHabitData(JSON.parse(savedHabits));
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

  const handleHabitToggle = (date: string, habitId: string) => {
    const newHabitData = { ...habitData };
    
    if (!newHabitData[date]) {
      newHabitData[date] = [];
    }
    
    if (newHabitData[date].includes(habitId)) {
      newHabitData[date] = newHabitData[date].filter(id => id !== habitId);
    } else {
      newHabitData[date].push(habitId);
    }
    
    if (newHabitData[date].length === 0) {
      delete newHabitData[date];
    }
    
    setHabitData(newHabitData);
    localStorage.setItem('moodvibe_habits', JSON.stringify(newHabitData));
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

  const getHabitStats = () => {
    const stats: Record<string, number> = {};
    const totalDays = Object.keys(habitData).length;
    let perfectDays = 0;

    Object.entries(habitData).forEach(([_, habitIds]) => {
      if (habitIds.length === habits.length) {
        perfectDays++;
      }
      habitIds.forEach(habitId => {
        stats[habitId] = (stats[habitId] || 0) + 1;
      });
    });

    return { stats, totalDays, perfectDays };
  };

  const { stats, totalDays, perfectDays } = getHabitStats();
  const consistencyRate = totalDays > 0 ? Math.round((perfectDays / totalDays) * 100) : 0;

  const getCurrentStreak = () => {
    const today = new Date();
    let streak = 0;
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateString = date.toISOString().split('T')[0];
      
      if (habitData[dateString] && habitData[dateString].length > 0) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    
    return streak;
  };

  const currentStreak = getCurrentStreak();

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Habit Tracker</h2>
        <p className="text-lg text-gray-600">
          Build positive habits one day at a time ✅
        </p>
      </div>

      {/* Streak Banner */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-2xl p-6 mb-8 text-white text-center shadow-lg">
        <div className="flex items-center justify-center space-x-3 mb-2">
          <span className="text-3xl">🔥</span>
          <h3 className="text-2xl font-bold">{currentStreak} Day Streak!</h3>
          <span className="text-3xl">🔥</span>
        </div>
        <p className="text-white/90">Keep building those healthy habits!</p>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-8 bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
        <button
          onClick={() => navigateMonth('prev')}
          className="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-400 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          ← Previous
        </button>
        
        <h3 className="text-2xl font-bold text-gray-800">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        
        <button
          onClick={() => navigateMonth('next')}
          className="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-400 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          Next →
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            {/* Habit legend */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-4">Daily Habits:</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {habits.map(habit => (
                  <div
                    key={habit.id}
                    className={`bg-gradient-to-r ${habit.color} text-white rounded-lg p-3 text-center shadow-lg`}
                  >
                    <div className="text-2xl mb-1">{habit.emoji}</div>
                    <div className="text-xs font-medium">{habit.name}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-2">
                💡 Click on a day to check/uncheck habits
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
                const dayHabits = habitData[dateString] || [];
                const completionRate = (dayHabits.length / habits.length) * 100;
                const isToday = dateString === new Date().toISOString().split('T')[0];
                const isSelected = selectedDate === dateString;
                
                return (
                  <div
                    key={day}
                    onClick={() => setSelectedDate(isSelected ? null : dateString)}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all duration-200 hover:scale-105 cursor-pointer relative ${
                      completionRate === 100 ? 'bg-gradient-to-br from-green-400 to-emerald-400 text-white shadow-lg' :
                      completionRate >= 50 ? 'bg-gradient-to-br from-yellow-300 to-orange-300 text-white shadow-md' :
                      completionRate > 0 ? 'bg-gradient-to-br from-orange-200 to-red-200 text-gray-700' :
                      'bg-gray-100 hover:bg-gray-200 text-gray-600'
                    } ${isToday ? 'ring-2 ring-green-400' : ''} ${isSelected ? 'ring-2 ring-purple-400' : ''}`}
                  >
                    <span className="text-xs mb-1">{day}</span>
                    <div className="text-xs">
                      {dayHabits.length}/{habits.length}
                    </div>
                    {completionRate === 100 && (
                      <div className="absolute -top-1 -right-1 text-yellow-300">
                        ⭐
                      </div>
                    )}
                    <div className="flex flex-wrap justify-center gap-0.5 mt-1">
                      {dayHabits.slice(0, 3).map((habitId, i) => {
                        const habit = habits.find(h => h.id === habitId);
                        return (
                          <span key={i} className="text-xs">
                            {habit?.emoji}
                          </span>
                        );
                      })}
                      {dayHabits.length > 3 && <span className="text-xs">+{dayHabits.length - 3}</span>}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Habit checklist for selected date */}
            {selectedDate && (
              <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                <h4 className="font-semibold text-gray-800 mb-4">
                  Habits for {new Date(selectedDate).toLocaleDateString()}:
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {habits.map(habit => {
                    const isCompleted = habitData[selectedDate]?.includes(habit.id);
                    return (
                      <button
                        key={habit.id}
                        onClick={() => handleHabitToggle(selectedDate, habit.id)}
                        className={`${
                          isCompleted 
                            ? `bg-gradient-to-r ${habit.color} text-white shadow-lg scale-105` 
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        } rounded-lg p-3 text-left transition-all duration-200 hover:scale-105 border-2 ${
                          isCompleted ? 'border-transparent' : 'border-gray-200'
                        } flex items-center space-x-3`}
                      >
                        <div className="text-2xl">{habit.emoji}</div>
                        <div>
                          <div className="font-medium">{habit.name}</div>
                          {isCompleted && (
                            <div className="flex items-center space-x-1 text-sm">
                              <CheckCircle className="w-4 h-4" />
                              <span>Completed!</span>
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
                
                {selectedDate && habitData[selectedDate]?.length === habits.length && (
                  <div className="mt-4 text-center">
                    <div className="text-4xl mb-2">🎉</div>
                    <p className="text-green-700 font-semibold">Perfect Day! All habits completed!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Selected Date Info */}
          {selectedDate && habitData[selectedDate] && (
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
                <div className="text-center mb-4">
                  <p className="text-sm text-gray-600">Completion Rate</p>
                  <p className="text-3xl font-bold text-green-600">
                    {Math.round((habitData[selectedDate].length / habits.length) * 100)}%
                  </p>
                </div>
                <div className="space-y-2">
                  {habitData[selectedDate].map((habitId: string) => {
                    const habit = habits.find(h => h.id === habitId);
                    return (
                      <div key={habitId} className="flex items-center space-x-2">
                        <span className="text-lg">{habit?.emoji}</span>
                        <span className="text-sm text-gray-700">{habit?.name}</span>
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Statistics */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
              <Target className="w-5 h-5 mr-2 text-green-500" />
              Habit Stats
            </h4>
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">Current Streak</p>
                <p className="text-2xl font-bold text-orange-600">{currentStreak} days</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Perfect Days</p>
                <p className="text-2xl font-bold text-green-600">{perfectDays}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Consistency Rate</p>
                <p className="text-2xl font-bold text-blue-600">{consistencyRate}%</p>
              </div>
            </div>
          </div>

          {/* Individual Habit Stats */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2 text-yellow-500" />
              Habit Progress
            </h4>
            <div className="space-y-3">
              {habits.map(habit => {
                const count = stats[habit.id] || 0;
                const percentage = totalDays > 0 ? Math.round((count / totalDays) * 100) : 0;
                return (
                  <div key={habit.id}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{habit.emoji}</span>
                        <span className="text-sm font-medium text-gray-700">{habit.name}</span>
                      </div>
                      <span className="text-sm text-gray-600">{percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`bg-gradient-to-r ${habit.color} h-2 rounded-full transition-all duration-300`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Motivation */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
            <div className="flex items-center mb-3">
              <Calendar className="w-5 h-5 mr-2 text-purple-600" />
              <h4 className="font-semibold text-purple-800">Motivation</h4>
            </div>
            <p className="text-purple-700 text-sm">
              "We are what we repeatedly do. Excellence, then, is not an act, but a habit." - Aristotle
            </p>
            <p className="text-purple-600 text-sm mt-2">
              Keep going! Every small step counts towards a healthier you! 💪
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HabitTracker;
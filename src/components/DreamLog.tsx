import React, { useState, useEffect } from 'react';
import { Moon, Stars, Cloud } from 'lucide-react';

const dreamTypes = [
  { name: 'Happy', color: 'bg-yellow-400', emoji: '😊', description: 'Joyful and positive dreams' },
  { name: 'Weird', color: 'bg-purple-400', emoji: '🤪', description: 'Strange and surreal dreams' },
  { name: 'Scary', color: 'bg-red-400', emoji: '😱', description: 'Nightmares and frightening dreams' },
  { name: 'Sad', color: 'bg-blue-400', emoji: '😢', description: 'Melancholic and sorrowful dreams' },
  { name: 'Boring', color: 'bg-gray-400', emoji: '😴', description: 'Mundane and ordinary dreams' },
  { name: "Don't Remember", color: 'bg-green-400', emoji: '🤔', description: 'No dream recall' }
];

const DreamLog: React.FC = () => {
  const [dreamData, setDreamData] = useState<Record<string, any>>({});
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [dreamNote, setDreamNote] = useState('');

  useEffect(() => {
    const savedDreams = localStorage.getItem('moodvibe_dreams');
    if (savedDreams) {
      setDreamData(JSON.parse(savedDreams));
    }
  }, []);

  useEffect(() => {
    if (selectedDate && dreamData[selectedDate]?.note) {
      setDreamNote(dreamData[selectedDate].note);
    } else {
      setDreamNote('');
    }
  }, [selectedDate, dreamData]);

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const formatDate = (day: number) => {
    return `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const handleDreamSelect = (day: number, dreamType: string) => {
    const dateString = formatDate(day);
    const newDreamData = { ...dreamData };
    
    if (newDreamData[dateString]?.type === dreamType) {
      delete newDreamData[dateString];
    } else {
      newDreamData[dateString] = {
        type: dreamType,
        timestamp: new Date().toISOString(),
        note: newDreamData[dateString]?.note || ''
      };
    }
    
    setDreamData(newDreamData);
    localStorage.setItem('moodvibe_dreams', JSON.stringify(newDreamData));
  };

  const handleNoteUpdate = (note: string) => {
    if (!selectedDate) return;
    
    const newDreamData = { ...dreamData };
    if (newDreamData[selectedDate]) {
      newDreamData[selectedDate].note = note;
      setDreamData(newDreamData);
      localStorage.setItem('moodvibe_dreams', JSON.stringify(newDreamData));
    }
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

  const getDreamStats = () => {
    const stats: Record<string, number> = {};
    const totalEntries = Object.keys(dreamData).length;

    Object.values(dreamData).forEach((entry: any) => {
      if (entry.type) {
        stats[entry.type] = (stats[entry.type] || 0) + 1;
      }
    });
    
    return { stats, totalEntries };
  };

  const { stats, totalEntries } = getDreamStats();
  const mostCommonDream = Object.keys(stats).reduce((a, b) => stats[a] > stats[b] ? a : b, '');
  const recallRate = totalEntries > 0 ? Math.round(((totalEntries - (stats["Don't Remember"] || 0)) / totalEntries) * 100) : 0;

  
  return (
    <div className="max-w-6xl mx-auto dream-log-bg relative">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-white mb-4">Dream Journal</h2>
        <p className="text-lg text-white">
          Capture the mysteries of your subconscious mind 🌙
        </p>
      </div>

      {/* Month Navigation */}
      {/*<div className="flex items-center justify-between mb-8 bg-gradient-to-r from-indigo-100 to-purple-100 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-indigo-200">*/}
      <div className="flex items-center justify-between mb-8 bg-white/10 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/10">

        <button
          onClick={() => navigateMonth('prev')}
          className="px-4 py-2 bg-gradient-to-r from-black to-gray-500 text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          ← Previous
        </button>
        
        <h3 className="text-2xl font-bold text-black">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        
        <button
          onClick={() => navigateMonth('next')}
          className="px-4 py-2 bg-gradient-to-r from-gray-500 to-black text-white rounded-lg hover:shadow-lg transition-all duration-200"
        >
          Next →
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/10">
            {/* Dream type options */}
            <div className="mb-6">
              <h4 className="font-semibold text-white mb-4">Select dream type:</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {dreamTypes.map(dream => (
                  <div
                    key={dream.name}
                    className={`${dream.color} text-white rounded-lg p-3 text-center cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 group`}
                  >
                    <div className="text-2xl mb-1 group-hover:scale-110 transition-transform duration-200">{dream.emoji}</div>
                    <div className="text-sm font-medium mb-1">{dream.name}</div>
                    <div className="text-xs opacity-90">{dream.description}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-white mt-2">
                💡 Click on a day below, then select a dream type and add notes
              </p>
            </div>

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
                const dayDream = dreamData[dateString];
                const isToday = dateString === new Date().toISOString().split('T')[0];
                const isSelected = selectedDate === dateString;
                
                const dreamType = dayDream ? dreamTypes.find(d => d.name === dayDream.type) : null;
                
                return (
                  <div
                    key={day}
                    onClick={() => setSelectedDate(isSelected ? null : dateString)}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-medium transition-all duration-200 hover:scale-105 cursor-pointer ${
                      dreamType 
                        ? `${dreamType.color} text-white shadow-lg` 
                        
                        : 'bg-white/10 hover:bg-white/20 text-white'
                        

                    } ${isToday ? 'ring-2 ring-indigo-400' : ''} ${isSelected ? 'ring-2 ring-purple-400' : ''}`}
                  >
                    <span className="text-xs mb-1">{day}</span>
                    {dreamType && (
                      <>
                        <span className="text-lg">{dreamType.emoji}</span>
                        {dayDream?.note && <span className="text-xs">📝</span>}
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Selected date dream options */}
            {selectedDate && (
              <div className="mt-6 p-4 bg-white/10 rounded-xl border border-white/10 backdrop-blur-sm">
                <h4 className="font-semibold text-white mb-3">
                  Dreams for {new Date(selectedDate).toLocaleDateString()}:
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
                  {dreamTypes.map(dream => {
                    const isSelected = dreamData[selectedDate]?.type === dream.name;
                    return (
                      <button
                        key={dream.name}
                        onClick={() => handleDreamSelect(parseInt(selectedDate.split('-')[2]), dream.name)}
                        className={`${
                          isSelected ? dream.color + ' text-black shadow-lg scale-105' : 'bg-white-10 text-white hover:bg-gray-50'
                        } rounded-lg p-3 text-center transition-all duration-200 hover:scale-105 border-2 ${
                          isSelected ? 'border-transparent' : 'border-gray-200'
                        }`}
                      >
                        <div className="text-xl mb-1">{dream.emoji}</div>
                        <div className="text-xs font-medium">{dream.name}</div>
                      </button>
                    );
                  })}
                </div>
                
                {/* Dream note */}
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Dream Details (Optional):
                  </label>
                  <textarea
                    value={dreamNote}
                    onChange={(e) => setDreamNote(e.target.value)}
                    onBlur={() => handleNoteUpdate(dreamNote)}
                    placeholder="Describe your dream, symbols, feelings, or anything memorable..."
                    
                    className="w-full p-3 border border-white/10 bg-white/10 rounded-lg focus:ring-2 focus:ring-white/20 focus:border-transparent resize-none text-white placeholder-white/50"
                    rows={3}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Dream Legend */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <Moon className="w-5 h-5 mr-2 text-indigo-500" />
              Dream Types
            </h4>
            <div className="space-y-2">
              {dreamTypes.map(dream => (
                <div key={dream.name} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 ${dream.color} rounded`} />
                  <span className="text-sm text-white">{dream.emoji} {dream.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Date Info */}
          {selectedDate && dreamData[selectedDate] && (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
              <h4 className="font-semibold text-white mb-4">
                {new Date(selectedDate).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h4>
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">
                  {dreamTypes.find(d => d.name === dreamData[selectedDate].type)?.emoji}
                </div>
                <p className="text-lg font-medium text-white">
                  {dreamData[selectedDate].type} Dream
                </p>
                <p className="text-sm text-white mt-2">
                  Logged at {new Date(dreamData[selectedDate].timestamp).toLocaleTimeString()}
                </p>
              </div>
              {dreamData[selectedDate].note && (
                <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-200">
                  <p className="text-sm text-white italic">"{dreamData[selectedDate].note}"</p>
                </div>
              )}
            </div>
          )}

          {/* Statistics */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <h4 className="font-semibold text-white mb-4 flex items-center">
              <Stars className="w-5 h-5 mr-2 text-yellow-500" />
              Dream Stats
            </h4>
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-sm text-white">Dreams Logged</p>
                <p className="text-2xl font-bold text-indigo-600">{totalEntries}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-white">Recall Rate</p>
                <p className="text-2xl font-bold text-purple-600">{recallRate}%</p>
              </div>
              {mostCommonDream && (
                <div className="text-center">
                  <p className="text-sm text-white">Most Common</p>
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-2xl">{dreamTypes.find(d => d.name === mostCommonDream)?.emoji}</span>
                    <span className="font-bold text-white">{mostCommonDream}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Dream Tip */}
          <div className="bg-gradient-to-br from-white-10 to-white-10 rounded-2xl p-6 border border-purple-200">
            <div className="flex items-center mb-3">
              <Cloud className="w-5 h-5 mr-2 text-purple-400" />
              <h4 className="font-semibold text-purple-400">Dream Tip</h4>
            </div>
            <p className="text-purple-700 text-sm">
              Keep a dream journal by your bed! Recording dreams immediately upon waking 
              improves dream recall and helps identify patterns. 🌟
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DreamLog;
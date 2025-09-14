import React, { useState, useEffect } from 'react';
import { Calendar, Heart, Brain, Moon, Smile, Activity, PenTool, Book, Target, Home } from 'lucide-react';
import LandingPage from './components/LandingPage';
import MoodSelection from './components/MoodSelection';
import MoodHeatmap from './components/MoodHeatmap';
import HealthLog from './components/HealthLog';
import AnxietyLog from './components/AnxietyLog';
import DreamLog from './components/DreamLog';
import SleepTracker from './components/SleepTracker';
import HabitTracker from './components/HabitTracker';
import JournalEntry from './components/JournalEntry';
import DoodlePad from './components/DoodlePad';
import HappinessChallenge from './components/HappinessChallenge';
import Particles from './components/Particles';

type Section = 'landing' | 'mood' | 'mood-heatmap' | 'health' | 'anxiety' | 'dreams' | 'sleep' | 'habits' | 'journal' | 'doodle' | 'challenge';

function App() {
  const [currentSection, setCurrentSection] = useState<Section>('landing');
  const [streakCount, setStreakCount] = useState(0);
  const [lastVisit, setLastVisit] = useState<string | null>(null);

  useEffect(() => {
    const savedStreak = localStorage.getItem('moodvibe_streak');
    const savedLastVisit = localStorage.getItem('moodvibe_last_visit');
    const today = new Date().toDateString();

    if (savedStreak) setStreakCount(parseInt(savedStreak));
    if (savedLastVisit) setLastVisit(savedLastVisit);

    // Update streak logic
    if (savedLastVisit) {
      const lastVisitDate = new Date(savedLastVisit);
      const todayDate = new Date(today);
      const diffTime = Math.abs(todayDate.getTime() - lastVisitDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        // Consecutive day - increment streak
        const newStreak = (parseInt(savedStreak || '0')) + 1;
        setStreakCount(newStreak);
        localStorage.setItem('moodvibe_streak', newStreak.toString());
      } else if (diffDays > 1) {
        // Missed days - reset streak
        setStreakCount(1);
        localStorage.setItem('moodvibe_streak', '1');
      }
    } else {
      // First visit
      setStreakCount(1);
      localStorage.setItem('moodvibe_streak', '1');
    }

    localStorage.setItem('moodvibe_last_visit', today);
  }, []);

  const navigationItems = [
    { id: 'landing', icon: Home, label: 'Home' },
    { id: 'mood', icon: Smile, label: 'Mood' },
    { id: 'mood-heatmap', icon: Calendar, label: 'Mood Map' },
    { id: 'health', icon: Heart, label: 'Health' },
    { id: 'anxiety', icon: Brain, label: 'Anxiety' },
    { id: 'dreams', icon: Moon, label: 'Dreams' },
    { id: 'sleep', icon: Activity, label: 'Sleep' },
    { id: 'habits', icon: Target, label: 'Habits' },
    { id: 'journal', icon: Book, label: 'Journal' },
    { id: 'doodle', icon: PenTool, label: 'Doodle' },
    { id: 'challenge', icon: Activity, label: 'Challenge' }
  ];

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentSection} streakCount={streakCount} />;
      case 'mood':
        return <MoodSelection onNavigate={setCurrentSection} />;
      case 'mood-heatmap':
        return <MoodHeatmap />;
      case 'health':
        return <HealthLog />;
      case 'anxiety':
        return <AnxietyLog />;
      case 'dreams':
        return <DreamLog />;
      case 'sleep':
        return <SleepTracker />;
      case 'habits':
        return <HabitTracker />;
      case 'journal':
        return <JournalEntry />;
      case 'doodle':
        return <DoodlePad />;
      case 'challenge':
        return <HappinessChallenge />;
      default:
        return <LandingPage onNavigate={setCurrentSection} streakCount={streakCount} />;
    }
  };

  if (currentSection === 'landing') {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <Particles />
        {renderCurrentSection()}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 relative">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-orange-200/50 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">M</span>
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                MoodVibe Journal
              </h1>
            </div>
            
            <div className="flex items-center space-x-1 bg-orange-100/80 px-3 py-1 rounded-full">
              <span className="text-orange-600 text-sm font-semibold">🔥 {streakCount} day streak!</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderCurrentSection()}
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-orange-200/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around py-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentSection(item.id as Section)}
                  className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                    currentSection === item.id
                      ? 'bg-gradient-to-r from-orange-400 to-pink-400 text-white shadow-lg transform scale-105'
                      : 'text-gray-600 hover:text-orange-500 hover:bg-orange-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs mt-1 font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}

export default App;
import React, { useState, useEffect } from 'react';
import { Music, Film, Sparkles } from 'lucide-react';



interface MoodSelectionProps {
  onNavigate: (section: string) => void;
}

const moods = [
  { emoji: '😄', name: 'Joyful', color: 'from-yellow-400 to-orange-400', bg: 'bg-gradient-to-br from-yellow-50 to-orange-50' },
  { emoji: '😌', name: 'Peaceful', color: 'from-green-400 to-blue-400', bg: 'bg-gradient-to-br from-green-50 to-blue-50' },
  { emoji: '😔', name: 'Sad', color: 'from-blue-400 to-indigo-400', bg: 'bg-gradient-to-br from-blue-50 to-indigo-50' },
  { emoji: '😠', name: 'Angry', color: 'from-red-400 to-pink-400', bg: 'bg-gradient-to-br from-red-50 to-pink-50' },
  { emoji: '😰', name: 'Anxious', color: 'from-purple-400 to-indigo-400', bg: 'bg-gradient-to-br from-purple-50 to-indigo-50' },
  { emoji: '😴', name: 'Tired', color: 'from-gray-400 to-blue-400', bg: 'bg-gradient-to-br from-gray-50 to-blue-50' },
  { emoji: '😎', name: 'Confident', color: 'from-orange-400 to-red-400', bg: 'bg-gradient-to-br from-orange-50 to-red-50' },
  { emoji: '🤗', name: 'Grateful', color: 'from-pink-400 to-purple-400', bg: 'bg-gradient-to-br from-pink-50 to-purple-50' }
];

const quotes = {
  'Joyful': "Your joy is contagious! Spread it everywhere you go today ✨",
  'Peaceful': "In the midst of chaos, find peace within yourself 🧘‍♀️",
  'Sad': "It's okay to feel sad. Tomorrow is a new day filled with possibilities 🌅",
  'Angry': "Channel that energy into something productive. You've got this! 💪",
  'Anxious': "Take a deep breath. You are stronger than your worries 🌸",
  'Tired': "Rest is not a luxury, it's a necessity. Be kind to yourself 💤",
  'Confident': "You are capable of incredible things. Show the world! 🌟",
  'Grateful': "Gratitude turns what we have into enough ❤️"
};

const musicRecommendations = {
  'Joyful': "Happy - Pharrell Williams",
  'Peaceful': "Weightless - Marconi Union",
  'Sad': "Mad World - Gary Jules",
  'Angry': "Stronger - Kelly Clarkson",
  'Anxious': "Breathe - Telepopmusik",
  'Tired': "Sleepyhead - Passion Pit",
  'Confident': "Confident - Demi Lovato",
  'Grateful': "Thank U, Next - Ariana Grande"
};

const movieRecommendations = {
  'Joyful': "The Secret Life of Walter Mitty",
  'Peaceful': "Studio Ghibli Collection",
  'Sad': "Inside Out",
  'Angry': "The Pursuit of Happyness",
  'Anxious': "Peaceful Warrior",
  'Tired': "Julie & Julia",
  'Confident': "The Devil Wears Prada",
  'Grateful': "It's a Wonderful Life"
};

const MoodSelection: React.FC<MoodSelectionProps> = ({ onNavigate }) => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [joke, setJoke] = useState<string>('');

  const handleMoodSelect = async (mood: typeof moods[0]) => {
    setSelectedMood(mood.name);
    
    // Save mood to localStorage
    const today = new Date().toISOString().split('T')[0];
    const moodData = JSON.parse(localStorage.getItem('moodvibe_moods') || '{}');
    moodData[today] = { mood: mood.name, emoji: mood.emoji, timestamp: new Date().toISOString() };
    localStorage.setItem('moodvibe_moods', JSON.stringify(moodData));

    // If sad mood, fetch a joke
    if (mood.name === 'Sad') {
      try {
        const response = await fetch('https://v2.jokeapi.dev/joke/Programming,Miscellaneous?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=single');
        const jokeData = await response.json();
        if (jokeData.joke) {
          setJoke(jokeData.joke);
        }
      } catch (error) {
        setJoke("Why don't scientists trust atoms? Because they make up everything! 😄");
      }
    }

    setShowRecommendations(true);
  };

  if (selectedMood && showRecommendations) {
    const mood = moods.find(m => m.name === selectedMood);
    
    return (
      <div className={`min-h-screen ${mood?.bg} p-6 transition-all duration-1000`}>
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setShowRecommendations(false)}
            className="mb-6 text-gray-600 hover:text-gray-800 transition-colors"
          >
            ← Back to mood selection
          </button>

          <div className="text-center mb-8 joke-log-bg">
            <div className="text-8xl mb-4 animate-pulse">{mood?.emoji}</div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Feeling {selectedMood}
            </h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg">
              <p className="text-lg text-gray-700 italic">
                {quotes[selectedMood as keyof typeof quotes]}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">

            {/* Music Recommendation with Spotify link */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <Music className="w-6 h-6 text-purple-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-800">Music for You</h3>
              </div>
              <a
                href={`https://open.spotify.com/search/${encodeURIComponent(
                  musicRecommendations[selectedMood as keyof typeof musicRecommendations]
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-all duration-200"
              >
                <span>🎵 {musicRecommendations[selectedMood as keyof typeof musicRecommendations]}</span>
                {/* Inline Spotify SVG */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  viewBox="0 0 168 168"
                  fill="currentColor"
                >
                  <path d="M84 0C37.583 0 0 37.583 0 84s37.583 84 84 84 84-37.583 84-84-37.583-84-84-84zm38.1 121.2c-1.2 1.9-3.8 2.5-5.7 1.3-15.6-9.6-35.3-11.8-58.5-6.5-2.2.5-4.5-1-5-3.2-.5-2.2 1-4.5 3.2-5 26-6.3 48.4-4 66.3 7.2 1.9 1.2 2.5 3.8 1.3 5.7zm7.6-18.5c-1.5 2.5-4.7 3.3-7.1 1.8-17.9-11-45.2-14.2-66.5-7.9-2.8.7-5.8-1-6.5-3.8-.7-2.8 1-5.8 3.8-6.5 25.7-6.3 57.3-3 76.2 9 2.4 1.5 3.2 4.7 1.8 7.4zm1.1-19.8c-21.2-12.9-56.4-14.1-74.1-7.9-3.4 1-7-1-8-4.4-1-3.4 1-7 4.4-8 20.9-6.1 60.1-4.7 83.3 9 3 1.8 4 5.9 2.2 8.9-1.8 3-5.9 4-8.9 2.3z"/>
                </svg>
              </a>
            </div>


            {/* Movie Recommendation */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <Film className="w-6 h-6 text-red-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-800">Movie Pick</h3>
              </div>
              <p className="text-gray-700">
                🎬 {movieRecommendations[selectedMood as keyof typeof movieRecommendations]}
              </p>
            </div>
          </div>

          {/* Joke for sad mood */}
          {selectedMood === 'Sad' && joke && (
            <div className="bg-yellow-100/80 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-yellow-200 shadow-lg">
              <div className="flex items-center mb-4">
                <Sparkles className="w-6 h-6 text-yellow-600 mr-2" />
                <h3 className="text-xl font-semibold text-yellow-800">A Little Smile for You</h3>
              </div>
              <p className="text-yellow-700">{joke}</p>
            </div>
          )}

          {/* Navigation Options */}
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => onNavigate('mood-heatmap')}
              className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              View Mood Calendar 📅
            </button>
            <button
              onClick={() => onNavigate('journal')}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Write in Journal ✍️
            </button>
            <button
              onClick={() => onNavigate('habits')}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Track Habits ✅
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto logo-log-bg">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">How are you feeling today?</h2>
        <p className="text-lg text-white max-w-2xl mx-auto">
          Select the mood that best represents how you're feeling right now. 
          We'll provide personalized recommendations just for you! ✨
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {moods.map((mood, index) => (
          <button
            key={mood.name}
            onClick={() => handleMoodSelect(mood)}
            className="group bg-white/10 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-white/50 hover:border-white/80"
            style={{
              animationDelay: `${index * 0.1}s`
            }}
          >
            <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-200">
              {mood.emoji}
            </div>
            <h3 className="text-xl font-semibold text-white group-hover:text-gray-900">
              {mood.name}
            </h3>
            <div className={`w-full h-1 bg-gradient-to-r ${mood.color} rounded-full mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200`} />
          </button>
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-white italic">
          "The best time to plant a tree was 20 years ago. The second best time is now." 🌱
        </p>
      </div>
    </div>
  );
};

export default MoodSelection;
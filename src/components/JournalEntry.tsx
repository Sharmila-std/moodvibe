import React, { useState, useEffect } from 'react';
import { Book, Calendar, Search, Edit, Trash2, Save } from 'lucide-react';

interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  highlight: string;
  timestamp: string;
}

const JournalEntry: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editHighlight, setEditHighlight] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewEntry, setShowNewEntry] = useState(false);

  useEffect(() => {
    const savedEntries = localStorage.getItem('moodvibe_journal');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  const saveEntries = (newEntries: JournalEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem('moodvibe_journal', JSON.stringify(newEntries));
  };

  const createNewEntry = () => {
    const today = new Date().toISOString().split('T')[0];
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: today,
      title: `Journal Entry - ${new Date().toLocaleDateString()}`,
      content: '',
      highlight: '',
      timestamp: new Date().toISOString()
    };
    
    setSelectedEntry(newEntry);
    setEditTitle(newEntry.title);
    setEditContent(newEntry.content);
    setEditHighlight(newEntry.highlight);
    setIsEditing(true);
    setShowNewEntry(true);
  };

  const saveEntry = () => {
    if (!selectedEntry) return;

    const updatedEntry = {
      ...selectedEntry,
      title: editTitle,
      content: editContent,
      highlight: editHighlight,
      timestamp: new Date().toISOString()
    };

    let newEntries;
    if (showNewEntry) {
      newEntries = [updatedEntry, ...entries];
      setShowNewEntry(false);
    } else {
      newEntries = entries.map(entry => 
        entry.id === selectedEntry.id ? updatedEntry : entry
      );
    }

    saveEntries(newEntries);
    setSelectedEntry(updatedEntry);
    setIsEditing(false);
  };

  const deleteEntry = (entryId: string) => {
    const newEntries = entries.filter(entry => entry.id !== entryId);
    saveEntries(newEntries);
    if (selectedEntry && selectedEntry.id === entryId) {
      setSelectedEntry(null);
    }
  };

  const filteredEntries = entries.filter(entry =>
    entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.highlight.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const inspirationalQuotes = [
    "Your story is important. Write it with intention and love.",
    "Every day is a page in your story. Make it worth reading.",
    "Reflection is the lamp of the heart. If it departs, the heart will have no light.",
    "The pen is mightier than the sword, and your thoughts are mightier than your fears.",
    "Write what should not be forgotten."
  ];

  const randomQuote = inspirationalQuotes[Math.floor(Math.random() * inspirationalQuotes.length)];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">My Journal</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Capture your thoughts, dreams, and daily reflections in your personal journal ✍️
        </p>
      </div>

      {/* Inspirational Quote */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-8 border border-purple-200">
        <p className="text-center text-purple-700 italic font-medium">"{randomQuote}"</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Journal Entries List */}
        <div className="lg:col-span-1">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            {/* Search and New Entry */}
            <div className="space-y-4 mb-6">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search entries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                />
              </div>
              
              <button
                onClick={createNewEntry}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Edit className="w-5 h-5" />
                <span>New Entry</span>
              </button>
            </div>

            {/* Entries List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredEntries.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Book className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No journal entries yet.</p>
                  <p className="text-sm">Start writing your story!</p>
                </div>
              ) : (
                filteredEntries.map(entry => (
                  <div
                    key={entry.id}
                    onClick={() => {
                      setSelectedEntry(entry);
                      setEditTitle(entry.title);
                      setEditContent(entry.content);
                      setEditHighlight(entry.highlight);
                      setIsEditing(false);
                      setShowNewEntry(false);
                    }}
                    className={`cursor-pointer p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md ${
                      selectedEntry?.id === entry.id
                        ? 'border-purple-300 bg-purple-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800 text-sm truncate">
                        {entry.title}
                      </h4>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteEntry(entry.id);
                        }}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">
                      {formatDate(entry.date)}
                    </p>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {entry.highlight || entry.content.substring(0, 100) + '...'}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Journal Editor/Viewer */}
        <div className="lg:col-span-2">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 min-h-[600px] relative overflow-hidden">
            {/* Decorative Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-4 left-4">
                <svg width="100" height="100" viewBox="0 0 100 100" className="text-purple-400">
                  <path d="M10 50 Q 30 10, 50 50 T 90 50" stroke="currentColor" strokeWidth="2" fill="none" />
                  <circle cx="20" cy="20" r="3" fill="currentColor" />
                  <circle cx="80" cy="80" r="2" fill="currentColor" />
                </svg>
              </div>
              <div className="absolute bottom-4 right-4">
                <svg width="80" height="80" viewBox="0 0 80 80" className="text-pink-400">
                  <path d="M20 40 Q 40 20, 60 40 Q 40 60, 20 40 Z" fill="currentColor" />
                </svg>
              </div>
            </div>

            {selectedEntry ? (
              <div className="relative z-10 p-8 h-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-purple-500" />
                    <span className="text-sm text-gray-600">
                      {formatDate(selectedEntry.date)}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center space-x-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                  >
                    {isEditing ? <Save className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
                    <span>{isEditing ? 'Save' : 'Edit'}</span>
                  </button>
                </div>

                {isEditing ? (
                  <div className="space-y-6">
                    {/* Title Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Title
                      </label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent text-lg font-semibold"
                        placeholder="Enter a title for your entry..."
                      />
                    </div>

                    {/* Highlight Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Highlight of the Day
                      </label>
                      <input
                        type="text"
                        value={editHighlight}
                        onChange={(e) => setEditHighlight(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                        placeholder="What made your day special?"
                      />
                    </div>

                    {/* Content Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Journal Entry
                      </label>
                      <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none font-serif text-gray-700 leading-relaxed"
                        rows={12}
                        placeholder="Dear Journal,&#10;&#10;Today was..."
                        style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
                      />
                    </div>

                    <button
                      onClick={saveEntry}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center space-x-2"
                    >
                      <Save className="w-5 h-5" />
                      <span>Save Entry</span>
                    </button>
                  </div>
                ) : (
                  <div className="journal-content">
                    {/* Title */}
                    <h1 className="text-3xl font-bold text-gray-800 mb-6 font-serif">
                      {selectedEntry.title}
                    </h1>

                    {/* Highlight */}
                    {selectedEntry.highlight && (
                      <div className="bg-gradient-to-r from-yellow-100 to-orange-100 border-l-4 border-yellow-400 p-4 rounded-lg mb-6">
                        <h3 className="font-semibold text-gray-800 mb-2">✨ Highlight of the Day</h3>
                        <p className="text-gray-700 italic">"{selectedEntry.highlight}"</p>
                      </div>
                    )}

                    {/* Content */}
                    <div className="prose prose-lg max-w-none">
                      <div 
                        className="text-gray-700 leading-relaxed whitespace-pre-wrap font-serif text-lg"
                        style={{ fontFamily: '"Crimson Text", Georgia, serif', lineHeight: '1.8' }}
                      >
                        {selectedEntry.content || 'No content yet. Click Edit to start writing...'}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-gray-200">
                      <p className="text-sm text-gray-500 italic">
                        Written on {formatDate(selectedEntry.date)} at{' '}
                        {new Date(selectedEntry.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative z-10 h-full flex items-center justify-center">
                <div className="text-center max-w-md">
                  <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Book className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Your Journal Awaits</h3>
                  <p className="text-gray-600 mb-6">
                    Select an entry from the left to read, or create a new entry to capture today's thoughts and memories.
                  </p>
                  <button
                    onClick={createNewEntry}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                  >
                    Start Writing ✨
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalEntry;
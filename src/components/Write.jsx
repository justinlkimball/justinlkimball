import React from 'react';
import { Send } from 'lucide-react';

const Write = ({ letter, onLetterChange, onSubmit }) => {
  const isLetterValid = letter.trim().length >= 100;

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-black mb-2">Write a letter to a friend</h2>
          <p className="text-gray-600">Tell them who you are and what you're looking for. No pressure. Just be honest.</p>
        </div>

        <textarea
          value={letter}
          onChange={(e) => onLetterChange(e.target.value)}
          placeholder="Yeah, I'm a man. I'm you know. Confident but reserved..."
          className="w-full h-96 p-6 text-lg border-2 border-black focus:outline-none focus:border-gray-600 resize-none font-sans"
          autoFocus
        />

        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-500">
            {letter.length} characters {letter.length < 100 && '(write a bit more)'}
          </span>
          <button
            onClick={onSubmit}
            disabled={!isLetterValid}
            className="bg-black text-white px-8 py-3 font-medium hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
          >
            Submit <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Write;

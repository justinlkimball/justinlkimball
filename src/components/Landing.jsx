import React from 'react';

const Landing = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-7xl font-bold text-black mb-6">Honestly</h1>
        <p className="text-2xl text-gray-800 mb-12">
          Dating apps are performative bullshit.<br/>
          Just write a letter.
        </p>
        <button
          onClick={onStart}
          className="bg-black text-white px-12 py-4 text-xl font-medium hover:bg-gray-800 transition-colors"
        >
          Write your letter
        </button>
        <p className="text-sm text-gray-500 mt-8">
          No forms. No prompts. Just you, honestly.
        </p>
      </div>
    </div>
  );
};

export default Landing;

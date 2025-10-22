import React from 'react';
import { Sparkles } from 'lucide-react';

const Processing = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="text-center">
        <Sparkles size={48} className="animate-pulse mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-black mb-4">Reading your letter...</h2>
        <p className="text-gray-600">Understanding who you are, not just what you said.</p>
      </div>
    </div>
  );
};

export default Processing;

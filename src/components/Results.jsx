import React, { useState } from 'react';
import { Heart } from 'lucide-react';

const Results = ({ analysis, onEmailSubmit }) => {
  const [email, setEmail] = useState('');

  const handleEmailSubmit = () => {
    if (!email.includes('@')) {
      alert('Please enter a valid email');
      return;
    }
    onEmailSubmit(email);
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-black mb-8">Here's who you are</h2>

        <div className="bg-gray-50 border-2 border-black p-8 mb-8">
          <h3 className="text-xl font-bold mb-4">Your essence</h3>
          <p className="text-lg text-gray-800 leading-relaxed mb-6">{analysis.essence}</p>

          <h3 className="text-xl font-bold mb-4">What you're actually looking for</h3>
          <p className="text-lg text-gray-800 leading-relaxed">{analysis.lookingFor}</p>
        </div>

        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4">Your match will...</h3>
          <ul className="space-y-3">
            {analysis.compatibilityFactors.map((factor, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <Heart size={20} className="mt-1 flex-shrink-0" />
                <span className="text-lg text-gray-800">{factor}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-black text-white p-8">
          <h3 className="text-2xl font-bold mb-4">Want to see your matches?</h3>
          <p className="mb-6">We're building your matches now. Leave your email and we'll notify you when they're ready.</p>
          <div className="flex gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 text-black"
            />
            <button
              onClick={handleEmailSubmit}
              className="bg-white text-black px-8 py-3 font-medium hover:bg-gray-200 transition-colors"
            >
              Notify me
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;

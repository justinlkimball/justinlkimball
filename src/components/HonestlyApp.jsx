import React, { useState } from 'react';
import { Send, Heart, Sparkles } from 'lucide-react';

export default function HonestlyApp() {
  const [step, setStep] = useState('landing'); // landing, write, processing, results
  const [letter, setLetter] = useState('');
  const [email, setEmail] = useState('');
  const [analysis, setAnalysis] = useState(null);

  const isLetterValid = letter.trim().length >= 100;

  // Mock API functions - YOU REPLACE THESE WITH YOUR BACKEND
  const analyzeLetterWithAI = async (letterText) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));

    return {
      essence: "You think in nuance and hold contradictions comfortably. You're cerebral but grounded, using concrete examples to explain abstract ideas. You value authenticity over performance and seek intellectual partnership with someone who can be both serious and playful.",
      lookingFor: "Someone who understands complexity, doesn't need you simplified, and can toggle between depth and lightness. They're accomplished but self-aware, comfortable in their own skin, and make you feel like you can stop performing.",
      compatibilityFactors: [
        "Thinks in layers and paradox",
        "Emotionally intelligent without being heavy",
        "Reads between the lines naturally",
        "Values ease and naturalness over performance",
        "Has boundaries but holds them lightly"
      ]
    };
  };

  const handleLetterSubmit = async () => {
    if (letter.trim().length < 100) {
      alert('Write a bit more - we need enough to understand you.');
      return;
    }

    setStep('processing');
    const result = await analyzeLetterWithAI(letter);
    setAnalysis(result);
    setStep('results');
  };

  const handleEmailSubmit = async () => {
    if (!email.includes('@')) {
      alert('Please enter a valid email');
      return;
    }

    // YOUR BACKEND: Save email, letter, analysis to database
    // await saveUser(email, letter, analysis);

    alert('Thanks! We\'ll email you when we find your matches.');
  };

  if (step === 'landing') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="max-w-2xl w-full text-center">
          <h1 className="text-7xl font-bold text-black mb-6">Honestly</h1>
          <p className="text-2xl text-gray-800 mb-12">
            Dating apps are performative bullshit.<br/>
            Just write a letter.
          </p>
          <button
            onClick={() => setStep('write')}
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
  }

  if (step === 'write') {
    return (
      <div className="min-h-screen bg-white p-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-black mb-2">Write a letter to a friend</h2>
            <p className="text-gray-600">Tell them who you are and what you're looking for. No pressure. Just be honest.</p>
          </div>

          <textarea
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
            placeholder="Yeah, I'm a man. I'm you know. Confident but reserved..."
            className="w-full h-96 p-6 text-lg border-2 border-black focus:outline-none focus:border-gray-600 resize-none font-sans"
            autoFocus
          />

          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-gray-500">
              {letter.length} characters {letter.length < 100 && '(write a bit more)'}
            </span>
            <button
              onClick={handleLetterSubmit}
              disabled={letter.length < 100}
              className="bg-black text-white px-8 py-3 font-medium hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
            >
              Submit <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center">
          <Sparkles size={48} className="animate-pulse mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-black mb-4">Reading your letter...</h2>
          <p className="text-gray-600">Understanding who you are, not just what you said.</p>
        </div>
      </div>
    );
  }

  if (step === 'results') {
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
  }
}

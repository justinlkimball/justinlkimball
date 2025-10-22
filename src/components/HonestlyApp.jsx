import React, { useState, Suspense, lazy } from 'react';
import Landing from './Landing';

const Write = lazy(() => import('./Write'));
const Processing = lazy(() => import('./Processing'));
const Results = lazy(() => import('./Results'));

export default function HonestlyApp() {
  const [step, setStep] = useState('landing'); // landing, write, processing, results
  const [letter, setLetter] = useState('');
  const [analysis, setAnalysis] = useState(null);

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

  const handleEmailSubmit = async (email) => {
    if (!email.includes('@')) {
      alert('Please enter a valid email');
      return;
    }

    // YOUR BACKEND: Save email, letter, analysis to database
    // await saveUser(email, letter, analysis);

    alert('Thanks! We\'ll email you when we find your matches.');
  };

  if (step === 'landing') {
    return <Landing onStart={() => setStep('write')} />;
  }

  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center p-6"><p>Loading...</p></div>}>
      {step === 'write' && <Write letter={letter} onLetterChange={setLetter} onSubmit={handleLetterSubmit} />}
      {step === 'processing' && <Processing />}
      {step === 'results' && analysis && <Results analysis={analysis} onEmailSubmit={handleEmailSubmit} />}
    </Suspense>
  );
}

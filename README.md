# Honestly

A dating app that cuts through the performative bullshit. Just write a letter.

## About

Honestly is a dating platform that replaces swipes and prompts with honest, unfiltered letters. Users write a letter to a friend describing who they are and what they're looking for. AI analyzes the letter to understand their essence and compatibility factors.

## Features

- **Landing Page**: Clean, minimal introduction to the concept
- **Letter Writing**: Free-form textarea for users to express themselves
- **AI Analysis**: Processes the letter to extract essence, compatibility factors, and what the user is looking for
- **Results Page**: Shows users their analysis and collects email for matches

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` to view the app.

### Build

```bash
npm run build
```

## Tech Stack

- **React**: UI framework
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling
- **Lucide React**: Icons

## Project Structure

```
├── src/
│   ├── components/
│   │   └── HonestlyApp.jsx    # Main app component
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML template
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## TODO: Backend Integration

The app currently uses mock API functions. To integrate with a real backend:

1. **Replace `analyzeLetterWithAI` function** in `src/components/HonestlyApp.jsx`:
   - Connect to your AI service (OpenAI, Anthropic, etc.)
   - Send the letter text for analysis
   - Return structured data with essence, lookingFor, and compatibilityFactors

2. **Replace `handleEmailSubmit` function**:
   - Save user email, letter, and analysis to your database
   - Set up email notification system for matches

3. **Add backend API calls**:
   ```javascript
   // Example API integration
   const analyzeLetterWithAI = async (letterText) => {
     const response = await fetch('/api/analyze', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ letter: letterText })
     });
     return await response.json();
   };
   ```

## Design Philosophy

- **Minimal**: No unnecessary features or complexity
- **Honest**: No gamification or performance metrics
- **Direct**: Simple, clear communication
- **Intentional**: Every element serves the core purpose

## License

MIT

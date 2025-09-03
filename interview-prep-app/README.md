# Interview Preparation App

A comprehensive web application for practicing and improving interview skills with real-time feedback, progress tracking, and analytics.

## Features

### 🎯 Question Bank
- **Real Interview Questions**: Curated collection of real interview questions across multiple categories
- **Category Selection**: Filter questions by Frontend, Backend, Behavioral, and System Design
- **Random Questions**: Get random questions from selected categories
- **Difficulty Levels**: Questions marked as Easy, Medium, or Hard

### 📝 Answer Input
- **Text Input**: Type your answers with a clean, responsive textarea
- **Voice Recording**: Use your microphone for speech-to-text input (browser dependent)
- **Keyboard Shortcuts**: Submit answers with Ctrl/Cmd + Enter

### 🤖 Smart Feedback System
- **STAR Method Analysis**: Checks for Situation, Task, Action, and Result elements
- **Filler Word Detection**: Identifies and counts filler words (um, like, you know, etc.)
- **Action Verb Highlighting**: Recognizes strong action verbs in your answers
- **Comprehensive Scoring**: Rates answers on clarity, structure, and delivery
- **Personalized Tips**: Provides specific improvement suggestions based on your answer

### 📊 Progress Tracking
- **Local Storage**: All answers and progress saved locally (persists after refresh)
- **Answer History**: View all previous attempts with timestamps and scores
- **Statistics Dashboard**: Visual charts showing performance trends and category breakdowns
- **Performance Metrics**: Track average scores and improvement over time

### 🎨 Clean UI/UX
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Sidebar Navigation**: Easy switching between Practice, History, and Statistics
- **Modern Interface**: Clean, professional design with smooth transitions
- **Visual Feedback**: Color-coded scores and intuitive progress indicators

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   # If you have the project files
   cd interview-prep-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### Practice Mode
1. Select a category or "All" for random questions
2. Read the question carefully
3. Type your answer or use voice recording
4. Submit to receive instant feedback
5. Review the detailed analysis and improvement tips
6. Try another question to continue practicing

### History Mode
- View all your previous answers
- See scores, timestamps, and question details
- Click on any answer to review the full feedback
- Delete individual answers or clear all history

### Statistics Mode
- Track your overall progress with performance metrics
- View charts showing score trends over time
- Analyze performance by category
- See distribution of answers across different topics

## Project Structure

```
interview-prep-app/
├── src/
│   ├── components/          # React components
│   │   ├── Sidebar.tsx     # Navigation sidebar
│   │   ├── QuestionCard.tsx # Question display
│   │   ├── AnswerInput.tsx  # Text/voice input
│   │   ├── FeedbackDisplay.tsx # Feedback visualization
│   │   ├── History.tsx      # Answer history
│   │   └── Statistics.tsx   # Progress charts
│   ├── data/
│   │   └── questions.json   # Interview questions database
│   ├── types/
│   │   └── index.ts        # TypeScript interfaces
│   ├── utils/
│   │   ├── feedback.ts     # Answer analysis logic
│   │   └── storage.ts      # Local storage management
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Technologies Used

### Core Technologies
- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Type-safe JavaScript development
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework

### Additional Libraries
- **React Router DOM**: Client-side routing
- **Lucide React**: Beautiful icon library
- **Recharts**: Composable charting library
- **Tailwind CSS**: Styling and responsive design

### Browser APIs
- **Web Speech API**: For voice recognition (Chrome, Edge, Safari)
- **LocalStorage**: For persistent data storage

## Deployment

### GitHub Pages Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

The application will be deployed to your GitHub Pages at:
`https://yourusername.github.io/interview-prep-app/`

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Upload the dist folder** to your hosting service of choice
   - Netlify
   - Vercel
   - Any static hosting service

## Configuration

### Customizing Questions
Edit `src/data/questions.json` to add, modify, or remove questions:

```json
{
  "questions": [
    {
      "id": 1,
      "category": "Frontend",
      "question": "Your question here",
      "difficulty": "Medium",
      "tags": ["React", "JavaScript"]
    }
  ]
}
```

### Modifying Feedback Analysis
Update `src/utils/feedback.ts` to customize:
- STAR method keywords
- Filler words list
- Action verbs
- Scoring algorithm

### Styling Customization
Modify `tailwind.config.js` and `src/index.css` to change:
- Color scheme
- Component styles
- Responsive breakpoints

## Browser Support

- **Chrome**: Full support (including voice recording)
- **Firefox**: Full support (voice recording may require permissions)
- **Safari**: Full support (voice recording supported)
- **Edge**: Full support (including voice recording)

**Note**: Voice recording requires browser permissions and may not work in all environments.

## Troubleshooting

### Common Issues

**Voice recording not working:**
- Check browser permissions for microphone access
- Ensure you're using a supported browser (Chrome, Edge, Safari)
- Try refreshing the page and granting microphone permissions

**Build errors:**
- Run `npm install` to ensure all dependencies are installed
- Check TypeScript version compatibility
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

**Deployment issues:**
- Ensure `base` path in `vite.config.ts` matches your deployment URL
- Check GitHub Pages settings in your repository
- Verify build completes successfully before deployment

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or feature requests, please create an issue in the repository.

---

**Happy practicing! 🎓**
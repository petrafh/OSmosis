import { useState } from 'react'
import AppHeader from './components/AppHeader'
import LandingPage from './pages/LandingPage'
import QuizPage from './pages/QuizPage'
import ResultsPage from './pages/ResultsPage'
import type { QuizResult } from './types/quiz'
import './App.css'

type View = 'landing' | 'quiz' | 'results'

const App = () => {
  const [view, setView] = useState<View>('landing')
  const [latestResult, setLatestResult] = useState<QuizResult | null>(null)

  const handleStartQuiz = () => {
    setLatestResult(null)
    setView('quiz')
  }

  const handleQuizComplete = (result: QuizResult) => {
    setLatestResult(result)
    setView('results')
  }

  const handleGoHome = () => {
    setView('landing')
  }

  const handleShowResults = () => {
    if (latestResult) {
      setView('results')
    }
  }

  return (
    <div className="app-shell">
      <AppHeader
        onNavigateHome={handleGoHome}
        onStartQuiz={handleStartQuiz}
        onShowResults={latestResult ? handleShowResults : undefined}
      />
      {view === 'landing' && <LandingPage onStartQuiz={handleStartQuiz} />}
      {view === 'quiz' && (
        <QuizPage onComplete={handleQuizComplete} onQuit={handleGoHome} />
      )}
      {view === 'results' && latestResult && (
        <ResultsPage
          result={latestResult}
          onStartNewQuiz={handleStartQuiz}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  )
}

export default App

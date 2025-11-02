import ResultSummary from '../components/ResultSummary'
import type { QuizResult } from '../types/quiz'

type ResultsPageProps = {
  result: QuizResult
  onStartNewQuiz: () => void
  onGoHome: () => void
}

const ResultsPage = ({
  result,
  onStartNewQuiz,
  onGoHome,
}: ResultsPageProps) => {
  return (
    <div className="app">
      <header className="app__header results-header">
        <div>
          <p className="app__eyebrow">OSmosis</p>
          <h1>Results</h1>
          <p className="app__tagline">
            You answered {result.correctCount} out of {result.questions.length} questions correctly (
            {result.scorePercent}%).
          </p>
        </div>

        <div className="results-header__actions">
          <button type="button" onClick={onStartNewQuiz}>
            Start new quiz
          </button>
          <button
            type="button"
            className="button--ghost"
            onClick={onGoHome}
          >
            Back to landing
          </button>
        </div>
      </header>

      <main className="app__main">
        <ResultSummary
          questions={result.questions}
          answerLog={result.answerLog}
          topicPerformance={result.topicPerformance}
          correctCount={result.correctCount}
          scorePercent={result.scorePercent}
        />
      </main>
    </div>
  )
}

export default ResultsPage

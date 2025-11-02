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
    <div className="flex flex-1 flex-col items-center gap-8 px-4 pb-12 pt-8 lg:pt-12">
      <header className="w-full max-w-layout rounded-2xl border border-brand-purple/20 bg-brand-gradient p-6 text-brand-text shadow-brand sm:p-8">
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-purple-light">
            OSmosis
          </p>
          <h1 className="text-2xl font-semibold text-white sm:text-3xl">Results</h1>
          <p className="max-w-2xl text-sm text-brand-text/70 sm:text-base">
            You answered {result.correctCount} out of {result.questions.length} questions correctly ({result.scorePercent}%).
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <button
            type="button"
            onClick={onStartNewQuiz}
            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-brand-purple to-purple-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:shadow-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light"
          >
            Start new quiz
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center justify-center rounded-2xl border border-brand-purple/40 bg-transparent px-5 py-2.5 text-sm font-semibold text-brand-purple-light transition hover:border-brand-purple hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light"
          >
            Back to landing
          </button>
        </div>
      </header>

      <main className="w-full max-w-layout">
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

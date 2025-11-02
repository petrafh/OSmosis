import type { QuizChoice, Question } from '../types/quiz'
import { topicLabels } from '../data'

type QuizCardProps = {
  question: Question
  currentIndex: number
  totalQuestions: number
  selectedChoiceId: string | null
  showSolution: boolean
  onSelectChoice: (choiceId: string) => void
  onCheckAnswer: () => void
  onAdvance: () => void
  onRestart: () => void
  selectedChoice?: QuizChoice
}

const QuizCard = ({
  question,
  currentIndex,
  totalQuestions,
  selectedChoiceId,
  showSolution,
  onSelectChoice,
  onCheckAnswer,
  onAdvance,
  onRestart,
  selectedChoice,
}: QuizCardProps) => {
  return (
    <section
      className="w-full max-w-layout rounded-2xl border border-brand-purple/15 bg-slate-900/85 p-6 text-brand-text shadow-brand sm:p-8"
      aria-live="polite"
    >
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-purple-light">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        <span className="inline-flex items-center rounded-full border border-brand-purple/40 bg-brand-purple/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-text">
          {topicLabels[question.topic] ?? question.topic}
        </span>
      </header>

      <div className="mt-6 flex flex-col gap-6">
        <h2 className="text-xl font-semibold leading-snug text-white sm:text-2xl">
          {question.prompt}
        </h2>

        <ul className="space-y-3">
          {question.choices.map((choice, idx) => {
            const letter = `${String.fromCharCode('A'.charCodeAt(0) + idx)}.`
            const isSelected = selectedChoiceId === choice.id
            const isCorrectChoice = showSolution && choice.isCorrect
            const isIncorrectChoice = showSolution && isSelected && !choice.isCorrect

            const optionClass = [
              'flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-left text-sm transition hover:border-brand-purple/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light disabled:cursor-default disabled:opacity-100',
              isSelected && !showSolution ? 'border-brand-purple bg-brand-purple/20' : '',
              isCorrectChoice ? 'border-emerald-400/80 bg-emerald-500/15 text-emerald-100' : '',
              isIncorrectChoice ? 'border-rose-400/80 bg-rose-500/15 text-rose-100' : '',
            ]
              .filter(Boolean)
              .join(' ')

            const letterClass = [
              'flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold transition',
              isCorrectChoice
                ? 'bg-emerald-400 text-slate-900'
                : isIncorrectChoice
                  ? 'bg-rose-500 text-white'
                  : isSelected
                    ? 'bg-brand-purple/50 text-white'
                    : 'bg-white/10 text-brand-text',
            ].join(' ')

            return (
              <li key={choice.id}>
                <button
                  type="button"
                  className={optionClass}
                  onClick={() => onSelectChoice(choice.id)}
                  disabled={showSolution}
                  aria-pressed={isSelected}
                >
                  <span className={letterClass}>{letter}</span>
                  <span className="flex-1 text-sm font-medium text-brand-text">
                    {choice.text}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        {showSolution && (
          <aside
            className={`rounded-2xl border-l-4 px-5 py-4 text-sm leading-relaxed shadow-inner ${
              selectedChoice?.isCorrect
                ? 'border-emerald-400 bg-emerald-500/10 text-emerald-100'
                : 'border-rose-400 bg-rose-500/10 text-rose-100'
            }`}
          >
            <h3 className="text-base font-semibold text-white">
              {selectedChoice?.isCorrect ? 'Correct!' : 'Not quite'}
            </h3>
            <p className="mt-1 text-sm text-white/80">{question.explanation}</p>
          </aside>
        )}
      </div>

      <footer className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          {!showSolution && (
            <button
              type="button"
              onClick={onCheckAnswer}
              disabled={!selectedChoiceId}
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-brand-purple to-purple-700 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:shadow-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light disabled:cursor-not-allowed disabled:opacity-50"
            >
              Check answer
            </button>
          )}
          <button
            type="button"
            onClick={onAdvance}
            className="inline-flex items-center justify-center rounded-2xl border border-brand-purple/40 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-brand-text transition hover:border-brand-purple hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light"
          >
            {currentIndex === totalQuestions - 1 ? 'Show results' : 'Next question'}
          </button>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="text-sm font-semibold text-brand-purple-light underline-offset-4 transition hover:text-white hover:underline"
        >
          Restart quiz
        </button>
      </footer>
    </section>
  )
}

export default QuizCard

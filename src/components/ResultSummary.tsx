import { topicLabels } from '../data'
import type { QuizResult } from '../types/quiz'

type ResultSummaryProps = Pick<
  QuizResult,
  'questions' | 'answerLog' | 'topicPerformance' | 'correctCount' | 'scorePercent'
>

const ResultSummary = ({
  questions,
  answerLog,
  topicPerformance,
  correctCount,
  scorePercent,
}: ResultSummaryProps) => {
  return (
    <section className="space-y-8 rounded-2xl border border-brand-purple/15 bg-slate-900/85 p-6 text-brand-text shadow-brand sm:p-8">
      <div>
        <h2 className="text-2xl font-semibold text-white">Summary</h2>
        <p className="mt-2 text-sm text-brand-text/70 sm:text-base">
          You answered {correctCount} of {questions.length} questions correctly ({scorePercent}%).
        </p>
      </div>

      <div className="rounded-2xl border border-brand-purple/30 bg-brand-purple/15 p-5">
        <h3 className="text-lg font-semibold text-white">Topics to focus on</h3>
        <ul className="mt-4 space-y-3">
          {topicPerformance.map(({ topic, accuracy, correct, total }) => (
            <li
              key={topic}
              className={`flex items-center justify-between text-sm font-semibold ${
                accuracy < 1 ? 'text-rose-300' : 'text-emerald-300'
              }`}
            >
              <span className="text-white/90">{topicLabels[topic]}</span>
              <span>
                {correct} / {total} correct ({Math.round(accuracy * 100)}%)
              </span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="space-y-5">
        {questions.map((question, idx) => {
          const answer = answerLog[idx]
          const correctChoice = question.choices.find((choice) => choice.isCorrect)
          const wasCorrect = Boolean(answer?.isCorrect)
          const wasRevealed = Boolean(answer?.revealed)
          const hasSelection = answer?.selectedChoiceId !== null

          return (
            <li key={question.id}>
              <div
                className={`flex gap-4 rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-inner ${
                  wasCorrect ? 'border-l-4 border-emerald-400/80' : 'border-l-4 border-rose-400/80'
                }`}
              >
                <span className="mt-1 text-sm font-semibold text-brand-purple-light">{idx + 1}.</span>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-white sm:text-base">
                    {question.prompt}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-brand-text/60">
                    Topic: {topicLabels[question.topic]}
                  </p>
                  {hasSelection ? (
                    <p className="text-sm text-brand-text/80">
                      Your answer:{' '}
                      {question.choices.find(
                        (choice) => choice.id === answer?.selectedChoiceId,
                      )?.text ?? 'Unknown'}
                    </p>
                  ) : (
                    <p className="text-sm font-semibold text-rose-300">Unanswered</p>
                  )}
                  {correctChoice && (
                    <p className="text-sm text-brand-text/80">
                      Correct answer: {correctChoice.text}
                    </p>
                  )}
                  {wasRevealed && (
                    <p className="text-sm text-brand-text/70">{question.explanation}</p>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default ResultSummary

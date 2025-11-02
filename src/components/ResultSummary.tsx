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
    <section className="result-card">
      <h2>Summary</h2>
      <p>
        You answered {correctCount} of {questions.length} questions correctly ({scorePercent}%).
      </p>

      <div className="result-card__topics">
        <h3>Topics to focus on</h3>
        <ul>
          {topicPerformance.map(({ topic, accuracy, correct, total }) => (
            <li
              key={topic}
              className={accuracy < 1 ? 'needs-work' : 'mastered'}
            >
              <span>{topicLabels[topic]}</span>
              <span>
                {correct} / {total} correct ({Math.round(accuracy * 100)}%)
              </span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="result-card__list">
        {questions.map((question, idx) => {
          const answer = answerLog[idx]
          const correctChoice = question.choices.find((choice) => choice.isCorrect)
          const wasCorrect = Boolean(answer?.isCorrect)
          const wasRevealed = Boolean(answer?.revealed)
          const hasSelection = answer?.selectedChoiceId !== null

          return (
            <li key={question.id}>
              <div
                className={[
                  'result-card__item',
                  wasCorrect
                    ? 'result-card__item--correct'
                    : 'result-card__item--incorrect',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span className="result-card__number">{idx + 1}.</span>
                <div>
                  <p className="result-card__question">{question.prompt}</p>
                  <p className="result-card__topic">
                    Topic: {topicLabels[question.topic]}
                  </p>
                  {hasSelection ? (
                    <p className="result-card__answer">
                      Your answer:{' '}
                      {question.choices.find(
                        (choice) => choice.id === answer?.selectedChoiceId,
                      )?.text ?? 'Unknown'}
                    </p>
                  ) : (
                    <p className="result-card__answer result-card__answer--missing">
                      Unanswered
                    </p>
                  )}
                  {correctChoice && (
                    <p className="result-card__answer">
                      Correct answer: {correctChoice.text}
                    </p>
                  )}
                  {wasRevealed && (
                    <p className="result-card__explanation">
                      {question.explanation}
                    </p>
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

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
    <section className="quiz-card" aria-live="polite">
      <header className="quiz-card__header">
        <span className="quiz-card__meta">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        <span className={`quiz-card__tag quiz-card__tag--${question.topic}`}>
          {topicLabels[question.topic] ?? question.topic}
        </span>
      </header>

      <div className="quiz-card__body">
        <h2 className="quiz-card__question">{question.prompt}</h2>

        <ul className="choice-list">
          {question.choices.map((choice, idx) => {
            const letter = String.fromCharCode('A'.charCodeAt(0) + idx) + '.'
            const isSelected = selectedChoiceId === choice.id
            const isCorrectChoice = showSolution && choice.isCorrect
            const isIncorrectChoice =
              showSolution && isSelected && !choice.isCorrect

            return (
              <li key={choice.id}>
                <button
                  type="button"
                  className={[
                    'choice-list__option',
                    isSelected ? 'choice-list__option--selected' : '',
                    isCorrectChoice ? 'choice-list__option--correct' : '',
                    isIncorrectChoice ? 'choice-list__option--incorrect' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => onSelectChoice(choice.id)}
                  disabled={showSolution}
                  aria-pressed={isSelected}
                >
                  <span className="choice-list__letter">{letter}</span>
                  <span className="choice-list__text">{choice.text}</span>
                </button>
              </li>
            )
          })}
        </ul>

        {showSolution && (
          <aside
            className={[
              'explanation',
              selectedChoice?.isCorrect
                ? 'explanation--correct'
                : 'explanation--incorrect',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <h3>{selectedChoice?.isCorrect ? 'Correct!' : 'Not quite'}</h3>
            <p>{question.explanation}</p>
          </aside>
        )}
      </div>

      <footer className="quiz-card__footer">
        <div className="quiz-card__actions">
          {!showSolution && (
            <button
              type="button"
              onClick={onCheckAnswer}
              disabled={!selectedChoiceId}
            >
              Check answer
            </button>
          )}
          <button type="button" onClick={onAdvance}>
            {currentIndex === totalQuestions - 1
              ? 'Show results'
              : 'Next question'}
          </button>
        </div>

        <button
          type="button"
          className="quiz-card__restart"
          onClick={onRestart}
        >
          Restart quiz
        </button>
      </footer>
    </section>
  )
}

export default QuizCard

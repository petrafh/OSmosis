type QuizHeaderProps = {
  correctCount: number
  answeredCount: number
  totalQuestions: number
  progress: number
  onQuit?: () => void
}

const QuizHeader = ({
  correctCount,
  answeredCount,
  totalQuestions,
  progress,
  onQuit,
}: QuizHeaderProps) => {
  return (
    <header className="app__header">
      <div>
        <p className="app__eyebrow">OSmosis</p>
        <h1>Operating Systems Quiz</h1>
        <p className="app__tagline">
          Practice multiple-choice problems aligned with your lectures before the exam.
        </p>
      </div>

      <dl className="app__stats">
        <div>
          <dt>Correct answers</dt>
          <dd>
            {correctCount} / {totalQuestions}
          </dd>
        </div>
        <div>
          <dt>Answered</dt>
          <dd>
            {answeredCount} / {totalQuestions}
          </dd>
        </div>
        <div>
          <dt>Progress</dt>
          <dd>{progress}%</dd>
        </div>
      </dl>

      <div
        className="progress-bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <span
          className="progress-bar__fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      {onQuit && (
        <div className="quiz-header__actions">
          <button
            type="button"
            className="button--ghost"
            onClick={onQuit}
          >
            Exit quiz
          </button>
        </div>
      )}
    </header>
  )
}

export default QuizHeader

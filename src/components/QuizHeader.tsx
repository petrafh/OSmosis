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
    <header className="w-full max-w-layout rounded-2xl border border-brand-purple/20 bg-brand-gradient p-6 text-brand-text shadow-brand sm:p-8">
      <div className="flex flex-col gap-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-purple-light">
          OSmosis
        </p>
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">Operating Systems Quiz</h1>
        <p className="max-w-2xl text-sm text-brand-text/70 sm:text-base">
          Practice multiple-choice problems aligned with your lectures before the exam.
        </p>
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <dt className="text-xs font-semibold uppercase tracking-wide text-brand-text/60">
            Correct answers
          </dt>
          <dd className="mt-1 text-2xl font-semibold text-white">
            {correctCount} / {totalQuestions}
          </dd>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <dt className="text-xs font-semibold uppercase tracking-wide text-brand-text/60">
            Answered
          </dt>
          <dd className="mt-1 text-2xl font-semibold text-white">
            {answeredCount} / {totalQuestions}
          </dd>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <dt className="text-xs font-semibold uppercase tracking-wide text-brand-text/60">
            Progress
          </dt>
          <dd className="mt-1 text-2xl font-semibold text-white">{progress}%</dd>
        </div>
      </dl>

      <div
        className="mt-6 h-2 w-full rounded-full bg-white/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <span
          className="block h-full rounded-full bg-gradient-to-r from-brand-purple via-brand-purple-light to-brand-blue transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      {onQuit && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onQuit}
            className="inline-flex items-center rounded-full border border-brand-purple/40 bg-transparent px-4 py-2 text-sm font-semibold text-brand-purple-light transition hover:border-brand-purple hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light"
          >
            Exit quiz
          </button>
        </div>
      )}
    </header>
  )
}

export default QuizHeader

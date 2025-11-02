type LandingPageProps = {
  onStartQuiz: () => void
}

const LandingPage = ({ onStartQuiz }: LandingPageProps) => {
  const currentYear = new Date().getFullYear()

  return (
    <div className="flex flex-1 flex-col items-center gap-8 px-4 py-10 lg:py-16">
      <header className="w-full max-w-layout rounded-3xl border border-brand-purple/20 bg-landing-gradient p-6 text-brand-text shadow-brand sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-purple-light">
          OSmosis
        </p>
        <h1 className="mt-4 text-[1.75rem] font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
          Prepare for your operating systems course with focused quizzes
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-brand-text/80 sm:text-lg">
          Work through multiple-choice questions tailored to your curriculum so you can walk into labs, midterms, and finals with confidence.
        </p>
      </header>

      <main className="w-full max-w-layout">
        <nav className="flex flex-col items-center justify-center gap-5 rounded-3xl border border-brand-purple/25 bg-slate-900/80 p-6 shadow-panel sm:p-9">
          <p className="text-xs uppercase tracking-[0.16em] text-brand-purple-light sm:text-sm">
            Ready when you are
          </p>
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-brand-purple to-purple-700 px-8 py-3 text-lg font-semibold text-white shadow-lg transition hover:shadow-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light"
          >
            Start a new quiz
          </button>
        </nav>
      </main>

      <footer className="text-center text-xs text-brand-text/70 sm:text-sm">
        © {currentYear} OSmosis — learn operating systems through osmosis
      </footer>
    </div>
  )
}

export default LandingPage

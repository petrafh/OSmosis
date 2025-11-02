type LandingPageProps = {
  onStartQuiz: () => void
}

const LandingPage = ({ onStartQuiz }: LandingPageProps) => {
  const currentYear = new Date().getFullYear()

  return (
    <div className="landing">
      <header className="landing__header">
        <p className="landing__eyebrow">OSmosis</p>
        <h1>Prepare for your operating systems course with focused quizzes</h1>
        <p className="landing__tagline">
          Work through multiple-choice questions tailored to your curriculum so you
          can walk into labs, midterms, and finals with confidence.
        </p>
      </header>

      <main className="landing__main">
        <nav className="landing__menu">
          <button type="button" onClick={onStartQuiz}>
            Start a new quiz
          </button>
        </nav>
      </main>

      <footer className="landing__footer">
        <p>© {currentYear} OSmosis — learn operating systems through osmosis</p>
      </footer>
    </div>
  )
}

export default LandingPage

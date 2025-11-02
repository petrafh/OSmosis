import { useId, useState, type MouseEvent } from 'react'
import { MenuIcon } from './icons'

const navLinks = [
  { id: 'home', label: 'Home', action: 'home' as const },
  { id: 'start', label: 'Start quiz', action: 'start' as const },
  { id: 'results', label: 'Results', action: 'results' as const },
]

type AppHeaderProps = {
  onNavigateHome: () => void
  onStartQuiz?: () => void
  onShowResults?: () => void
}

const AppHeader = ({ onNavigateHome, onStartQuiz, onShowResults }: AppHeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const navId = useId()

  const closeMenu = () => setMenuOpen(false)
  const handleClick = (action: (typeof navLinks)[number]['action']) => (
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault()

    if (action === 'home') {
      onNavigateHome()
    } else if (action === 'start' && onStartQuiz) {
      onStartQuiz()
    } else if (action === 'results' && onShowResults) {
      onShowResults()
    }

    closeMenu()
  }

  const handleToggleMenu = () => {
    setMenuOpen((prev) => !prev)
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button
          type="button"
          onClick={handleClick('home')}
          className="site-header__brand"
          aria-label="Go to landing"
        >
          <span className="site-header__logo" aria-hidden="true">
            OS
          </span>
          <span className="site-header__title">OSmosis</span>
        </button>

        <button
          type="button"
          className="site-header__toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls={navId}
          onClick={handleToggleMenu}
        >
          <MenuIcon />
        </button>

        <nav
          id={navId}
          className={`site-header__nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          <div className="site-header__status">
            <span className="site-header__status-pill">Practice mode</span>
          </div>
          <div className="site-header__links">
            {navLinks.map(({ id, label, action }) => (
              <button
                key={id}
                type="button"
                onClick={handleClick(action)}
                className="site-header__link"
                disabled={
                  (action === 'start' && !onStartQuiz) ||
                  (action === 'results' && !onShowResults)
                }
              >
                {label}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}

export default AppHeader

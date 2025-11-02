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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-md">
      <div className="relative mx-auto flex w-full max-w-shell items-center justify-between px-4 py-3 sm:py-4">
        <button
          type="button"
          onClick={handleClick('home')}
          className="flex items-center gap-2 rounded-full px-2.5 py-1 text-base font-semibold text-brand-text transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light sm:gap-3 sm:px-3 sm:text-lg"
          aria-label="Go to landing"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple to-brand-blue text-sm font-bold text-white shadow-lg sm:h-10 sm:w-10 sm:text-base">
            OS
          </span>
          <span>OSmosis</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-3 md:flex">
            <span className="inline-flex items-center rounded-full border border-brand-purple/30 bg-brand-purple/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-purple-light">
              Practice mode
            </span>
            {navLinks.map(({ id, label, action }) => (
              <button
                key={id}
                type="button"
                onClick={handleClick(action)}
                className="inline-flex items-center justify-center rounded-full border border-brand-purple/40 bg-slate-900/70 px-4 py-2 text-sm font-semibold text-brand-text transition hover:border-brand-purple hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light disabled:cursor-not-allowed disabled:opacity-40"
                disabled={
                  (action === 'start' && !onStartQuiz) ||
                  (action === 'results' && !onShowResults)
                }
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-purple/40 bg-slate-900/80 text-brand-text transition hover:border-brand-purple hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls={navId}
            onClick={handleToggleMenu}
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <nav
        id={navId}
        aria-label="Primary navigation"
        className={`md:hidden transition-opacity duration-200 ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        } absolute right-4 top-[calc(100%+0.75rem)] z-40 w-[min(95vw,360px)] rounded-2xl border border-brand-purple/40 bg-slate-950/95 px-4 py-4 shadow-brand backdrop-blur`}
      >
        <span className="inline-flex w-fit items-center rounded-full border border-brand-purple/30 bg-brand-purple/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-purple-light">
          Practice mode
        </span>
        <div className="mt-4 flex flex-col gap-3">
          {navLinks.map(({ id, label, action }) => (
            <button
              key={id}
              type="button"
              onClick={handleClick(action)}
              className="inline-flex items-center justify-center rounded-full border border-brand-purple/40 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-brand-text transition hover:border-brand-purple hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple-light disabled:cursor-not-allowed disabled:opacity-40"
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
    </header>
  )
}

export default AppHeader

import { useMemo, useState } from 'react'
import QuizCard from '../components/QuizCard'
import QuizHeader from '../components/QuizHeader'
import { questions as allQuestions } from '../data'
import type { AnswerLogEntry, Question, QuizChoice, QuizResult } from '../types/quiz'
import {
  calculateScorePercent,
  calculateTopicPerformance,
  countCorrectAnswers,
  pickRandomQuestions,
} from '../utils/quiz'

const QUESTIONS_PER_SESSION = 25

type QuizPageProps = {
  onComplete: (result: QuizResult) => void
  onQuit?: () => void
  questionsPerSession?: number
}

const QuizPage = ({
  onComplete,
  onQuit,
  questionsPerSession = QUESTIONS_PER_SESSION,
}: QuizPageProps) => {
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>(() =>
    pickRandomQuestions(allQuestions, questionsPerSession),
  )
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null)
  const [showSolution, setShowSolution] = useState(false)
  const [answerLog, setAnswerLog] = useState<AnswerLogEntry[]>([])

  const questionCount = sessionQuestions.length
  const currentQuestion = questionCount > 0 ? sessionQuestions[currentIndex] : undefined

  const selectedChoice = useMemo<QuizChoice | undefined>(() => {
    if (!currentQuestion || !selectedChoiceId) return undefined
    return currentQuestion.choices.find((choice) => choice.id === selectedChoiceId)
  }, [currentQuestion, selectedChoiceId])

  const answeredCount = useMemo(
    () => answerLog.reduce((total, entry) => (entry ? total + 1 : total), 0),
    [answerLog],
  )

  const correctCount = useMemo(
    () => countCorrectAnswers(answerLog),
    [answerLog],
  )

  const progress =
    questionCount === 0
      ? 0
      : Math.round((answeredCount / questionCount) * 100)

  const upsertAnswer = (revealed: boolean) => {
    if (!currentQuestion) return answerLog

    const choice =
      selectedChoiceId !== null
        ? currentQuestion.choices.find((item) => item.id === selectedChoiceId)
        : undefined

    const entry: AnswerLogEntry = {
      questionId: currentQuestion.id,
      topic: currentQuestion.topic,
      selectedChoiceId,
      isCorrect: Boolean(choice?.isCorrect),
      revealed,
    }

    const nextLog = [...answerLog]
    nextLog[currentIndex] = entry
    setAnswerLog(nextLog)
    return nextLog
  }

  const handleSelectChoice = (choiceId: string) => {
    if (showSolution) return
    setSelectedChoiceId(choiceId)
  }

  const handleCheckAnswer = () => {
    if (!selectedChoiceId || showSolution) return
    upsertAnswer(true)
    setShowSolution(true)
  }

  const handleAdvance = () => {
    if (!currentQuestion) return

    const existingEntry = answerLog[currentIndex]
    const nextLog = existingEntry ? answerLog : upsertAnswer(false)

    if (currentIndex === questionCount - 1) {
      const finalLog = nextLog
      const stableLog = [...finalLog]
      const finalCorrect = countCorrectAnswers(stableLog)
      const result: QuizResult = {
        questions: sessionQuestions,
        answerLog: stableLog,
        correctCount: finalCorrect,
        scorePercent: calculateScorePercent(finalCorrect, questionCount),
        topicPerformance: calculateTopicPerformance(
          sessionQuestions,
          stableLog,
        ),
      }
      onComplete(result)
      return
    }

    setCurrentIndex((prev) => prev + 1)
    setSelectedChoiceId(null)
    setShowSolution(false)
  }

  const handleRestartQuiz = () => {
    setSessionQuestions(pickRandomQuestions(allQuestions, questionsPerSession))
    setCurrentIndex(0)
    setSelectedChoiceId(null)
    setShowSolution(false)
    setAnswerLog([])
  }

  if (questionCount === 0) {
    return (
      <div className="flex flex-1 flex-col items-center px-4 py-12">
        <header className="w-full max-w-layout rounded-2xl border border-brand-purple/20 bg-brand-gradient p-8 text-brand-text shadow-brand">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-purple-light">
            OSmosis
          </p>
          <h1 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
            No questions available
          </h1>
          <p className="mt-3 max-w-xl text-sm text-brand-text/70 sm:text-base">
            Add items to the question bank to start a new session.
          </p>
        </header>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col items-center gap-8 px-4 pb-10 pt-8 lg:pt-12">
      <QuizHeader
        correctCount={correctCount}
        answeredCount={answeredCount}
        totalQuestions={questionCount}
        progress={progress}
        onQuit={onQuit}
      />

      <main className="flex w-full max-w-layout flex-1 flex-col items-center">
        {currentQuestion && (
          <QuizCard
            question={currentQuestion}
            currentIndex={currentIndex}
            totalQuestions={questionCount}
            selectedChoiceId={selectedChoiceId}
            showSolution={showSolution}
            onSelectChoice={handleSelectChoice}
            onCheckAnswer={handleCheckAnswer}
            onAdvance={handleAdvance}
            onRestart={handleRestartQuiz}
            selectedChoice={selectedChoice}
          />
        )}
      </main>
    </div>
  )
}

export default QuizPage

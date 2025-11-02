import type {
  AnswerLogEntry,
  Question,
  TopicPerformanceEntry,
} from '../types/quiz'

export const pickRandomQuestions = (
  source: Question[],
  count: number,
): Question[] => {
  const shuffled = [...source]
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  const safeCount = Math.min(count, shuffled.length)
  return shuffled.slice(0, safeCount)
}

export const countCorrectAnswers = (entries: AnswerLogEntry[]) =>
  entries.reduce((total, entry) => (entry?.isCorrect ? total + 1 : total), 0)

export const calculateScorePercent = (
  correctCount: number,
  questionCount: number,
) => (questionCount === 0 ? 0 : Math.round((correctCount / questionCount) * 100))

export const calculateTopicPerformance = (
  questions: Question[],
  answerLog: AnswerLogEntry[],
): TopicPerformanceEntry[] => {
  const stats = questions.reduce<
    Record<string, { correct: number; total: number }>
  >((acc, question, index) => {
    const entry = answerLog[index]
    const key = question.topic

    if (!acc[key]) {
      acc[key] = { correct: 0, total: 0 }
    }

    acc[key].total += 1
    if (entry?.isCorrect) {
      acc[key].correct += 1
    }

    return acc
  }, {})

  return Object.entries(stats)
    .map(([topic, { correct, total }]) => ({
      topic: topic as TopicPerformanceEntry['topic'],
      correct,
      total,
      accuracy: total > 0 ? correct / total : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy)
}

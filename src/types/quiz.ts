export type QuizTopic =
  | 'prosessstyring'
  | 'synkronisering'
  | 'minne'
  | 'lagring'
  | 'dual-mode'
  | 'mode-transfer'
  | 'interrupts'
  | 'signals'
  | 'io'
  | 'introduction'

export type QuizChoice = {
  id: string
  text: string
  isCorrect: boolean
}

export type Question = {
  id: string
  prompt: string
  topic: QuizTopic
  difficulty: 'intro' | 'middels' | 'avansert'
  explanation: string
  choices: QuizChoice[]
}

export type AnswerLogEntry = {
  questionId: string
  topic: QuizTopic
  selectedChoiceId: string | null
  isCorrect: boolean
  revealed: boolean
}

export type TopicPerformanceEntry = {
  topic: QuizTopic
  correct: number
  total: number
  accuracy: number
}

export type QuizResult = {
  questions: Question[]
  answerLog: AnswerLogEntry[]
  correctCount: number
  scorePercent: number
  topicPerformance: TopicPerformanceEntry[]
}

import rawQuestions from './questions.json'
import type { Question, QuizTopic } from '../types/quiz'

export const topicLabels: Record<QuizTopic, string> = {
  prosessstyring: 'Process management',
  synkronisering: 'Synchronization',
  minne: 'Memory management',
  lagring: 'Storage & I/O',
  'dual-mode': 'Dual mode',
  'mode-transfer': 'Mode transfer',
  interrupts: 'Interrupts',
  signals: 'Signals',
  io: 'Input/Output',
  introduction: 'Introduction',
}

export const questions = rawQuestions as Question[]

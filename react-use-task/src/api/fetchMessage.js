const MESSAGES = [
  'Hello from a simulated server!',
  'use() unwrapped this Promise for you.',
  'Suspense showed the fallback while you waited.',
  'React 19 makes async data feel synchronous.',
  'Every click creates a brand new Promise.',
]

const DEFAULT_DELAY_MS = 1500

export const fetchMessage = ({ shouldFail = false, delay = DEFAULT_DELAY_MS } = {}) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Server is not responding (simulated error)'))
        return
      }
      const text = MESSAGES[Math.floor(Math.random() * MESSAGES.length)]
      resolve({ text, receivedAt: new Date().toLocaleTimeString() })
    }, delay)
  })

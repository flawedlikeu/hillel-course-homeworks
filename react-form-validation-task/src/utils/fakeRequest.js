const REQUEST_DELAY_MS = 800

export const fakeRequest = (data) =>
  new Promise((resolve) => {
    setTimeout(() => resolve({ ...data, id: crypto.randomUUID(), savedAt: new Date() }), REQUEST_DELAY_MS)
  })

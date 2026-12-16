const BASE_URL = 'https://jsonplaceholder.typicode.com'

export async function fetchUser(userId, { signal } = {}) {
  const response = await fetch(`${BASE_URL}/users/${userId}`, { signal })
  if (!response.ok) {
    throw new Error(`Server responded with ${response.status}`)
  }
  return response.json()
}

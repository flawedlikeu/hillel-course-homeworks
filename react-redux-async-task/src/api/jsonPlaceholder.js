const BASE_URL = 'https://jsonplaceholder.typicode.com'

export async function request(path, { signal } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, { signal })
  if (!response.ok) {
    throw new Error(`Server responded with ${response.status}`)
  }
  return response.json()
}

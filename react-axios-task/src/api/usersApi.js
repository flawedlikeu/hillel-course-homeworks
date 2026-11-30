import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
})

export const fetchUserWithPosts = async (userId, signal) => {
  const [{ data: user }, { data: posts }] = await Promise.all([
    api.get(`/users/${userId}`, { signal }),
    api.get('/posts', { params: { userId, _limit: 5 }, signal }),
  ])
  return { user, posts }
}

export const getErrorMessage = (error) => {
  if (error.response) {
    return `Server responded with ${error.response.status}`
  }
  if (error.request) {
    return 'No response from the server. Check your connection.'
  }
  return error.message
}

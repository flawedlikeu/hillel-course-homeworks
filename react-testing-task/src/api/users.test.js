import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchUser } from './users.js'

describe('fetchUser', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('requests /users/:id and returns the parsed JSON', async () => {
    const user = { id: 3, name: 'Clementine Bauch' }
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(user) })
    vi.stubGlobal('fetch', fetchMock)

    await expect(fetchUser(3)).resolves.toEqual(user)
    expect(fetchMock).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users/3', {
      signal: undefined,
    })
  })

  it('throws when the server responds with an error status', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }))

    await expect(fetchUser(999)).rejects.toThrow('Server responded with 404')
  })
})

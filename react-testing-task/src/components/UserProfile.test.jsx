import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchUser } from '../api/users.js'
import UserProfile from './UserProfile.jsx'

vi.mock('../api/users.js', () => ({
  fetchUser: vi.fn(),
}))

const mockUser = {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'Sincere@april.biz',
  phone: '1-770-736-8031 x56442',
  website: 'hildegard.org',
  address: { city: 'Gwenborough' },
  company: { name: 'Romaguera-Crona' },
}

describe('UserProfile', () => {
  beforeEach(() => {
    vi.mocked(fetchUser).mockReset()
  })

  it('shows a loading indicator while the request is in progress', () => {
    vi.mocked(fetchUser).mockReturnValue(new Promise(() => {}))

    render(<UserProfile userId={1} />)

    expect(screen.getByRole('status')).toHaveTextContent('Loading user…')
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('requests the user with the given id', () => {
    vi.mocked(fetchUser).mockReturnValue(new Promise(() => {}))

    render(<UserProfile userId={7} />)

    expect(fetchUser).toHaveBeenCalledTimes(1)
    expect(fetchUser).toHaveBeenCalledWith(7, { signal: expect.any(AbortSignal) })
  })

  it('shows the user data after a successful request', async () => {
    vi.mocked(fetchUser).mockResolvedValue(mockUser)

    render(<UserProfile userId={1} />)

    expect(await screen.findByRole('heading', { name: 'Leanne Graham' })).toBeInTheDocument()
    expect(screen.getByText('@Bret')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'sincere@april.biz' })).toHaveAttribute(
      'href',
      'mailto:Sincere@april.biz',
    )
    expect(screen.getByText('Gwenborough')).toBeInTheDocument()
    expect(screen.getByText('Romaguera-Crona')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows an error message when the request fails', async () => {
    vi.mocked(fetchUser).mockRejectedValue(new Error('Server responded with 500'))

    render(<UserProfile userId={1} />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Could not load the user: Server responded with 500')
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('loads the user again after "Try again" is clicked', async () => {
    const user = userEvent.setup()
    vi.mocked(fetchUser)
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(mockUser)

    render(<UserProfile userId={1} />)

    await user.click(await screen.findByRole('button', { name: 'Try again' }))

    expect(await screen.findByRole('heading', { name: 'Leanne Graham' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(fetchUser).toHaveBeenCalledTimes(2)
  })
})

import { createAsyncThunk } from '@reduxjs/toolkit'
import { request } from '../../api/jsonPlaceholder.js'

const toUser = ({ id, name, username, email, phone, website, address, company }) => ({
  id,
  name,
  username,
  email,
  phone,
  website,
  city: address.city,
  company: company.name,
})

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_options, { signal, rejectWithValue }) => {
    try {
      const users = await request('/users', { signal })
      return users.map(toUser)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  },
  {
    condition: (options, { getState }) => {
      const { status } = getState().users
      if (status === 'loading') return false
      return status !== 'succeeded' || Boolean(options?.force)
    },
  },
)

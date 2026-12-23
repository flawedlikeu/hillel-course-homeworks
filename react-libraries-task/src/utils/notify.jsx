import { toast } from 'react-toastify'
import IdleWarning from '../components/IdleWarning.jsx'
import UndoToast from '../components/UndoToast.jsx'
import { formatMoney } from './format.js'

const IDLE_WARNING_ID = 'idle-warning'
const INVALID_FORM_ID = 'invalid-form'
const WARNING_SHARE = 0.8

export const notifyAdded = ({ title, amount }) => {
  toast.dismiss(INVALID_FORM_ID)
  toast.success(`${title}: ${formatMoney(amount)} added`)
}

export const notifyInvalid = (message) => toast.error(message, { toastId: INVALID_FORM_ID })

export const notifyLimit = ({ previousTotal, total, limit }) => {
  if (total > limit) {
    toast.error(`Monthly limit exceeded by ${formatMoney(total - limit)}`)
  } else if (total >= limit * WARNING_SHARE && previousTotal < limit * WARNING_SHARE) {
    toast.warning(`${Math.round((total / limit) * 100)}% of the monthly limit is spent`)
  }
}

export const notifyRemoved = ({ title }, onUndo) =>
  toast.info(<UndoToast title={title} onUndo={onUndo} />, { autoClose: 6000 })

export const showIdleWarning = ({ getRemainingTime, onStay }) =>
  toast.warning(<IdleWarning getRemainingTime={getRemainingTime} onStay={onStay} />, {
    toastId: IDLE_WARNING_ID,
    autoClose: false,
    closeButton: false,
    closeOnClick: false,
    draggable: false,
  })

export const hideIdleWarning = () => toast.dismiss(IDLE_WARNING_ID)

export const clearNotifications = () => toast.dismiss()

export const notifyUnlocked = () => toast.info('Welcome back')

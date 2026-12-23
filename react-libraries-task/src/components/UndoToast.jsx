import { FaRotateLeft } from 'react-icons/fa6'
import Button from './Button.jsx'

function UndoToast({ title, onUndo, closeToast }) {
  const handleUndo = () => {
    onUndo()
    closeToast()
  }

  return (
    <div className="toast-content">
      <span>{title} deleted</span>
      <Button variant="secondary" icon={FaRotateLeft} onClick={handleUndo}>
        Undo
      </Button>
    </div>
  )
}

export default UndoToast

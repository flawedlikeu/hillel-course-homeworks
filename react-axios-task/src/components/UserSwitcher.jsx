const FIRST_USER_ID = 1
const LAST_USER_ID = 10
const BROKEN_USER_ID = 999

function UserSwitcher({ userId, onChange }) {
  const isFirst = userId <= FIRST_USER_ID
  const isLast = userId >= LAST_USER_ID

  return (
    <div className="switcher">
      <button className="button button--ghost" type="button" onClick={() => onChange(Math.min(userId - 1, LAST_USER_ID))} disabled={isFirst}>
        ← Prev
      </button>
      <label className="switcher__select">
        User
        <select className="field__input" value={userId} onChange={(event) => onChange(Number(event.target.value))}>
          {Array.from({ length: LAST_USER_ID }, (_, index) => index + 1).map((id) => (
            <option key={id} value={id}>
              #{id}
            </option>
          ))}
          <option value={BROKEN_USER_ID}>#{BROKEN_USER_ID} (error)</option>
        </select>
      </label>
      <button className="button button--ghost" type="button" onClick={() => onChange(userId + 1)} disabled={isLast}>
        Next →
      </button>
    </div>
  )
}

export default UserSwitcher

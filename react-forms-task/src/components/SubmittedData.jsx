function SubmittedData({ data }) {
  if (!data) return null

  return (
    <pre className="result">{JSON.stringify(data, null, 2)}</pre>
  )
}

export default SubmittedData

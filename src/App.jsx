import { useState, useCallback } from 'react'

const CAT_API_URL = 'https://api.thecatapi.com/v1/images/search'

export default function App() {
  const [cats, setCats] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchCats = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${CAT_API_URL}?limit=6`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setCats(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  return (
    <div className="container">
      <h1>🐱 Cat Gallery</h1>
      <button onClick={fetchCats} disabled={loading}>
        {loading ? '読み込み中...' : 'ねこを表示する'}
      </button>

      {error && <p className="error">エラー: {error}</p>}

      <div className="grid">
        {cats.map((cat) => (
          <img key={cat.id} src={cat.url} alt="cat" />
        ))}
      </div>
    </div>
  )
}

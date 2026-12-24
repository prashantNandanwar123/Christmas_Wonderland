import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
export default function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1800); return () => clearTimeout(t) }, [])
  return loading ? <LoadingScreen /> : <Home />
}

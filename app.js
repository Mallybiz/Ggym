// src/pages/_app.js
import { useAuth } from '../hooks/useAuth'
import '../styles/globals.css'

function MyApp({ Component, pageProps }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  return <Component {...pageProps} />
}

export default MyApp
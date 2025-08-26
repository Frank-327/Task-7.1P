import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user, logout } = useAuth()
  return (
    <div className="container">
      <div className="row">
        <h1>Welcome to DEV@Deakin</h1>
        <button className="topright" onClick={logout}>Log out</button>
      </div>
      <p className="muted">You are signed in as <b>{user?.email}</b>.</p>
      <p>🎉 This is a protected page only authenticated users can see.</p>
    </div>
  )
}

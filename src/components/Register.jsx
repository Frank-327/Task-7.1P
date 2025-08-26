import { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../services/firebase'
import { db } from '../services/firebase'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { Link, useNavigate } from 'react-router-dom'
import bcrypt from 'bcryptjs'

export default function Register() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      const uid = cred.user.uid

      const hashedPassword = await bcrypt.hash(password, 10)

      await setDoc(doc(db, 'users', uid), {
        uid,
        firstName,
        lastName,
        email,
        createdAt: serverTimestamp(),
        demoHashedPassword: hashedPassword
      })

      setSuccess('Account created. Redirecting to login…')
      setTimeout(() => navigate('/login', { replace: true }), 900)
    } catch (err) {
      setError(err?.message || 'Could not create account.')
    }
  }

  return (
    <div className="container">
      <h1>Create account</h1>
      <p className="muted">Register to access DEV@Deakin.</p>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="first">First name</label>
          <input id="first" value={firstName} onChange={e => setFirstName(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="last">Last name</label>
          <input id="last" value={lastName} onChange={e => setLastName(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="pw">Password</label>
          <input id="pw" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="cpw">Confirm password</label>
          <input id="cpw" type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required />
        </div>
        <button type="submit">Create account</button>
      </form>
      <p className="muted">Already have an account? <Link to="/login">Log in</Link>.</p>
    </div>
  )
}

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import { toast } from 'react-toastify'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    try {
      await API.post('/auth/register', { name, email, password })
      toast.success('Registered successfully! Please login.')
      navigate('/login')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="col-md-4 mx-auto">
      <h3 className="text-center mb-4">Register</h3>
      <form onSubmit={handleRegister}>
        <input type="text" placeholder="Name" className="form-control mb-3"
               value={name} onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email" className="form-control mb-3"
               value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="form-control mb-3"
               value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="btn btn-success w-100">Register</button>
      </form>
    </div>
  )
}

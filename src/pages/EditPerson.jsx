import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import API from '../api/axios'
import { toast } from 'react-toastify'

export default function EditPerson() {
  const { id } = useParams()
  const [form, setForm] = useState({ name: '', position: '', email: '', phone: '' })
  const [avatar, setAvatar] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    API.get(`/people/${id}`).then(({ data }) => setForm(data))
  }, [id])

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      Object.keys(form).forEach((key) => formData.append(key, form[key]))
      if (avatar) formData.append('avatar', avatar)
      await API.put(`/people/${id}`, formData)
      toast.success('Person updated!')
      navigate('/')
    } catch {
      toast.error('Update failed')
    }
  }

  return (
    <div className="col-md-6 mx-auto">
      <h3 className="mb-4">Edit Person</h3>
      <form onSubmit={handleUpdate}>
        <input className="form-control mb-2" placeholder="Name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="form-control mb-2" placeholder="Position"
          value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} />
        <input className="form-control mb-2" placeholder="Email"
          value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="form-control mb-2" placeholder="Phone"
          value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input type="file" className="form-control mb-3" onChange={(e) => setAvatar(e.target.files[0])} />
        <button className="btn btn-primary w-100">Update</button>
      </form>
    </div>
  )
}

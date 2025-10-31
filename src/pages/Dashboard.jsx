import React, { useEffect, useState } from 'react'
import API from '../api/axios'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Dashboard() {
  const [people, setPeople] = useState([])

  const fetchPeople = async () => {
    try {
      const { data } = await API.get('/people')
      setPeople(data)
    } catch (err) {
      toast.error('Failed to fetch people')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this person?')) return
    try {
      await API.delete(`/people/${id}`)
      toast.success('Deleted successfully')
      fetchPeople()
    } catch {
      toast.error('Failed to delete person')
    }
  }

  useEffect(() => {
    fetchPeople()
  }, [])

  return (
    <div>
      <h3 className="mb-3">People Directory</h3>
      <div className="row">
        {people.map((p) => (
          <div key={p.id} className="col-md-3 mb-3">
            <div className="card">
              <img
                src={`http://localhost:5000/uploads/${p.avatar}`}
                className="card-img-top"
                alt={p.name}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body">
                <h5>{p.name}</h5>
                <p>{p.position}</p>
                <p>{p.email}</p>
                <div className="d-flex justify-content-between">
                  <Link to={`/edit/${p.id}`} className="btn btn-sm btn-primary">Edit</Link>
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

import { useState, useEffect } from 'react'
import Link from 'next/link'
import axios from 'axios'

export default function Advisors() {
  const [advisors, setAdvisors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAdvisors()
  }, [])

  const fetchAdvisors = async () => {
    try {
      const response = await axios.get('/api/api/advisors')
      setAdvisors(response.data.advisors || [])
    } catch (error) {
      console.error('Error fetching advisors:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">Kustia Zilla Association</h1>
        <div className="public-nav">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/advisors" className="nav-link active">Advisors</Link>
          <Link href="/events" className="nav-link">Events</Link>
          <Link href="/notices" className="nav-link">Notices</Link>
          <Link href="/alumni-list" className="nav-link">Alumni</Link>
          <Link href="/register" className="nav-link">Register</Link>
        </div>
      </div>

      <div className="public-section">
        <div className="section-header">
          <h2>Our Advisors</h2>
          <p className="section-description">
            Meet our distinguished advisors who guide and support the association
          </p>
        </div>

        {advisors.length === 0 ? (
          <div className="no-data">
            <p>No advisors information available at the moment.</p>
          </div>
        ) : (
          <div className="advisors-grid">
            {advisors.map((advisor) => (
              <div key={advisor.id} className="advisor-card">
                <div className="advisor-header">
                  <h3>{advisor.name}</h3>
                  <span className="advisor-title">{advisor.title}</span>
                </div>
                <div className="advisor-details">
                  <p className="advisor-profession">
                    <strong>Profession:</strong> {advisor.profession}
                  </p>
                  {advisor.bio && (
                    <p className="advisor-bio">{advisor.bio}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

